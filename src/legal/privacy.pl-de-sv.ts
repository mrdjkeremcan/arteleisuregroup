// Gizlilik Politikası ve KVKK Aydınlatma Metni — Lehçe, Almanca ve İsveççe çeviri (Türkçe metin esastır).
import type { LegalDoc } from './types';

export const pl: LegalDoc = {
  title: 'Polityka prywatności i informacja o danych osobowych',
  updatedLabel: 'Ostatnia aktualizacja',
  intro:
    'Niniejsza informacja wyjaśnia, jak przetwarzane są Twoje dane osobowe podczas korzystania z aplikacji i strony ARTE (łącznie „Aplikacja”). Jest to obowiązek informacyjny z art. 10 tureckiej ustawy nr 6698 o ochronie danych osobowych („KVKK”) oraz informacja o prywatności zgodnie z RODO (ogólnym rozporządzeniem o ochronie danych, „RODO/GDPR”).',
  blocks: [
    { h: '1. Administrator danych', p: ['{company} („ARTE LEISURE GROUP”)', 'Adres: {address}', 'MERSİS: {mersis}', 'E-mail: {email} · KEP: {kep}'] },
    {
      h: '2. Jakie dane przetwarzamy',
      p: ['Aplikacja przetwarza wyłącznie minimum danych potrzebnych do działania usługi. Nie zbieramy lokalizacji, kontaktów, danych z mikrofonu ani danych płatniczych; nie używamy reklamowych ani śledzących plików cookie; nigdy nie sprzedajemy Twoich danych.'],
      list: [
        'Goście: imię i nazwisko (opcjonalnie), numer pokoju, data wymeldowania, kraj (opcjonalnie), wybrany hotel, język, zajęcia z ustawionym przypomnieniem oraz polubienia.',
        'Animatorzy: imię i nazwisko, zdjęcie profilowe (opcjonalnie), kod pracownika, specjalizacje, języki, krótki opis i posty.',
        'Dane techniczne: anonimowy identyfikator użytkownika, token powiadomień urządzenia, typ urządzenia i język; adres IP i czas dostępu w dziennikach bezpieczeństwa naszych dostawców.',
        'Zdjęcie jest wymagane tylko od animatorów i tylko wybrane przez nich; od gości nigdy nie prosimy o zdjęcie.',
      ],
    },
    {
      h: '3. Cele i podstawy prawne',
      list: [
        'Wyświetlanie programu dnia, pokazów, relacji i ogłoszeń Twojego hotelu — art. 5 ust. 2 lit. c KVKK (wykonanie umowy pobytu), art. 6 ust. 1 lit. b RODO.',
        'Wysyłanie przypomnień, programu dnia i ogłoszeń hotelu — tylko jeśli zezwolisz na powiadomienia i pozostawisz je włączone; art. 5 ust. 2 lit. c i f KVKK, art. 6 ust. 1 lit. b i f RODO. Powiadomienia możesz wyłączyć w każdej chwili w ustawieniach telefonu.',
        'Utworzenie i korzystanie z profilu gościa w trakcie pobytu — art. 5 ust. 2 lit. c KVKK, art. 6 ust. 1 lit. b RODO.',
        'Pokazywanie gościom profilu i zdjęcia animatora — Twoja wyraźna zgoda zgodnie z art. 5 ust. 1 KVKK i art. 6 ust. 1 lit. a RODO. Zgodę możesz wycofać w każdej chwili; nie wpływa to na zgodność z prawem przetwarzania przed jej wycofaniem.',
        'Bezpieczeństwo usługi, zapobieganie nadużyciom i usuwanie błędów — prawnie uzasadniony interes, art. 5 ust. 2 lit. f KVKK, art. 6 ust. 1 lit. f RODO.',
        'Wypełnianie obowiązków prawnych i odpowiadanie na Twoje żądania — art. 5 ust. 2 lit. ç KVKK, art. 6 ust. 1 lit. c RODO.',
      ],
    },
    { h: '4. Jak zbieramy dane', p: ['Dane są zbierane elektronicznie, w sposób automatyczny lub częściowo automatyczny, z formularzy i ustawień wypełnianych w Aplikacji oraz z Twojego urządzenia, gdy zezwolisz na powiadomienia. Programy, pokazy i ogłoszenia wprowadza kierownictwo hotelu.'] },
    {
      h: '5. Jak długo przechowujemy dane',
      list: [
        'Profil gościa, dane pokoju i token powiadomień: usuwane automatycznie w nocy po dacie wymeldowania. Profil możesz usunąć w każdej chwili przyciskiem „Usuń profil teraz” w Aplikacji.',
        'Ustawienia na urządzeniu (język, hotel, przypomnienia, polubienia): przechowywane tylko na Twoim urządzeniu do czasu usunięcia Aplikacji lub profilu; przypomnienia są usuwane po wymeldowaniu.',
        'Profil animatora: przechowywany, dopóki animator pracuje w hotelu, i usuwany przez kierownictwo po zakończeniu pracy. Niezatwierdzone zgłoszenia animatorów są usuwane w ciągu 30 dni.',
        'Relacje są widoczne przez 24 godziny; posty i ogłoszenia — maksymalnie 12 miesięcy, po czym są automatycznie usuwane.',
        'Dzienniki bezpieczeństwa dostawców podlegają ich własnym okresom przechowywania. Ustawowe obowiązki przechowywania pozostają bez zmian.',
      ],
    },
    {
      h: '6. Komu udostępniamy dane',
      p: ['Twoje dane udostępniamy wyłącznie poniższym odbiorcom i wyłącznie we wskazanych celach:'],
      list: [
        'Upoważnionym pracownikom Twojego hotelu i kierownictwu ARTE LEISURE GROUP (maksymalnie dwóm głównym administratorom) — w celu świadczenia usługi.',
        'Dostawcom infrastruktury (podmiotom przetwarzającym): Google (baza danych Firebase, uwierzytelnianie i funkcje serwerowe; serwery w Europie), Expo / 650 Industries Inc. (USA; dostarczanie powiadomień), Apple i Google (dostarczanie powiadomień na telefony), GitHub Inc. (USA; hosting strony).',
        'Organom publicznym — wyłącznie na podstawie zgodnego z prawem żądania.',
      ],
    },
    { h: '7. Przekazywanie danych za granicę', p: ['Część tych dostawców korzysta z serwerów poza Turcją (w Unii Europejskiej i USA). Przekazywanie odbywa się zgodnie z art. 9 KVKK na podstawie standardowych umów opublikowanych przez turecką Radę Ochrony Danych Osobowych i innych odpowiednich zabezpieczeń, a w przypadku osób w UE — na podstawie standardowych klauzul umownych z art. 46 RODO lub Ramowego porozumienia UE-USA w zakresie ochrony danych.'] },
    { h: '8. Bezpieczeństwo', p: ['Dane są przesyłane szyfrowanymi połączeniami (HTTPS/TLS). Każdy kierownik hotelu widzi tylko dane swojego hotelu, a goście — tylko własne dane. Używamy anonimowych identyfikatorów, ograniczamy dane do minimum i automatycznie usuwamy dane po upływie okresu przechowywania.'] },
    {
      h: '9. Twoje prawa na podstawie art. 11 KVKK',
      p: ['Zwracając się do administratora, masz prawo:'],
      list: [
        'a) dowiedzieć się, czy Twoje dane osobowe są przetwarzane;',
        'b) zażądać informacji o przetwarzaniu;',
        'c) poznać cel przetwarzania i sprawdzić, czy dane są wykorzystywane zgodnie z nim;',
        'ç) znać osoby trzecie w Turcji lub za granicą, którym przekazano dane;',
        'd) żądać sprostowania niekompletnych lub nieprawidłowych danych;',
        'e) żądać usunięcia lub zniszczenia danych na warunkach art. 7 KVKK;',
        'f) żądać powiadomienia osób trzecich, którym przekazano dane, o sprostowaniu lub usunięciu na podstawie lit. d i e;',
        'g) sprzeciwić się niekorzystnemu dla Ciebie wynikowi wynikającemu wyłącznie z automatycznej analizy Twoich danych;',
        'ğ) żądać naprawienia szkody wyrządzonej niezgodnym z prawem przetwarzaniem.',
      ],
    },
    {
      h: '10. Prawa osób w UE na podstawie RODO',
      list: [
        'Dostęp (art. 15), sprostowanie (art. 16), usunięcie (art. 17), ograniczenie przetwarzania (art. 18) i przenoszenie danych (art. 20);',
        'Sprzeciw wobec przetwarzania opartego na prawnie uzasadnionym interesie (art. 21);',
        'Wycofanie zgody w dowolnym momencie (art. 7 ust. 3);',
        'Prawo do niepodlegania decyzjom opartym wyłącznie na zautomatyzowanym przetwarzaniu (art. 22) — Aplikacja nie podejmuje takich decyzji;',
        'Wniesienie skargi do organu ochrony danych w kraju zamieszkania (art. 77) — w Polsce: Prezes Urzędu Ochrony Danych Osobowych (UODO).',
      ],
    },
    {
      h: '11. Jak skorzystać z praw',
      p: [
        'Profil możesz natychmiast usunąć w Aplikacji: Ustawienia › Mój profil › „Usuń profil teraz”.',
        'Inne żądania możesz złożyć pisemnie na adres {address}, przez KEP na {kep}, z kwalifikowanym podpisem elektronicznym lub mobilnym albo e-mailem na {email} z adresu, który wcześniej nam podałeś. Wnioski na podstawie KVKK należy składać w języku tureckim; rozpatrujemy również żądania w innych językach.',
        'Odpowiadamy niezwłocznie, najpóźniej w ciągu 30 dni, bezpłatnie. Jeśli czynność wymaga dodatkowych kosztów, może zostać pobrana opłata według taryfy tureckiej Rady Ochrony Danych Osobowych.',
        'Jeśli wniosek zostanie odrzucony, odpowiedź będzie niewystarczająca lub nie zostanie udzielona w terminie, możesz złożyć skargę do tureckiej Rady Ochrony Danych Osobowych (www.kvkk.gov.tr) w ciągu 30 dni od otrzymania odpowiedzi, a w każdym razie w ciągu 60 dni od złożenia wniosku.',
      ],
    },
    { h: '12. Dzieci', p: ['Aplikacja nie jest skierowana do dzieci poniżej 16 lat. Dzieci poniżej 16 lat powinny korzystać z niej wyłącznie pod nadzorem rodzica lub opiekuna. Nie wprowadzaj danych szczególnych kategorii, np. dotyczących zdrowia; Aplikacja nigdy o nie nie prosi.'] },
    { h: '13. Strona internetowa i pamięć przeglądarki', p: ['Strona przechowuje język, hotel i przypomnienia wyłącznie w lokalnej pamięci przeglądarki. Nie używamy reklamowych, analitycznych ani śledzących plików cookie.'] },
    { h: '14. Zmiany', p: ['Aktualizujemy tę informację w razie potrzeby. Aktualna wersja jest zawsze dostępna w Aplikacji i na stronie; o istotnych zmianach poinformujemy w Aplikacji.'] },
  ],
  footer: 'Informacja jest publikowana w języku tureckim, angielskim, bułgarskim, rosyjskim, polskim, niemieckim i szwedzkim. W razie rozbieżności rozstrzygająca jest wersja turecka.',
  applyLabel: 'Złóż wniosek e-mailem',
};

export const de: LegalDoc = {
  title: 'Datenschutzerklärung und Informationen zu personenbezogenen Daten',
  updatedLabel: 'Zuletzt aktualisiert',
  intro:
    'Diese Erklärung beschreibt, wie Ihre personenbezogenen Daten bei der Nutzung der ARTE-App und -Website (zusammen die „App“) verarbeitet werden. Sie ist die Informationspflicht nach Art. 10 des türkischen Datenschutzgesetzes Nr. 6698 („KVKK“) und die Datenschutzinformation nach der EU-Datenschutz-Grundverordnung („DSGVO“).',
  blocks: [
    { h: '1. Verantwortlicher', p: ['{company} („ARTE LEISURE GROUP“)', 'Anschrift: {address}', 'MERSİS: {mersis}', 'E-Mail: {email} · KEP: {kep}'] },
    {
      h: '2. Welche Daten wir verarbeiten',
      p: ['Die App verarbeitet nur die für den Dienst notwendigen Mindestdaten. Wir erheben keine Standort-, Kontakt-, Mikrofon- oder Zahlungsdaten, verwenden keine Werbe- oder Tracking-Cookies und verkaufen Ihre Daten nie.'],
      list: [
        'Gäste: Vor- und Nachname (freiwillig), Zimmernummer, Abreisedatum, Land (freiwillig), gewähltes Hotel, Sprache, Aktivitäten mit Erinnerung und Ihre Likes.',
        'Animateure: Vor- und Nachname, Profilfoto (freiwillig), Mitarbeitercode, Schwerpunkte, Sprachen, Kurzvorstellung und Beiträge.',
        'Technische Daten: anonyme Nutzerkennung, Push-Token des Geräts, Gerätetyp und Sprache; IP-Adresse und Zugriffszeit in den Sicherheitsprotokollen unserer Dienstleister.',
        'Fotos werden nur von Animateuren und nur das von ihnen gewählte Bild erbeten; Gäste werden nie nach einem Foto gefragt.',
      ],
    },
    {
      h: '3. Zwecke und Rechtsgrundlagen',
      list: [
        'Anzeige von Tagesprogramm, Shows, Stories und Mitteilungen Ihres Hotels — Art. 5 Abs. 2 lit. c KVKK (Erfüllung des Beherbergungsvertrags), Art. 6 Abs. 1 lit. b DSGVO.',
        'Versand von Erinnerungen, Tagesprogramm und Hotelmitteilungen — nur wenn Sie Mitteilungen erlauben und eingeschaltet lassen; Art. 5 Abs. 2 lit. c und f KVKK, Art. 6 Abs. 1 lit. b und f DSGVO. Sie können Mitteilungen jederzeit in den Telefoneinstellungen ausschalten.',
        'Anlegen und Nutzen Ihres Gastprofils während des Aufenthalts — Art. 5 Abs. 2 lit. c KVKK, Art. 6 Abs. 1 lit. b DSGVO.',
        'Anzeige des Profils und Fotos eines Animateurs für Gäste — Ihre ausdrückliche Einwilligung nach Art. 5 Abs. 1 KVKK und Art. 6 Abs. 1 lit. a DSGVO. Sie können die Einwilligung jederzeit widerrufen; die Rechtmäßigkeit der bis dahin erfolgten Verarbeitung bleibt unberührt.',
        'Sicherheit des Dienstes, Missbrauchsverhinderung und Fehlerbehebung — berechtigtes Interesse, Art. 5 Abs. 2 lit. f KVKK, Art. 6 Abs. 1 lit. f DSGVO.',
        'Erfüllung gesetzlicher Pflichten und Beantwortung Ihrer Anfragen — Art. 5 Abs. 2 lit. ç KVKK, Art. 6 Abs. 1 lit. c DSGVO.',
      ],
    },
    { h: '4. Wie wir Daten erheben', p: ['Die Daten werden elektronisch, automatisiert oder teilautomatisiert erhoben: aus den Formularen und Einstellungen, die Sie in der App ausfüllen, und von Ihrem Gerät, wenn Sie Mitteilungen erlauben. Programme, Shows und Mitteilungen werden von der Hotelleitung eingetragen.'] },
    {
      h: '5. Speicherdauer',
      list: [
        'Gastprofil, Zimmerdaten und Push-Token: werden in der Nacht nach Ihrem Abreisedatum automatisch gelöscht. Sie können Ihr Profil jederzeit mit „Profil jetzt löschen“ in der App löschen.',
        'Einstellungen auf Ihrem Gerät (Sprache, Hotel, Erinnerungen, Likes): nur auf Ihrem Gerät, bis Sie die App oder Ihr Profil löschen; Erinnerungen werden nach der Abreise entfernt.',
        'Animateurprofil: solange der Animateur im Hotel tätig ist; nach Ende der Tätigkeit entfernt die Hotelleitung das Profil. Nicht freigegebene Registrierungsanfragen werden innerhalb von 30 Tagen gelöscht.',
        'Stories sind 24 Stunden sichtbar, Beiträge und Mitteilungen höchstens 12 Monate; danach werden sie automatisch gelöscht.',
        'Für Sicherheitsprotokolle der Dienstleister gelten deren eigene Speicherfristen. Gesetzliche Aufbewahrungspflichten bleiben unberührt.',
      ],
    },
    {
      h: '6. Empfänger',
      p: ['Ihre Daten werden nur an folgende Empfänger und nur zu den genannten Zwecken weitergegeben:'],
      list: [
        'Befugte Mitarbeitende Ihres Hotels und die Leitung der ARTE LEISURE GROUP (höchstens zwei Hauptadministratoren) — zur Erbringung des Dienstes.',
        'Infrastruktur-Dienstleister (Auftragsverarbeiter): Google (Firebase-Datenbank, Authentifizierung und Serverfunktionen; Server in Europa), Expo / 650 Industries Inc. (USA; Zustellung von Mitteilungen), Apple und Google (Zustellung von Mitteilungen auf Telefone), GitHub Inc. (USA; Hosting der Website).',
        'Behörden — nur auf rechtmäßige Anforderung.',
      ],
    },
    { h: '7. Übermittlung ins Ausland', p: ['Einige dieser Dienstleister betreiben Server außerhalb der Türkei (in der Europäischen Union und den USA). Übermittlungen erfolgen nach Art. 9 KVKK auf Grundlage der von der türkischen Datenschutzbehörde veröffentlichten Standardverträge und anderer geeigneter Garantien sowie — für Personen in der EU — auf Grundlage von Standardvertragsklauseln nach Art. 46 DSGVO oder des EU-US-Datenschutzrahmens.'] },
    { h: '8. Sicherheit', p: ['Daten werden über verschlüsselte Verbindungen (HTTPS/TLS) übertragen. Jede Hotelleitung sieht nur die Daten ihres Hotels, Gäste nur ihre eigenen Einträge. Wir verwenden anonyme Kennungen, minimieren Daten und löschen abgelaufene Daten automatisch.'] },
    {
      h: '9. Ihre Rechte nach Art. 11 KVKK',
      p: ['Gegenüber dem Verantwortlichen haben Sie das Recht,'],
      list: [
        'a) zu erfahren, ob Ihre personenbezogenen Daten verarbeitet werden;',
        'b) Auskunft über die Verarbeitung zu verlangen;',
        'c) den Zweck der Verarbeitung zu erfahren und ob die Daten zweckentsprechend verwendet werden;',
        'ç) die Dritten im In- oder Ausland zu kennen, an die Daten übermittelt werden;',
        'd) die Berichtigung unvollständiger oder unrichtiger Daten zu verlangen;',
        'e) die Löschung oder Vernichtung der Daten unter den Voraussetzungen von Art. 7 KVKK zu verlangen;',
        'f) zu verlangen, dass Berichtigungen oder Löschungen nach d) und e) den Empfängern der Daten mitgeteilt werden;',
        'g) einem für Sie nachteiligen Ergebnis zu widersprechen, das ausschließlich durch automatisierte Analyse Ihrer Daten entsteht;',
        'ğ) Ersatz des durch rechtswidrige Verarbeitung entstandenen Schadens zu verlangen.',
      ],
    },
    {
      h: '10. Rechte von Personen in der EU nach der DSGVO',
      list: [
        'Auskunft (Art. 15), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18) und Datenübertragbarkeit (Art. 20);',
        'Widerspruch gegen Verarbeitung auf Grundlage berechtigter Interessen (Art. 21);',
        'Jederzeitiger Widerruf einer Einwilligung (Art. 7 Abs. 3);',
        'Keine ausschließlich automatisierte Entscheidung (Art. 22) — die App trifft keine solchen Entscheidungen;',
        'Beschwerde bei der Datenschutz-Aufsichtsbehörde Ihres Wohnsitzlandes (Art. 77).',
      ],
    },
    {
      h: '11. So machen Sie Ihre Rechte geltend',
      p: [
        'Ihr Profil können Sie sofort in der App löschen: Einstellungen › Mein Profil › „Profil jetzt löschen“.',
        'Andere Anliegen können Sie schriftlich an {address}, per KEP an {kep}, mit qualifizierter elektronischer oder mobiler Signatur oder per E-Mail an {email} von einer uns zuvor mitgeteilten E-Mail-Adresse richten. Anträge nach KVKK sind auf Türkisch zu stellen; Anliegen in anderen Sprachen werden ebenfalls bearbeitet.',
        'Wir antworten so schnell wie möglich, spätestens innerhalb von 30 Tagen und kostenlos. Erfordert die Bearbeitung zusätzliche Kosten, kann eine Gebühr nach dem Tarif der türkischen Datenschutzbehörde erhoben werden.',
        'Wird Ihr Antrag abgelehnt, ist die Antwort unzureichend oder erfolgt sie nicht fristgerecht, können Sie innerhalb von 30 Tagen nach Kenntnis der Antwort, spätestens jedoch 60 Tage nach Antragstellung, Beschwerde bei der türkischen Datenschutzbehörde (www.kvkk.gov.tr) einlegen.',
      ],
    },
    { h: '12. Kinder', p: ['Die App richtet sich nicht an Kinder unter 16 Jahren. Kinder unter 16 sollten die App nur unter Aufsicht eines Elternteils oder Vormunds nutzen. Bitte geben Sie keine besonderen Kategorien von Daten wie Gesundheitsdaten ein; die App fragt nie danach.'] },
    { h: '13. Website und Browserspeicher', p: ['Die Website speichert Ihre Sprache, Ihr Hotel und Ihre Erinnerungen nur im lokalen Speicher Ihres Browsers. Es werden keine Werbe-, Analyse- oder Tracking-Cookies verwendet.'] },
    { h: '14. Änderungen', p: ['Wir aktualisieren diese Erklärung bei Bedarf. Die aktuelle Fassung ist stets in der App und auf der Website veröffentlicht; über wesentliche Änderungen informieren wir in der App.'] },
  ],
  footer: 'Diese Erklärung wird auf Türkisch, Englisch, Bulgarisch, Russisch, Polnisch, Deutsch und Schwedisch veröffentlicht. Bei Abweichungen ist die türkische Fassung maßgeblich.',
  applyLabel: 'Antrag per E-Mail',
};

export const sv: LegalDoc = {
  title: 'Integritetspolicy och information om personuppgifter',
  updatedLabel: 'Senast uppdaterad',
  intro:
    'Denna information förklarar hur dina personuppgifter behandlas när du använder ARTE-appen och webbplatsen (tillsammans ”Appen”). Den utgör informationen enligt artikel 10 i Turkiets dataskyddslag nr 6698 (”KVKK”) och integritetsinformationen enligt EU:s dataskyddsförordning (”GDPR”).',
  blocks: [
    { h: '1. Personuppgiftsansvarig', p: ['{company} (”ARTE LEISURE GROUP”)', 'Adress: {address}', 'MERSİS: {mersis}', 'E-post: {email} · KEP: {kep}'] },
    {
      h: '2. Vilka uppgifter vi behandlar',
      p: ['Appen behandlar bara de uppgifter som krävs för tjänsten. Vi samlar inte in plats, kontakter, mikrofon eller betalningsuppgifter, använder inga reklam- eller spårningscookies och säljer aldrig dina uppgifter.'],
      list: [
        'Gäster: namn (frivilligt), rumsnummer, utcheckningsdatum, land (frivilligt), valt hotell, språk, aktiviteter med påminnelse och dina gillningar.',
        'Animatörer: namn, profilbild (frivilligt), personalkod, specialområden, språk, kort presentation och inlägg.',
        'Tekniska uppgifter: anonymt användar-ID, enhetens push-token, enhetstyp och språk; IP-adress och åtkomsttid i våra leverantörers säkerhetsloggar.',
        'Foton begärs bara från animatörer och bara den bild de själva väljer; gäster ombeds aldrig om ett foto.',
      ],
    },
    {
      h: '3. Ändamål och rättslig grund',
      list: [
        'Visa ditt hotells dagsprogram, shower, stories och meddelanden — KVKK art. 5.2 c (fullgörande av vistelseavtalet), GDPR art. 6.1 b.',
        'Skicka påminnelser, dagsprogram och hotellmeddelanden — bara om du tillåter aviseringar och har dem påslagna; KVKK art. 5.2 c och f, GDPR art. 6.1 b och f. Du kan stänga av aviseringar när som helst i telefonens inställningar.',
        'Skapa och använda din gästprofil under vistelsen — KVKK art. 5.2 c, GDPR art. 6.1 b.',
        'Visa en animatörs profil och foto för gäster — ditt uttryckliga samtycke enligt KVKK art. 5.1 och GDPR art. 6.1 a. Du kan när som helst återkalla samtycket; det påverkar inte behandlingen före återkallelsen.',
        'Tjänstens säkerhet, förhindrande av missbruk och felsökning — berättigat intresse, KVKK art. 5.2 f, GDPR art. 6.1 f.',
        'Uppfylla rättsliga skyldigheter och besvara dina begäranden — KVKK art. 5.2 ç, GDPR art. 6.1 c.',
      ],
    },
    { h: '4. Hur vi samlar in uppgifter', p: ['Uppgifterna samlas in elektroniskt, automatiskt eller delvis automatiskt, från formulär och inställningar du fyller i i Appen och från din enhet när du tillåter aviseringar. Program, shower och meddelanden läggs in av hotellets ledning.'] },
    {
      h: '5. Hur länge vi sparar uppgifter',
      list: [
        'Gästprofil, rumsuppgifter och push-token: raderas automatiskt natten efter utcheckningsdatumet. Du kan när som helst radera profilen med ”Radera profilen nu” i Appen.',
        'Inställningar på enheten (språk, hotell, påminnelser, gillningar): sparas bara på din enhet tills du raderar Appen eller profilen; påminnelser tas bort efter utcheckning.',
        'Animatörsprofil: sparas så länge animatören arbetar på hotellet och tas bort av ledningen när arbetet upphör. Ej godkända registreringsförfrågningar raderas inom 30 dagar.',
        'Stories visas i 24 timmar; inlägg och meddelanden i högst 12 månader och raderas sedan automatiskt.',
        'Leverantörernas säkerhetsloggar följer deras egna lagringstider. Lagstadgade lagringskrav gäller.',
      ],
    },
    {
      h: '6. Mottagare',
      p: ['Dina uppgifter delas bara med följande mottagare och bara för angivna ändamål:'],
      list: [
        'Behörig personal på ditt hotell och ledningen för ARTE LEISURE GROUP (högst två huvudadministratörer) — för att driva tjänsten.',
        'Infrastrukturleverantörer (personuppgiftsbiträden): Google (Firebase-databas, autentisering och serverfunktioner; servrar i Europa), Expo / 650 Industries Inc. (USA; leverans av aviseringar), Apple och Google (leverans av aviseringar till telefoner), GitHub Inc. (USA; webbhotell).',
        'Myndigheter — endast vid lagenlig begäran.',
      ],
    },
    { h: '7. Överföring utomlands', p: ['Några av leverantörerna har servrar utanför Turkiet (i EU och USA). Överföringar sker enligt KVKK art. 9 med de standardavtal som publicerats av Turkiets dataskyddsnämnd och andra lämpliga skyddsåtgärder, och — för personer i EU — med standardavtalsklausuler enligt GDPR art. 46 eller ramverket för dataskydd mellan EU och USA.'] },
    { h: '8. Säkerhet', p: ['Uppgifter överförs via krypterade anslutningar (HTTPS/TLS). Varje hotellchef ser bara sitt hotells uppgifter och gäster bara sina egna. Vi använder anonyma ID:n, minimerar uppgifter och raderar utgångna uppgifter automatiskt.'] },
    {
      h: '9. Dina rättigheter enligt KVKK art. 11',
      p: ['Genom att vända dig till den personuppgiftsansvarige har du rätt att'],
      list: [
        'a) få veta om dina personuppgifter behandlas;',
        'b) begära information om behandlingen;',
        'c) få veta ändamålet med behandlingen och om uppgifterna används i enlighet med det;',
        'ç) få veta vilka tredje parter i Turkiet eller utomlands som uppgifterna överförs till;',
        'd) begära rättelse av ofullständiga eller felaktiga uppgifter;',
        'e) begära radering eller förstöring av uppgifterna enligt villkoren i KVKK art. 7;',
        'f) begära att rättelser eller raderingar enligt d och e meddelas de tredje parter som fått uppgifterna;',
        'g) invända mot ett för dig negativt resultat som uppstår enbart genom automatiserad analys av dina uppgifter;',
        'ğ) kräva ersättning för skada orsakad av olaglig behandling.',
      ],
    },
    {
      h: '10. Rättigheter för personer i EU enligt GDPR',
      list: [
        'Tillgång (art. 15), rättelse (art. 16), radering (art. 17), begränsning (art. 18) och dataportabilitet (art. 20);',
        'Invändning mot behandling som grundas på berättigat intresse (art. 21);',
        'Återkallelse av samtycke när som helst (art. 7.3);',
        'Rätt att inte bli föremål för beslut som enbart grundas på automatiserad behandling (art. 22) — Appen fattar inga sådana beslut;',
        'Klagomål till dataskyddsmyndigheten i ditt bosättningsland (art. 77) — i Sverige: Integritetsskyddsmyndigheten (IMY).',
      ],
    },
    {
      h: '11. Så utövar du dina rättigheter',
      p: [
        'Du kan radera din profil direkt i Appen: Inställningar › Min profil › ”Radera profilen nu”.',
        'Andra begäranden kan skickas skriftligen till {address}, via KEP till {kep}, med kvalificerad elektronisk eller mobil signatur, eller per e-post till {email} från en e-postadress som du tidigare lämnat till oss. Ansökningar enligt KVKK ska göras på turkiska; begäranden på andra språk behandlas också.',
        'Vi svarar så snart som möjligt och senast inom 30 dagar, utan kostnad. Om åtgärden medför extra kostnader kan en avgift tas ut enligt taxan från Turkiets dataskyddsnämnd.',
        'Om din ansökan avslås, svaret är otillräckligt eller inte ges i tid kan du klaga hos Turkiets dataskyddsnämnd (www.kvkk.gov.tr) inom 30 dagar från att du fått svaret och i alla fall inom 60 dagar från ansökan.',
      ],
    },
    { h: '12. Barn', p: ['Appen riktar sig inte till barn under 16 år. Barn under 16 år bör bara använda Appen under tillsyn av förälder eller vårdnadshavare. Ange inga känsliga uppgifter, till exempel om hälsa; Appen ber aldrig om sådana.'] },
    { h: '13. Webbplats och lagring i webbläsaren', p: ['Webbplatsen sparar ditt språk, hotell och dina påminnelser bara i webbläsarens lokala lagring. Inga reklam-, analys- eller spårningscookies används.'] },
    { h: '14. Ändringar', p: ['Vi uppdaterar denna information vid behov. Den aktuella versionen publiceras alltid i Appen och på webbplatsen; vid väsentliga ändringar informerar vi i Appen.'] },
  ],
  footer: 'Informationen publiceras på turkiska, engelska, bulgariska, ryska, polska, tyska och svenska. Vid skillnader mellan versionerna gäller den turkiska texten.',
  applyLabel: 'Ansök via e-post',
};
