// Firebase bağlanana kadar uygulama bu örnek verilerle çalışır.
// Gerçek veriler yönetici panelinden Firestore'a girilir (bkz. README).
// Otel ve animatör adları örnektir.
import { Activity, Animator, Announcement, DayProgram, Hotel, LText, Post, Show, Story } from './types';

export const DEMO_HOTELS: Hotel[] = Array.from({ length: 8 }, (_, i) => ({
  id: `hotel-${i + 1}`,
  name: `ARTE Hotel ${i + 1}`,
  order: i + 1,
  receptionPhone: '+900000000000',
}));

// ---- ortak çeviriler ----
const T: Record<string, LText> = {
  yoga: { tr: 'Yoga', en: 'Yoga', bg: 'Йога', ru: 'Йога', pl: 'Joga', de: 'Yoga', sv: 'Yoga' },
  boccia: { tr: 'Boccia', en: 'Boccia', bg: 'Бочи', ru: 'Бочча', pl: 'Boccia', de: 'Boccia', sv: 'Boccia' },
  waterPolo: { tr: 'Su topu', en: 'Water polo', bg: 'Водна топка', ru: 'Водное поло', pl: 'Piłka wodna', de: 'Wasserball', sv: 'Vattenpolo' },
  darts: { tr: 'Dart', en: 'Darts', bg: 'Дартс', ru: 'Дартс', pl: 'Rzutki', de: 'Darts', sv: 'Dart' },
  beachVolley: { tr: 'Plaj voleybolu', en: 'Beach volleyball', bg: 'Плажен волейбол', ru: 'Пляжный волейбол', pl: 'Siatkówka plażowa', de: 'Beachvolleyball', sv: 'Beachvolleyboll' },
  aquaGym: { tr: 'Aqua gym', en: 'Aqua gym', bg: 'Аква гимнастика', ru: 'Аквааэробика', pl: 'Aqua aerobik', de: 'Aqua-Gymnastik', sv: 'Vattengympa' },
  poolGame: { tr: 'Havuz oyunu', en: 'Pool game', bg: 'Игра в басейна', ru: 'Игра в бассейне', pl: 'Gra w basenie', de: 'Poolspiel', sv: 'Poolspel' },
  zumba: { tr: 'Zumba', en: 'Zumba', bg: 'Зумба', ru: 'Зумба', pl: 'Zumba', de: 'Zumba', sv: 'Zumba' },
  trampoline: { tr: 'Trambolin', en: 'Trampoline', bg: 'Батут', ru: 'Батут', pl: 'Trampolina', de: 'Trampolin', sv: 'Studsmatta' },
  stepAerobic: { tr: 'Step aerobik', en: 'Step aerobics', bg: 'Степ аеробика', ru: 'Степ-аэробика', pl: 'Step aerobik', de: 'Step-Aerobic', sv: 'Stepaerobics' },
  mainPool: { tr: 'Ana havuz', en: 'Main pool', bg: 'Основен басейн', ru: 'Главный бассейн', pl: 'Basen główny', de: 'Hauptpool', sv: 'Huvudpoolen' },
  amphi: { tr: 'Amfi tiyatro', en: 'Amphitheatre', bg: 'Амфитеатър', ru: 'Амфитеатр', pl: 'Amfiteatr', de: 'Amphitheater', sv: 'Amfiteatern' },
  beach: { tr: 'Plaj', en: 'Beach', bg: 'Плаж', ru: 'Пляж', pl: 'Plaża', de: 'Strand', sv: 'Stranden' },
  lobbyBar: { tr: 'Lobby bar', en: 'Lobby bar', bg: 'Лоби бар', ru: 'Лобби-бар', pl: 'Lobby bar', de: 'Lobbybar', sv: 'Lobbybaren' },
};

// ---- animasyon ekibi ----
const TEAM: Omit<Animator, 'hotelId'>[] = [
  { id: 'a1', name: 'Deniz', languages: ['TR', 'EN', 'RU'], specialties: [{ tr: 'Şov', en: 'Shows', bg: 'Шоу', ru: 'Шоу', pl: 'Pokazy', de: 'Shows', sv: 'Shower' }],
    role: { tr: 'Şef animatör', en: 'Head animator', bg: 'Главен аниматор', ru: 'Шеф-аниматор', pl: 'Główny animator', de: 'Chefanimateur', sv: 'Chefsanimatör' } },
  { id: 'a2', name: 'Mert', languages: ['TR', 'EN', 'DE'], specialties: [T.beachVolley, T.darts, T.boccia],
    role: { tr: 'Spor', en: 'Sports', bg: 'Спорт', ru: 'Спорт', pl: 'Sport', de: 'Sport', sv: 'Sport' } },
  { id: 'a3', name: 'Elif', languages: ['EN', 'PL'], specialties: [T.yoga, T.stepAerobic],
    role: { tr: 'Fitness ve yoga', en: 'Fitness & yoga', bg: 'Фитнес и йога', ru: 'Фитнес и йога', pl: 'Fitness i joga', de: 'Fitness & Yoga', sv: 'Fitness & yoga' } },
  { id: 'a4', name: 'Can', languages: ['TR', 'EN', 'BG'], specialties: [T.trampoline],
    role: { tr: 'Mini kulüp', en: 'Mini club', bg: 'Мини клуб', ru: 'Мини-клуб', pl: 'Mini klub', de: 'Miniclub', sv: 'Miniklubb' } },
  { id: 'a5', name: 'Selin', languages: ['TR', 'RU'], specialties: [T.zumba],
    role: { tr: 'Şov ve dans', en: 'Show & dance', bg: 'Шоу и танци', ru: 'Шоу и танцы', pl: 'Pokazy i taniec', de: 'Show & Tanz', sv: 'Show & dans' } },
  { id: 'a6', name: 'Emre', languages: ['TR', 'EN', 'SV'], specialties: [T.aquaGym, T.waterPolo],
    role: { tr: 'Aqua ve havuz', en: 'Aqua & pool', bg: 'Аква и басейн', ru: 'Аква и бассейн', pl: 'Aqua i basen', de: 'Aqua & Pool', sv: 'Aqua & pool' } },
];

export function demoTeam(hotelId: string): Animator[] {
  return TEAM.map((a) => ({ ...a, hotelId }));
}

const nameOf = (id: string) => TEAM.find((a) => a.id === id)?.name;
const A = (id: string, time: string, title: LText, animatorId: string, place?: LText): Activity => ({
  id, time, title, place, animatorId, animatorName: nameOf(animatorId),
});

// AHC Activity List (PDF) — her otel için aynı şablon; değişiklikler panelden yapılır.
const MORNING: Activity[] = [
  A('m1', '10:00', T.yoga, 'a3'),
  A('m2', '10:30', T.boccia, 'a2'),
  A('m3', '10:30', T.waterPolo, 'a6'),
  A('m4', '11:00', T.darts, 'a2'),
  A('m5', '11:00', T.beachVolley, 'a2'),
  A('m6', '11:30', T.aquaGym, 'a6'),
  A('m7', '12:00', T.poolGame, 'a6'),
];

const AFTERNOON: Activity[] = [
  A('e1', '15:00', T.darts, 'a2'),
  A('e2', '15:30', T.zumba, 'a5', 'Tortuga'),
  A('e3', '15:30', T.waterPolo, 'a6'),
  A('e4', '16:00', T.trampoline, 'a4', T.mainPool),
  A('e5', '16:00', T.beachVolley, 'a2'),
  A('e6', '16:30', T.stepAerobic, 'a3'),
  A('e7', '17:00', T.aquaGym, 'a6'),
];

const SHOWS: Omit<Show, 'id'>[] = [
  { time: '21:30', place: T.amphi, title: { tr: 'Dans şovu', en: 'Dance show', bg: 'Танцово шоу', ru: 'Танцевальное шоу', pl: 'Pokaz tańca', de: 'Tanzshow', sv: 'Dansshow' } },
  { time: '21:30', place: T.amphi, title: { tr: 'Akrobasi şovu', en: 'Acrobatics show', bg: 'Акробатично шоу', ru: 'Акробатическое шоу', pl: 'Pokaz akrobatyczny', de: 'Akrobatikshow', sv: 'Akrobatikshow' } },
  { time: '21:30', place: T.amphi, title: { tr: 'Türk gecesi', en: 'Turkish night', bg: 'Турска вечер', ru: 'Турецкая ночь', pl: 'Wieczór turecki', de: 'Türkische Nacht', sv: 'Turkisk afton' } },
  { time: '21:30', place: T.beach, title: { tr: 'Ateş şovu', en: 'Fire show', bg: 'Огнено шоу', ru: 'Огненное шоу', pl: 'Pokaz ognia', de: 'Feuershow', sv: 'Eldshow' } },
  { time: '21:30', place: T.amphi, title: { tr: 'Sihirbazlık şovu', en: 'Magic show', bg: 'Илюзионистично шоу', ru: 'Шоу иллюзиониста', pl: 'Pokaz magii', de: 'Zaubershow', sv: 'Trolleriföreställning' } },
  { time: '22:00', place: T.mainPool, title: { tr: 'Köpük partisi', en: 'Foam party', bg: 'Парти с пяна', ru: 'Пенная вечеринка', pl: 'Impreza z pianą', de: 'Schaumparty', sv: 'Skumparty' } },
  { time: '21:30', place: T.lobbyBar, title: { tr: 'Canlı müzik', en: 'Live music', bg: 'Музика на живо', ru: 'Живая музыка', pl: 'Muzyka na żywo', de: 'Livemusik', sv: 'Livemusik' } },
];

export function demoDay(hotelId: string, key: string): DayProgram {
  const n = Number(hotelId.replace(/\D/g, '')) || 0;
  const day = Number(key.slice(-2)) || 0;
  const s = SHOWS[(n + day) % SHOWS.length];
  return { morning: MORNING, afternoon: AFTERNOON, show: { id: `show-${key}`, ...s } };
}

export function demoStories(): Story[] {
  return [
    { id: 's1', label: { tr: 'Bugün', en: 'Today', bg: 'Днес', ru: 'Сегодня', pl: 'Dziś', de: 'Heute', sv: 'Idag' },
      caption: { tr: 'Güne 10:00’da yoga ile başlıyoruz!', en: 'We start the day with yoga at 10:00!', bg: 'Започваме деня с йога в 10:00!', ru: 'Начинаем день с йоги в 10:00!', pl: 'Zaczynamy dzień od jogi o 10:00!', de: 'Wir starten um 10:00 mit Yoga in den Tag!', sv: 'Vi börjar dagen med yoga kl. 10:00!' } },
    { id: 's2', label: { tr: 'Havuz', en: 'Pool', bg: 'Басейн', ru: 'Бассейн', pl: 'Basen', de: 'Pool', sv: 'Pool' },
      caption: { tr: 'Aqua gym 11:30’da havuzda.', en: 'Aqua gym at 11:30 in the pool.', bg: 'Аква гимнастика в 11:30 в басейна.', ru: 'Аквааэробика в 11:30 в бассейне.', pl: 'Aqua aerobik o 11:30 w basenie.', de: 'Aqua-Gymnastik um 11:30 im Pool.', sv: 'Vattengympa kl. 11:30 i poolen.' } },
    { id: 's3', label: { tr: 'Şov', en: 'Show', bg: 'Шоу', ru: 'Шоу', pl: 'Pokaz', de: 'Show', sv: 'Show' },
      caption: { tr: 'Akşam şovu 21:30’da amfi tiyatroda.', en: 'Tonight’s show at 21:30 in the amphitheatre.', bg: 'Вечерното шоу е в 21:30 в амфитеатъра.', ru: 'Вечернее шоу в 21:30 в амфитеатре.', pl: 'Wieczorny pokaz o 21:30 w amfiteatrze.', de: 'Abendshow um 21:30 im Amphitheater.', sv: 'Kvällens show kl. 21:30 på amfiteatern.' } },
    { id: 's4', label: { tr: 'Spor', en: 'Sports', bg: 'Спорт', ru: 'Спорт', pl: 'Sport', de: 'Sport', sv: 'Sport' },
      caption: { tr: 'Plaj voleybolu turnuvası 16:00’da.', en: 'Beach volleyball tournament at 16:00.', bg: 'Турнир по плажен волейбол в 16:00.', ru: 'Турнир по пляжному волейболу в 16:00.', pl: 'Turniej siatkówki plażowej o 16:00.', de: 'Beachvolleyball-Turnier um 16:00.', sv: 'Beachvolleybollturnering kl. 16:00.' } },
    { id: 's5', label: { tr: 'Mini kulüp', en: 'Mini club', bg: 'Мини клуб', ru: 'Мини-клуб', pl: 'Mini klub', de: 'Miniclub', sv: 'Miniklubb' },
      caption: { tr: 'Trambolin 16:00’da ana havuzda.', en: 'Trampoline at 16:00 at the main pool.', bg: 'Батут в 16:00 при основния басейн.', ru: 'Батут в 16:00 у главного бассейна.', pl: 'Trampolina o 16:00 przy basenie głównym.', de: 'Trampolin um 16:00 am Hauptpool.', sv: 'Studsmatta kl. 16:00 vid huvudpoolen.' } },
  ];
}

export function demoPosts(): Post[] {
  const now = Date.now();
  return [
    { id: 'p1', place: T.amphi, likes: 128, createdAt: now - 2 * 3600e3,
      caption: { tr: 'Dün akşamki şovdan kareler. Bu akşam 21:30’da yeni şovumuzla buradayız!', en: 'Moments from last night’s show. See you tonight at 21:30 with a new show!', bg: 'Кадри от снощното шоу. Очакваме ви тази вечер в 21:30 с ново шоу!', ru: 'Кадры со вчерашнего шоу. Ждём вас сегодня в 21:30 с новым шоу!', pl: 'Kadry z wczorajszego pokazu. Dziś o 21:30 czeka was nowy pokaz!', de: 'Bilder von der gestrigen Show. Heute um 21:30 gibt es eine neue Show!', sv: 'Bilder från gårdagens show. Vi ses i kväll kl. 21:30 med en ny show!' } },
    { id: 'p2', place: T.mainPool, likes: 86, createdAt: now - 5 * 3600e3, animatorId: 'a6', authorName: 'Emre',
      caption: { tr: 'Su topu maçı 15:30’da. Takımını kur, havuza gel!', en: 'Water polo match at 15:30. Build your team and jump in!', bg: 'Мач по водна топка в 15:30. Съберете отбор и елате в басейна!', ru: 'Матч по водному поло в 15:30. Собирайте команду и приходите!', pl: 'Mecz piłki wodnej o 15:30. Zbierz drużynę i wskakuj do basenu!', de: 'Wasserball-Match um 15:30. Team bilden und ab in den Pool!', sv: 'Vattenpolomatch kl. 15:30. Bilda ett lag och hoppa i!' } },
    { id: 'p3', place: T.beach, likes: 64, createdAt: now - 26 * 3600e3, animatorId: 'a3', authorName: 'Elif',
      caption: { tr: 'Sabah yogasına katılan herkese teşekkürler.', en: 'Thanks to everyone who joined morning yoga.', bg: 'Благодарим на всички, дошли на сутрешната йога.', ru: 'Спасибо всем, кто пришёл на утреннюю йогу.', pl: 'Dziękujemy wszystkim za poranną jogę.', de: 'Danke an alle, die beim Morgen-Yoga dabei waren.', sv: 'Tack till alla som var med på morgonyogan.' } },
  ];
}

export function demoAnnouncements(): Announcement[] {
  const now = Date.now();
  return [
    { id: 'n1', kind: 'announcement', createdAt: now - 40 * 60e3,
      text: { tr: 'Rüzgar nedeniyle plaj voleybolu bugün havuz yanındaki sahada.', en: 'Due to wind, beach volleyball is on the court by the pool today.', bg: 'Заради вятъра плажният волейбол днес е на игрището до басейна.', ru: 'Из-за ветра пляжный волейбол сегодня на площадке у бассейна.', pl: 'Z powodu wiatru siatkówka plażowa odbędzie się dziś na boisku przy basenie.', de: 'Wegen Wind findet Beachvolleyball heute auf dem Platz am Pool statt.', sv: 'På grund av blåst spelas beachvolleyboll idag på planen vid poolen.' } },
    { id: 'n2', kind: 'daily', createdAt: now - 3 * 3600e3,
      text: { tr: 'Bugünün programı hazır.', en: 'Today’s program is ready.', bg: 'Днешната програма е готова.', ru: 'Программа на сегодня готова.', pl: 'Program na dziś jest gotowy.', de: 'Das heutige Programm ist da.', sv: 'Dagens program är klart.' } },
  ];
}
