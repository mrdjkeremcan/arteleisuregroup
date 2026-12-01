// Gizlilik Politikası ve KVKK Aydınlatma Metni — Türkçe (esas metin) ve İngilizce.
// {company} {address} {mersis} {email} {kep} alanları src/legal/company.ts'den doldurulur.
import type { LegalDoc } from './types';

export const tr: LegalDoc = {
  title: 'Gizlilik Politikası ve KVKK Aydınlatma Metni',
  updatedLabel: 'Son güncelleme',
  intro:
    'Bu metin, ARTE uygulaması ve web sitesi (birlikte "Uygulama") kullanılırken işlenen kişisel verileriniz hakkında 6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") madde 10 uyarınca aydınlatma metni ve Avrupa Birliği Genel Veri Koruma Tüzüğü ("GDPR") kapsamında gizlilik bildirimidir.',
  blocks: [
    {
      h: '1. Veri sorumlusu',
      p: ['{company} ("ARTE LEISURE GROUP")', 'Adres: {address}', 'MERSİS: {mersis}', 'E-posta: {email} · KEP: {kep}'],
    },
    {
      h: '2. Hangi verileri işliyoruz?',
      p: ['Uygulama yalnızca hizmet için gereken en az veriyi işler. Konum, rehber, mikrofon, ödeme bilgisi toplanmaz; reklam veya izleme amaçlı çerez kullanılmaz; verileriniz satılmaz.'],
      list: [
        'Misafirler: ad soyad (isteğe bağlı), oda numarası, çıkış tarihi, ülke (isteğe bağlı), seçilen otel, dil tercihi, hatırlatma kurduğunuz aktiviteler ve beğenileriniz.',
        'Animatörler: ad soyad, profil fotoğrafı (isteğe bağlı), personel kodu, uzmanlık alanları, konuşulan diller, tanıtım yazısı ve paylaşımlar.',
        'Teknik veriler: anonim kullanıcı kimliği, bildirim gönderimi için cihaz bildirim anahtarı (push token), cihaz türü ve dil; hizmet sağlayıcıların güvenlik kayıtlarında IP adresi ve erişim zamanı.',
        'Fotoğraf yalnızca animatörlerden ve yalnızca kendi seçtikleri görsel için istenir; misafirlerden fotoğraf istenmez.',
      ],
    },
    {
      h: '3. Hangi amaçlarla ve hangi hukuki sebeplere dayanarak?',
      list: [
        'Seçtiğiniz otelin günlük aktivite programını, şovlarını, hikâyelerini ve duyurularını göstermek — KVKK m.5/2-c (konaklama sözleşmesinin ifası), GDPR m.6/1-b.',
        'İstediğiniz aktiviteler için hatırlatma, günlük program ve otel duyurusu bildirimleri göndermek — bildirim izni ve uygulama içi ayarlarla sizin seçiminize bağlıdır; KVKK m.5/2-c ve f, GDPR m.6/1-b ve f. İzni telefon ayarlarından her an kapatabilirsiniz.',
        'Misafir profilini oluşturmak ve konaklama süresince kullanmak — KVKK m.5/2-c, GDPR m.6/1-b.',
        'Animatör profilinin ve fotoğrafının misafirlere gösterilmesi — KVKK m.5/1 ve GDPR m.6/1-a uyarınca açık rızanız. Rızanızı istediğiniz zaman geri alabilirsiniz; geri almanız önceki işlemlerin hukuka uygunluğunu etkilemez.',
        'Hizmetin güvenliği, kötüye kullanımın önlenmesi ve hataların giderilmesi — KVKK m.5/2-f (meşru menfaat), GDPR m.6/1-f.',
        'Yasal yükümlülüklerin yerine getirilmesi ve başvurularınızın yanıtlanması — KVKK m.5/2-ç, GDPR m.6/1-c.',
      ],
    },
    {
      h: '4. Verilerinizi nasıl topluyoruz?',
      p: ['Veriler; Uygulama içinde doldurduğunuz formlardan, uygulama içi tercihlerinizden ve bildirim izni verdiğinizde cihazınızdan elektronik ortamda, otomatik veya kısmen otomatik yollarla toplanır. Program, şov ve duyurular otel yönetimi tarafından girilir.'],
    },
    {
      h: '5. Ne kadar süre saklıyoruz?',
      list: [
        'Misafir profili, oda bilgisi ve bildirim anahtarı: çıkış tarihinizden sonraki gece otomatik olarak silinir. Profilinizi Uygulama içinden "Profili şimdi sil" ile istediğiniz an silebilirsiniz.',
        'Cihazınızdaki tercihler (dil, otel, hatırlatmalar, beğeniler): Uygulamayı silene veya profili silene kadar yalnızca cihazınızda tutulur; hatırlatmalar çıkış tarihinden sonra silinir.',
        'Animatör profili: otelde görev devam ettiği sürece; görev sona erdiğinde otel yönetimi tarafından kaldırılır. Onaylanmayan animatör kayıt talepleri 30 gün içinde silinir.',
        'Hikâyeler 24 saat, paylaşımlar ve duyurular en fazla 12 ay yayında kalır ve süre sonunda otomatik silinir.',
        'Hizmet sağlayıcıların güvenlik kayıtları kendi saklama sürelerine tabidir. Yasal saklama zorunluluğu olan durumlar saklıdır.',
      ],
    },
    {
      h: '6. Verilerinizi kimlerle paylaşıyoruz?',
      p: [
        'Verileriniz yalnızca aşağıdaki alıcılarla, belirtilen amaçla sınırlı olarak paylaşılır:',
      ],
      list: [
        'Konakladığınız otelin yetkili personeli ve ARTE LEISURE GROUP yönetimi (en fazla iki ana yönetici) — hizmetin yürütülmesi için.',
        'Altyapı hizmet sağlayıcıları (veri işleyen): Google (Firebase veritabanı, kimlik doğrulama ve sunucu görevleri; Avrupa’daki sunucular), Expo / 650 Industries Inc. (ABD; bildirim iletimi), Apple ve Google (telefonlara bildirim ulaştırma), GitHub Inc. (ABD; web sitesinin barındırılması).',
        'Kanunen yetkili kamu kurum ve kuruluşları — yalnızca yasal bir talep olduğunda.',
      ],
    },
    {
      h: '7. Yurt dışına aktarım',
      p: [
        'Yukarıdaki hizmet sağlayıcıların bir kısmının sunucuları Türkiye dışındadır (Avrupa Birliği ve ABD). Bu aktarımlar KVKK m.9 uyarınca Kişisel Verileri Koruma Kurulu’nun yayımladığı standart sözleşmeler ve diğer uygun güvencelerle; AB’de yerleşik kişiler bakımından GDPR m.46 standart sözleşme maddeleri veya AB-ABD Veri Gizliliği Çerçevesi ile yapılır.',
      ],
    },
    {
      h: '8. Güvenlik',
      p: ['Veriler şifreli bağlantı (HTTPS/TLS) üzerinden iletilir. Her otel yöneticisi yalnızca kendi otelinin verilerine erişebilir; misafirler yalnızca kendi kayıtlarını görebilir. Anonim kimlikler kullanılır, veriler en aza indirilir ve süresi dolan veriler otomatik silinir.'],
    },
    {
      h: '9. KVKK madde 11 kapsamındaki haklarınız',
      p: ['Veri sorumlusuna başvurarak:'],
      list: [
        'a) Kişisel verilerinizin işlenip işlenmediğini öğrenme,',
        'b) İşlenmişse buna ilişkin bilgi talep etme,',
        'c) İşlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme,',
        'ç) Yurt içinde veya yurt dışında kişisel verilerinizin aktarıldığı üçüncü kişileri bilme,',
        'd) Eksik veya yanlış işlenmiş olması hâlinde bunların düzeltilmesini isteme,',
        'e) KVKK m.7’de öngörülen şartlar çerçevesinde silinmesini veya yok edilmesini isteme,',
        'f) (d) ve (e) bentleri uyarınca yapılan işlemlerin, verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme,',
        'g) İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme,',
        'ğ) Kanuna aykırı işleme sebebiyle zarara uğramanız hâlinde zararın giderilmesini talep etme haklarına sahipsiniz.',
      ],
    },
    {
      h: '10. AB’de yerleşik kişilerin GDPR kapsamındaki hakları',
      list: [
        'Erişim (m.15), düzeltme (m.16), silme / unutulma (m.17), işlemenin kısıtlanması (m.18) ve veri taşınabilirliği (m.20) hakları,',
        'Meşru menfaate dayanan işlemeye itiraz hakkı (m.21),',
        'Açık rızayı her zaman geri alma hakkı (m.7/3),',
        'Yalnızca otomatik işlemeye dayalı kararlara tabi olmama hakkı (m.22) — Uygulama bu tür karar vermez,',
        'İkamet ettiğiniz ülkedeki veri koruma otoritesine şikâyet hakkı (m.77).',
      ],
    },
    {
      h: '11. Haklarınızı nasıl kullanırsınız?',
      p: [
        'Profilinizi Uygulama içinden Ayarlar › Profilim › "Profili şimdi sil" ile anında silebilirsiniz.',
        'Diğer talepleriniz için Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ uyarınca: yazılı olarak {address} adresine, {kep} KEP adresine, güvenli elektronik imza veya mobil imza ile ya da daha önce bize bildirdiğiniz ve sistemimizde kayıtlı e-posta adresinizden {email} adresine başvurabilirsiniz. KVKK kapsamındaki başvuruların Türkçe yapılması gerekir; diğer dillerdeki talepler de değerlendirilir.',
        'Başvurunuz, niteliğine göre en kısa sürede ve en geç 30 gün içinde ücretsiz sonuçlandırılır. İşlemin ayrıca bir maliyet gerektirmesi hâlinde Kişisel Verileri Koruma Kurulu’nca belirlenen tarifedeki ücret alınabilir.',
        'Başvurunuzun reddedilmesi, cevabın yetersiz bulunması veya süresinde cevap verilmemesi hâlinde; cevabı öğrendiğiniz tarihten itibaren 30 gün ve her hâlde başvuru tarihinden itibaren 60 gün içinde Kişisel Verileri Koruma Kurulu’na (www.kvkk.gov.tr) şikâyette bulunabilirsiniz.',
      ],
    },
    {
      h: '12. Çocuklar',
      p: ['Uygulama 16 yaşından küçüklere yönelik değildir. 16 yaşından küçükler Uygulamayı yalnızca ebeveyn veya vasilerinin gözetiminde kullanmalıdır. Lütfen Uygulamaya sağlık bilgisi gibi özel nitelikli kişisel veri girmeyin; Uygulama bu tür veri istemez.'],
    },
    {
      h: '13. Web sitesi ve tarayıcı depolama',
      p: ['Web sitesi; dil, otel ve hatırlatma tercihlerinizi yalnızca tarayıcınızın yerel depolama alanında tutar. Reklam, analiz veya izleme çerezi kullanılmaz.'],
    },
    {
      h: '14. Değişiklikler',
      p: ['Bu metin gerektiğinde güncellenir. Güncel sürüm her zaman Uygulama içinde ve web sitesinde yayımlanır; önemli değişikliklerde Uygulama üzerinden bilgilendirme yapılır.'],
    },
  ],
  footer: 'Bu metin Türkçe, İngilizce, Bulgarca, Rusça, Lehçe, Almanca ve İsveççe olarak yayımlanır. Çeviriler arasında farklılık olması hâlinde Türkçe metin esas alınır.',
  applyLabel: 'E-posta ile başvur',
};

export const en: LegalDoc = {
  title: 'Privacy Policy and Personal Data Notice',
  updatedLabel: 'Last updated',
  intro:
    'This notice explains how personal data is processed when you use the ARTE app and website (together, the "App"). It is the information notice required by Article 10 of the Turkish Personal Data Protection Law No. 6698 ("KVKK") and the privacy notice under the EU General Data Protection Regulation ("GDPR").',
  blocks: [
    { h: '1. Data controller', p: ['{company} ("ARTE LEISURE GROUP")', 'Address: {address}', 'MERSİS: {mersis}', 'E-mail: {email} · KEP: {kep}'] },
    {
      h: '2. What data we process',
      p: ['The App processes only the minimum data needed for the service. We do not collect location, contacts, microphone or payment data; we use no advertising or tracking cookies; we never sell your data.'],
      list: [
        'Guests: full name (optional), room number, check-out date, country (optional), selected hotel, language, the activities you set reminders for and your likes.',
        'Animators: full name, profile photo (optional), staff code, specialties, languages spoken, short bio and posts.',
        'Technical data: an anonymous user ID, a device push token for notifications, device type and language; IP address and access time in our service providers’ security logs.',
        'Photos are requested only from animators, and only the image they choose; guests are never asked for a photo.',
      ],
    },
    {
      h: '3. Purposes and legal bases',
      list: [
        'Showing the daily program, shows, stories and announcements of your hotel — KVKK Art. 5(2)(c) (performance of the accommodation contract), GDPR Art. 6(1)(b).',
        'Sending reminders, the daily program and hotel announcements — only if you allow notifications and keep them on in the App; KVKK Art. 5(2)(c) and (f), GDPR Art. 6(1)(b) and (f). You can switch notifications off at any time in your phone settings.',
        'Creating and using your guest profile during your stay — KVKK Art. 5(2)(c), GDPR Art. 6(1)(b).',
        'Showing an animator’s profile and photo to guests — your explicit consent under KVKK Art. 5(1) and GDPR Art. 6(1)(a). You may withdraw consent at any time; this does not affect processing before withdrawal.',
        'Keeping the service secure, preventing misuse and fixing errors — legitimate interest, KVKK Art. 5(2)(f), GDPR Art. 6(1)(f).',
        'Meeting legal obligations and answering your requests — KVKK Art. 5(2)(ç), GDPR Art. 6(1)(c).',
      ],
    },
    { h: '4. How we collect data', p: ['Data is collected electronically, by automatic or partly automatic means, from the forms and settings you fill in within the App and from your device when you allow notifications. Programs, shows and announcements are entered by hotel management.'] },
    {
      h: '5. How long we keep data',
      list: [
        'Guest profile, room details and push token: deleted automatically the night after your check-out date. You can delete your profile at any time with "Delete profile now" in the App.',
        'Preferences on your device (language, hotel, reminders, likes): kept only on your device until you delete the App or your profile; reminders are removed after check-out.',
        'Animator profile: kept while the animator works at the hotel and removed by hotel management when the work ends. Unapproved animator sign-up requests are deleted within 30 days.',
        'Stories stay online for 24 hours; posts and announcements for at most 12 months, after which they are deleted automatically.',
        'Our service providers’ security logs follow their own retention periods. Statutory retention obligations remain reserved.',
      ],
    },
    {
      h: '6. Who we share data with',
      p: ['Your data is shared only with the following recipients, and only for the purposes stated:'],
      list: [
        'Authorised staff of your hotel and ARTE LEISURE GROUP management (at most two main administrators) — to run the service.',
        'Infrastructure providers (processors): Google (Firebase database, authentication and server functions; servers in Europe), Expo / 650 Industries Inc. (USA; notification delivery), Apple and Google (delivering notifications to phones), GitHub Inc. (USA; website hosting).',
        'Public authorities — only where there is a lawful request.',
      ],
    },
    { h: '7. International transfers', p: ['Some of these providers operate servers outside Türkiye (in the European Union and the USA). Such transfers are made under KVKK Art. 9 using the standard contracts published by the Turkish Personal Data Protection Board and other appropriate safeguards, and — for people in the EU — under GDPR Art. 46 standard contractual clauses or the EU-U.S. Data Privacy Framework.'] },
    { h: '8. Security', p: ['Data travels over encrypted connections (HTTPS/TLS). Each hotel manager can see only their own hotel’s data, and guests can see only their own records. We use anonymous IDs, keep data to a minimum and delete expired data automatically.'] },
    {
      h: '9. Your rights under KVKK Article 11',
      p: ['By applying to the data controller you may:'],
      list: [
        'a) learn whether your personal data is processed;',
        'b) request information about the processing;',
        'c) learn the purpose of processing and whether data is used accordingly;',
        'ç) know the third parties in Türkiye or abroad to whom data is transferred;',
        'd) request correction of incomplete or inaccurate data;',
        'e) request deletion or destruction of data under the conditions of KVKK Art. 7;',
        'f) request that corrections or deletions under (d) and (e) be notified to third parties to whom the data was transferred;',
        'g) object to a result against you arising solely from automated analysis of your data;',
        'ğ) claim compensation for damage caused by unlawful processing.',
      ],
    },
    {
      h: '10. Rights of people in the EU under the GDPR',
      list: [
        'Access (Art. 15), rectification (Art. 16), erasure (Art. 17), restriction (Art. 18) and data portability (Art. 20);',
        'Objection to processing based on legitimate interest (Art. 21);',
        'Withdrawal of consent at any time (Art. 7(3));',
        'Not being subject to decisions based solely on automated processing (Art. 22) — the App makes no such decisions;',
        'Lodging a complaint with the data protection authority in your country of residence (Art. 77).',
      ],
    },
    {
      h: '11. How to exercise your rights',
      p: [
        'You can delete your profile instantly in the App: Settings › My profile › "Delete profile now".',
        'For other requests, under the Turkish Communiqué on Applications to the Data Controller you may apply in writing to {address}, via KEP to {kep}, with a secure electronic or mobile signature, or by e-mail to {email} from an e-mail address you have previously provided to us. Applications under KVKK must be made in Turkish; requests in other languages are also considered.',
        'We answer as soon as possible and within 30 days at the latest, free of charge. If the action involves an additional cost, a fee may be charged according to the tariff set by the Personal Data Protection Board.',
        'If your application is rejected, the answer is insufficient or no answer is given in time, you may complain to the Turkish Personal Data Protection Board (www.kvkk.gov.tr) within 30 days of learning the answer and in any case within 60 days of your application.',
      ],
    },
    { h: '12. Children', p: ['The App is not directed at children under 16. Children under 16 should use the App only under the supervision of a parent or guardian. Please do not enter special-category data such as health information; the App never asks for it.'] },
    { h: '13. Website and browser storage', p: ['The website keeps your language, hotel and reminder preferences only in your browser’s local storage. No advertising, analytics or tracking cookies are used.'] },
    { h: '14. Changes', p: ['We update this notice when necessary. The current version is always published in the App and on the website; we will inform you in the App about significant changes.'] },
  ],
  footer: 'This notice is published in Turkish, English, Bulgarian, Russian, Polish, German and Swedish. In case of any difference between the versions, the Turkish text prevails.',
  applyLabel: 'Apply by e-mail',
};
