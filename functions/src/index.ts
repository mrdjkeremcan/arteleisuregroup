// Sunucu görevleri (Firebase Cloud Functions, Node 22)
//  1) cleanupGuests     — her gece 03:00: çıkış tarihi geçen misafir profillerini siler, oda boşa çıkar;
//                          Gizlilik ve KVKK metnindeki saklama sürelerini uygular (hikâye 24 saat,
//                          paylaşım/duyuru 12 ay, onaylanmayan animatör talebi 30 gün)
//  2) pushAnnouncement  — otel duyurusu eklenince o oteldeki tüm telefonlara anlık bildirim
//  3) onAnimatorRequest — animatör doğru personel koduyla kayıt olursa otomatik ekibe ekler
import { initializeApp } from 'firebase-admin/app';
import { FieldValue, getFirestore, Timestamp } from 'firebase-admin/firestore';
import { logger } from 'firebase-functions';
import { onDocumentCreated } from 'firebase-functions/v2/firestore';
import { onSchedule } from 'firebase-functions/v2/scheduler';

initializeApp();
const db = getFirestore();
const REGION = 'europe-west1';

export const cleanupGuests = onSchedule(
  { schedule: 'every day 03:00', timeZone: 'Europe/Istanbul', region: REGION },
  async () => {
    const expired = await db.collection('guests').where('checkout', '<', Timestamp.now()).get();
    const writer = db.bulkWriter();
    for (const g of expired.docs) {
      writer.delete(g.ref);
      writer.delete(db.collection('devices').doc(g.id));
    }

    // Saklama süreleri (src/legal metinleriyle aynı)
    const now = Date.now();
    const DAY = 24 * 60 * 60 * 1000;
    const yearAgo = Timestamp.fromMillis(now - 365 * DAY);
    let removed = 0;
    const hotels = await db.collection('hotels').get();
    for (const h of hotels.docs) {
      const [stories, posts, news] = await Promise.all([
        h.ref.collection('stories').where('expiresAt', '<', Timestamp.now()).get(),
        h.ref.collection('posts').where('createdAt', '<', yearAgo).get(),
        h.ref.collection('announcements').where('createdAt', '<', yearAgo).get(),
      ]);
      for (const d of [...stories.docs, ...posts.docs, ...news.docs]) { writer.delete(d.ref); removed++; }
    }
    const oldRequests = await db.collection('animatorRequests').where('createdAt', '<', Timestamp.fromMillis(now - 30 * DAY)).get();
    for (const d of oldRequests.docs) { writer.delete(d.ref); removed++; }

    await writer.close();
    logger.info(`Silinen misafir profili: ${expired.size}, süresi dolan diğer kayıt: ${removed}`);
  },
);

export const pushAnnouncement = onDocumentCreated(
  { document: 'hotels/{hotelId}/announcements/{id}', region: REGION },
  async (event) => {
    const data = event.data?.data();
    if (!data?.text) return;
    const { hotelId } = event.params;
    const [hotel, devices] = await Promise.all([
      db.collection('hotels').doc(hotelId).get(),
      db.collection('devices').where('hotelId', '==', hotelId).get(),
    ]);
    const tokens = devices.docs.map((d) => d.get('pushToken') as string | undefined).filter((t): t is string => !!t);
    const title = (hotel.get('name') as string | undefined) ?? 'ARTE';
    for (let i = 0; i < tokens.length; i += 100) {
      const batch = tokens.slice(i, i + 100).map((to) => ({ to, title, body: data.text, sound: 'default' }));
      await fetch('https://exp.host/--/api/v2/push/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(batch),
      });
    }
    logger.info(`${hotelId}: ${tokens.length} cihaza duyuru gönderildi`);
  },
);

export const onAnimatorRequest = onDocumentCreated(
  { document: 'animatorRequests/{uid}', region: REGION },
  async (event) => {
    const req = event.data?.data();
    if (!req?.hotelId) return;
    const settings = await db.doc(`hotels/${req.hotelId}/private/settings`).get();
    const code = settings.get('staffCode') as string | undefined;
    // Açık rıza yoksa profil misafirlere gösterilmez (KVKK m.5/1, GDPR m.6/1-a).
    if (req.consent !== true) {
      logger.info(`Animatör isteğinde açık rıza yok: ${event.params.uid}`);
      return;
    }
    if (!code || String(req.staffCode).trim().toUpperCase() !== code.trim().toUpperCase()) {
      logger.info(`Animatör isteği onay bekliyor: ${event.params.uid}`);
      return; // otel yöneticisi panelden elle onaylar
    }
    await db.doc(`hotels/${req.hotelId}/animators/${event.params.uid}`).set({
      name: req.name,
      role: 'Animatör',
      languages: req.languages ?? [],
      specialties: req.specialties ?? [],
      bio: req.bio ?? '',
      consent: true,
      consentAt: req.consentAt ?? FieldValue.serverTimestamp(),
      active: true,
      createdAt: FieldValue.serverTimestamp(),
    });
    await event.data?.ref.delete();
  },
);
