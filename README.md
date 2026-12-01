# ARTE LEISURE GROUP — Misafir uygulaması

React Native (Expo) ile yazıldı. **Tek kod tabanından üç ürün çıkar:**

| Hedef | Nasıl görünür |
|---|---|
| iOS uygulaması (App Store) | Tam ekran, bildirimlerle |
| Android uygulaması (Google Play) | Tam ekran, bildirimlerle |
| Web sitesi | **Mobil öncelikli.** Telefon tarayıcısında uygulamayla aynı, tam ekran; “Ana ekrana ekle” ile uygulama gibi açılır. Bilgisayarda ortada telefon genişliğinde açılır, geniş ekranda solda tanıtım alanı görünür. |

Renkler sarı · siyah · beyaz. Web'de telefon bildirimleri yoktur; hatırlatmalar listede saklanır ve bu durum ekranda yazar.

## İçindekiler

| Ekran | Dosya |
|---|---|
| Ana sayfa (otel sorusu, sıradaki aktivite, hikâyeler, bu akşamki şov, animasyon ekibi, son duyuru) | `app/(tabs)/index.tsx` |
| Program — 7 gün, Sabah / Öğleden sonra / Şov, öğle arası, zil ile hatırlatma | `app/(tabs)/program.tsx` |
| Akış — hikâyeler ve beğenilebilen gönderiler | `app/(tabs)/feed.tsx` |
| Bildirimler — 3 ayar + son duyurular | `app/(tabs)/notifications.tsx` |
| Ayarlar — profil, konaklama, 7 dil (anında değişir), resepsiyon | `app/(tabs)/settings.tsx` |
| Otel seçimi | `app/hotels.tsx` |
| Profil oluştur — misafir (fotoğrafsız, oda + çıkış tarihi) / animatör (fotoğraf + personel kodu) | `app/register.tsx` |
| Misafir / animatör profili | `app/profile.tsx` |
| Animasyon ekibi ve animatör profili | `app/team.tsx`, `app/animator/[id].tsx` |
| Hikâye ve şov afişi tam ekran | `app/story/[id].tsx`, `app/poster/[id].tsx` |

Diğer önemli dosyalar:

- `src/i18n/strings.ts` — Türkçe, English, Български, Русский, Polski, Deutsch, Svenska
- `src/data/demo.ts` — örnek veriler (PDF’teki aktivite listesi, 7 dile çevrilmiş). **Otel ve animatör adları örnektir.**
- `src/data/source.ts` — Firestore’a canlı bağlantı (yöneticinin değişikliği misafire anında yansır)
- `src/notifications.ts` — 15 dk önce hatırlatma, her sabah 08:00 günlük özet, otel duyuruları için push
- `firestore.rules` — roller: ana yönetici (en fazla 2 kişi), otel yöneticisi, animatör, misafir
- `functions/src/index.ts` — her gece çıkış tarihi geçen misafir profillerini siler; duyuruları telefonlara gönderir; doğru personel koduyla kayıt olan animatörü ekibe ekler

## Diller

Arayüzün tamamı 7 dilde: Türkçe, English, Български, Русский, Polski, Deutsch, Svenska.
Dil Ayarlar'dan seçilir ve anında değişir; telefonun dili bunlardan biriyse ilk açılışta otomatik seçilir (değilse İngilizce).
Tarih, gün ve ay adları her dil için uygulamanın içinde tanımlıdır; telefonun dil desteğine bağlı değildir.
Kurulmuş hatırlatmalar dil değişince yeni dilde yeniden planlanır. Başlık yazı tipi Kiril harflerini de destekler.

**Panelden girilen içerik de çok dilli olabilir.** Aktivite adı, yer, şov, hikâye, gönderi, duyuru ve animatör görevi
alanlarına tek bir metin ya da dillere göre metin yazılabilir:

```json
{ "time": "10:30", "title": { "tr": "Su topu", "en": "Water polo", "ru": "Водное поло", "de": "Wasserball" } }
```

Eksik dil için sırasıyla İngilizce, Türkçe ve ilk bulunan metin gösterilir. Uygulama hiçbir zaman boş başlık göstermez.

## Gizlilik ve KVKK

- Metin: **Gizlilik Politikası ve KVKK Aydınlatma Metni** (KVKK m.10 + GDPR), 7 dilde — `src/legal/`. Türkçe metin esastır.
- Uygulamada: Ayarlar › Gizlilik ve KVKK. Web'de: `https://mrdjkeremcan.github.io/arteleisuregroup/privacy`
  (App Store ve Google Play'in istediği gizlilik politikası adresi olarak bu kullanılır).
- **Şirket bilgileri** `src/legal/company.ts` dosyasında köşeli parantezli yer tutuculardır: ticari unvan, adres, MERSİS,
  KVKK başvuru e-postası, KEP. Doldurulunca e-posta ile başvuru butonu açılır.
- Animatör kaydında profil ve fotoğrafın misafirlere gösterilmesi için **açık rıza** kutusu zorunludur.
- Metindeki saklama süreleri sunucuda otomatik uygulanır (`functions/src/index.ts`): misafir profili çıkıştan sonraki gece,
  hikâye 24 saat, paylaşım/duyuru 12 ay, onaylanmayan animatör talebi 30 gün.
- Firestore veritabanı oluşturulurken konum olarak **Avrupa** (ör. `eur3` / `europe-west1`) seçilmelidir; metin buna göre yazıldı.

Kod dışında şirketin yapması gerekenler (hukuk danışmanıyla birlikte):
1. VERBİS kayıt yükümlülüğünün kontrolü ve gerekiyorsa kayıt.
2. Yurt dışındaki hizmet sağlayıcılarla (Google/Firebase, Expo, GitHub) KVKK m.9 standart sözleşmelerinin imzalanması ve
   imzadan itibaren 5 iş günü içinde Kurum'a bildirilmesi.
3. Animatörler (çalışanlar) için iş ilişkisine dair ayrı çalışan aydınlatma metni.
4. Metnin yayından önce hukuk danışmanınca gözden geçirilmesi.

## Yayın düzeni — kimse bir şey kurmaz

| Kim | Nasıl kullanır |
|---|---|
| iPhone kullanan misafir | App Store'dan **ARTE** uygulamasını indirir |
| Android kullanan misafir | Google Play'den **ARTE** uygulamasını indirir |
| İndirmek istemeyen misafir | Web adresine girer (ör. alan adınız veya `<proje>.web.app`) — normal bir web sitesi gibi |

Derleme ve yayın tamamen bulutta yapılır:

- **Web sitesi:** `.github/workflows/pages.yml` — kod GitHub'a her gönderildiğinde site otomatik derlenip GitHub Pages'te yayınlanır
  (`https://mrdjkeremcan.github.io/arteleisuregroup/`). Kendi alan adı için ileride `web.yml` ile Firebase Hosting kullanılabilir.
- **iOS + Android:** `.github/workflows/mobile.yml` — GitHub'da *Run workflow* ile Expo'nun bulut sunucularında (EAS Build) derlenir
  ve App Store Connect ile Google Play Console'a gönderilir (`eas.json`).

Gerekli hesaplar: GitHub, Expo, Firebase, Apple Developer Program (yıllık), Google Play Console (tek sefer).
GitHub deposunda tanımlanacak gizli değerler (*Settings › Secrets*): `EXPO_TOKEN`, `FIREBASE_SERVICE_ACCOUNT` ve `.env.example` içindeki
`EXPO_PUBLIC_FIREBASE_*` değerleri.

## Geliştirici için: yerelde çalıştırma (misafirler için gerekmez)

1. Bilgisayara Node.js 22 veya üstünü kurun.
2. Proje klasöründe:
   ```bash
   npm install
   npx expo install --fix      # paket sürümlerini kurulu Expo sürümüne eşitler
   npx expo start
   ```
3. Telefonda **Expo Go** uygulamasıyla QR kodu okutun.

Firebase ayarı yapılmadan uygulama **demo verilerle** açılır. Tüm ekranlar dolu görünür.

> Uzaktan push bildirimleri (otel duyuruları) Expo Go'da çalışmaz. Bunun için bir geliştirme derlemesi gerekir:
> `npx expo run:android` / `npx expo run:ios` veya `eas build --profile development`.
> Yerel hatırlatmalar (15 dk önce, 08:00 özeti) Expo Go'da da çalışır.

## Canlı veriye bağlama (Firebase)

1. [Firebase konsolunda](https://console.firebase.google.com) proje oluşturun. Firestore'u ve **Authentication › Anonim** girişi açın.
2. Proje ayarlarından web uygulaması ekleyin. `.env.example` dosyasını `.env` olarak kopyalayıp değerleri doldurun.
3. Kuralları ve sunucu görevlerini yükleyin (zamanlanmış görev için Blaze planı gerekir):
   ```bash
   npm i -g firebase-tools
   firebase login
   firebase use --add
   cd functions && npm install && cd ..
   firebase deploy --only firestore:rules,functions
   ```
4. Ana yöneticileri tanımlayın: Firestore'da `config/masters` belgesi → `uids: ["<uid1>", "<uid2>"]` (kural 2 kişiden fazlasına izin vermez).

### Veri yapısı

```
hotels/{hotelId}                       name, location, order, receptionPhone
hotels/{hotelId}/admins/{uid}          otel yöneticisi
hotels/{hotelId}/private/settings      staffCode (animatör kayıt kodu)
hotels/{hotelId}/days/{YYYY-MM-DD}     morning[], afternoon[], show{title,time,place,posterUrl}
    aktivite: { id, time, title, place?, animatorId?, animatorName?, count?, info? }
hotels/{hotelId}/stories/{id}          label, caption, mediaUrl, expiresAt
hotels/{hotelId}/posts/{id}            caption, place, mediaUrl, likes, createdAt, animatorId?
hotels/{hotelId}/animators/{uid}       name, role, languages[], specialties[], bio, photoUrl, active
hotels/{hotelId}/announcements/{id}    text, kind, createdAt
guests/{uid}                           hotelId, room, name, country, checkout  → çıkıştan sonra silinir
devices/{uid}                          hotelId, pushToken, lang
animatorRequests/{uid}                 onay bekleyen animatör kayıtları
```

## Web sitesini yayınlama

```bash
npm run build:web               # dist/ klasörünü üretir
firebase deploy --only hosting  # firebase.json içindeki hosting ayarıyla yayınlar
```

`dist/` klasörü herhangi bir statik barındırmaya (Netlify, Vercel vb.) da konabilir; tüm adresler `index.html`'e yönlendirilmelidir.

## Mağazaya yükleme

```bash
npm i -g eas-cli
eas build --platform all
eas submit --platform all
```

Bunun için Apple Developer ve Google Play Console hesapları gerekir.

## Sıradaki adım

Otel yönetici paneli ve ana yönetici paneli (web). Bu paneller aynı Firestore yapısına yazar. Tasarımları hazır.
