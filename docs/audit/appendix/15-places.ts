// Place names for 15-reader.ts. PROOF, not part of the product. Belongs to ../15-AI-AUTOMATION.md.
// Place list for the rule-based reader. PROOF, not the final list: the final list is the table "places" of 08-DATABASE-AUDIT.md (finding BE-16).
// Written forms are stored without accents and in small letters. A star means: up to three more letters may follow (Greek and Russian word endings).
export interface Place { id: string; en: string; el: string; ru: string; district: 'larnaca' | 'paphos' | 'limassol' | 'nicosia' | 'famagusta'; words: string[] }
const P = (id: string, en: string, el: string, ru: string, district: Place['district'], words: string): Place => ({ id, en, el, ru, district, words: words.split('|').map((x) => x.trim()) });
export const PLACES: Place[] = [
  P('LCA', 'Larnaca Airport', 'Αεροδρόμιο Λάρνακας', 'Аэропорт Ларнака', 'larnaca', 'lca'),
  P('PFO', 'Paphos Airport', 'Αεροδρόμιο Πάφου', 'Аэропорт Пафос', 'paphos', 'pfo'),
  P('larnaca', 'Larnaca', 'Λάρνακα', 'Ларнака', 'larnaca', 'λαρνακ*|λαρν|λαρ|larnak*|larnac*|larn|ларнак*'),
  P('limassol', 'Limassol', 'Λεμεσός', 'Лимассол', 'limassol', 'λεμεσ*|λεμ|lem|lim|lemes*|limass*|limassol*|limas*|limmas*|лимас*|лимасс*|лимасол*|лимассол*'),
  P('nicosia', 'Nicosia', 'Λευκωσία', 'Никосия', 'nicosia', 'λευκωσ*|λευκοσ*|λευκ|lefk|nic|lefkos*|leukos*|lefkws*|leykws*|nicosi*|nikosi*|никоси*|χωρα'),
  P('paphos', 'Paphos', 'Πάφος', 'Пафос', 'paphos', 'παφο*|παφ|paf|pafo*|papho*|пафос*'),
  P('ayia_napa', 'Ayia Napa', 'Αγία Νάπα', 'Айя-Напа', 'famagusta', 'αγια* ναπα*|agia* napa*|ayia* napa*|aya napa*|αγ ναπα*|ag napa*|ay napa*|аия нап*|ая нап*|ναπα*|napa*|напа|напу|напы|напе'),
  P('protaras', 'Protaras', 'Πρωταράς', 'Протарас', 'famagusta', 'πρωταρα*|protara*|протарас*'),
  P('paralimni', 'Paralimni', 'Παραλίμνι', 'Паралимни', 'famagusta', 'παραλιμν*|paralimn*|паралимн*'),
  P('kapparis', 'Kapparis', 'Κάππαρης', 'Каппарис', 'famagusta', 'καππαρ*|kappari*|kapari*|каппарис*'),
  P('cape_greco', 'Cape Greco', 'Κάβο Γκρέκο', 'Каво Греко', 'famagusta', 'καβο γκρεκο|cavo greco|kavo greko|cape greco|каво греко'),
  P('deryneia', 'Deryneia', 'Δερύνεια', 'Дериния', 'famagusta', 'δερυνει*|deryn*|derin*|дерини*'),
  P('limassol_port', 'Limassol Port', 'Λιμάνι Λεμεσού', 'Порт Лимассол', 'limassol', 'λιμανι λεμεσ*|λεμεσ* λιμανι|limassol port|limassol old port|limassol new port|lemes* limani|limani lemes*|порт лимасс*|лимасс* порт'),
  P('limassol_marina', 'Limassol Marina', 'Μαρίνα Λεμεσού', 'Марина Лимассол', 'limassol', 'limassol marina|μαρινα λεμεσ*|marina lemes*|марина лимасс*'),
  P('germasogeia', 'Germasogeia', 'Γερμασόγεια', 'Гермасойя', 'limassol', 'γερμασογ*|germasog*|yermasog*|гермасо*'),
  P('pissouri', 'Pissouri', 'Πισσούρι', 'Писсури', 'limassol', 'πισσουρ*|πισουρ*|pissour*|pisour*|писсур*|писур*'),
  P('troodos', 'Troodos', 'Τρόοδος', 'Троодос', 'limassol', 'τροοδ*|troodo*|trodos|троодос*|тродос*'),
  P('platres', 'Platres', 'Πλάτρες', 'Платрес', 'limassol', 'πλατρ*|platre*|платрес*'),
  P('omodos', 'Omodos', 'Όμοδος', 'Омодос', 'limassol', 'ομοδο*|omodo*|омодос*'),
  P('akrotiri', 'Akrotiri', 'Ακρωτήρι', 'Акротири', 'limassol', 'ακρωτηρ*|akrotir*|акротири'),
  P('episkopi', 'Episkopi', 'Επισκοπή', 'Епископи', 'limassol', 'επισκοπη*|episkopi|епископи'),
  P('kato_paphos', 'Kato Paphos', 'Κάτω Πάφος', 'Като Пафос', 'paphos', 'κατω παφο*|kato pafo*|kato papho*|като пафос*'),
  P('paphos_harbour', 'Paphos Harbour', 'Λιμανάκι Πάφου', 'Гавань Пафоса', 'paphos', 'paphos harbour|paphos harbor|λιμανακι παφο*|limanaki pafo*|гавань пафос*'),
  P('coral_bay', 'Coral Bay', 'Κόλπος Κοραλλίων', 'Корал Бей', 'paphos', 'coral bay|κοραλ μπει|κοραλ μπε*|κολπο* κοραλλιων|koral bei|koral bay|корал беи|корал бэи|коралл беи'),
  P('peyia', 'Peyia', 'Πέγεια', 'Пейя', 'paphos', 'πεγεια*|peyia*|pegeia*|pegia*|пеия'),
  P('polis', 'Polis', 'Πόλις Χρυσοχούς', 'Полис', 'paphos', 'πολισ|πολη χρυσοχου*|polis|poli xrisoxou*|poli chrysochou*|полис'),
  P('latchi', 'Latchi', 'Λατσί', 'Лачи', 'paphos', 'λατσι|latchi|latsi|лачи|латчи'),
  P('geroskipou', 'Geroskipou', 'Γεροσκήπου', 'Героскипу', 'paphos', 'γεροσκηπ*|geroskip*|yeroskip*|героскип*'),
  P('kouklia', 'Kouklia', 'Κούκλια', 'Куклия', 'paphos', 'κουκλια*|kouklia*|куклия|aphrodite hills|αφροδιτη χιλσ|афродита хиллс'),
  P('tala', 'Tala', 'Τάλα', 'Тала', 'paphos', 'ταλα|tala|тала'),
  P('oroklini', 'Oroklini', 'Ορόκλινη', 'Ороклини', 'larnaca', 'οροκλιν*|βοροκλιν*|oroklin*|voroklin*|ороклини'),
  P('pervolia', 'Pervolia', 'Περβόλια', 'Перволия', 'larnaca', 'περβολια*|pervolia*|перволи*'),
  P('kiti', 'Kiti', 'Κίτι', 'Кити', 'larnaca', 'κιτι|kiti|кити'),
  P('dhekelia', 'Dhekelia', 'Δεκέλεια', 'Декелия', 'larnaca', 'δεκελει*|dhekeli*|dekeli*|декели*'),
  P('zygi', 'Zygi', 'Ζύγι', 'Зиги', 'larnaca', 'ζυγι|zygi|zigi|зиги'),
  P('lefkara', 'Lefkara', 'Λεύκαρα', 'Лефкара', 'larnaca', 'λευκαρα*|lefkara*|лефкара*'),
  P('strovolos', 'Strovolos', 'Στρόβολος', 'Строволос', 'nicosia', 'στροβολο*|strovolo*|строволос*'),
  P('engomi', 'Engomi', 'Έγκωμη', 'Энгоми', 'nicosia', 'εγκωμη*|engomi*|egkomi*|энгоми'),
  P('lakatamia', 'Lakatamia', 'Λακατάμια', 'Лакатамия', 'nicosia', 'λακαταμια*|lakatamia*|лакатами*'),
  P('latsia', 'Latsia', 'Λατσιά', 'Лация', 'nicosia', 'λατσια|latsia|лация'),
  P('kakopetria', 'Kakopetria', 'Κακοπετριά', 'Какопетрия', 'nicosia', 'κακοπετρ*|kakopetr*|какопетри*'),
];
export const PLACE = Object.fromEntries(PLACES.map((p) => [p.id, p]));
/** Only these two towns have an airport. */
export const AIRPORT_OF: Record<string, string> = { larnaca: 'LCA', paphos: 'PFO' };
