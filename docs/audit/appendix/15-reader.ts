// @ts-nocheck: keeps this example out of the type check of the app. Remove this line when you use the file (it needs target es2018 or later).
// Reader for short job messages. PROOF, version 3. Belongs to ../15-AI-AUTOMATION.md, chapters 3 and 5.
// It was tested only on invented messages, never on a real one. It is NOT part of the product.
// Before anybody uses it: the test with 60 locked real messages (15-AI-AUTOMATION.md, chapter 7) must be passed,
// and a native speaker of Greek and Russian must read the word lists.
// Marks R1 to R8 = repairs of an independent review.
// Rule-based reader for short job messages in Greek, Greeklish, English and Russian. PROOF of what simple rules can do. No AI, no outside call, no storage.
// It runs in the browser of the phone, so the pasted text does not have to leave the phone.
// Principle: say nothing rather than guess. A field that the text does not give stays empty and becomes a question.
import { AIRPORT_OF, PLACE, PLACES } from './15-places';

export type Kind = 'empty_vehicle' | 'return_wanted' | 'passenger_job' | 'cover_request';
export type State = 'read' | 'check';
export interface Found<T> { value: T; state: State; from: number; to: number } // from / to = position in the original text, so the screen can mark the words
export interface Draft {
  isJob: boolean; notAJob?: string; kind?: Found<Kind>; origin?: Found<string>; destination?: Found<string>; day?: Found<string>; time?: Found<string>; seats?: Found<number>; bags?: Found<number>;
  childSeats?: Found<number>; flight?: Found<string>; amount?: Found<number>; amountRole?: Found<'fare' | 'between'>; secondTrip: boolean; questions: string[];
}
interface Tok { t: string; n: boolean; a: number; b: number } // t = normalised text, n = number, a / b = position in the original

// ---------------------------------------------------------------- 1. text to words
function norm(s: string): string { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ς/g, 'σ'); }
function tokens(text: string): Tok[] {
  const out: Tok[] = []; const re = /[\p{L}\p{M}]+|\d+|→|⇒|->|=>|[^\s\p{L}\p{M}\d]/gu;
  for (const m of text.matchAll(re)) out.push({ t: norm(m[0]), n: /^\d/.test(m[0]), a: m.index!, b: m.index! + m[0].length });
  // "6μιση" = 6 and a half; "19го", "22nd", "16η" keep the ending as an own word, so the date rule can see it
  return out;
}
/** "λαρνακ*" = the word starts like this and has at most three more letters. "ακυρ**" = any ending. Without a star = exactly this word. */
function is(tok: Tok | undefined, word: string): boolean {
  if (!tok) return false; if (word.endsWith('**')) return tok.t.startsWith(word.slice(0, -2)); if (word.endsWith('*')) { const s = word.slice(0, -1); return tok.t.startsWith(s) && tok.t.length - s.length <= 3; } return tok.t === word;
}
const any = (tok: Tok | undefined, words: string): boolean => words.split(' ').some((w) => is(tok, w));
/** Position after the phrase when the phrase stands at i, otherwise -1. A dash or a full stop between the words is allowed. */
function phrase(T: Tok[], i: number, words: string[]): number {
  let j = i; for (let k = 0; k < words.length; k++) { if (k && T[j] && (T[j].t === '-' || T[j].t === '.' || T[j].t === "'")) j++; if (!is(T[j], words[k])) return -1; j++; } return j;
}
function has(T: Tok[], list: string): number { const ps = list.split('|').map((x) => x.trim().split(' ')); for (let i = 0; i < T.length; i++) for (const p of ps) if (phrase(T, i, p) > 0) return i; return -1; }

const NUM: Record<string, number> = {};
('ενα 1 ενασ 1 μια 1 μιαμιση 1 δυο 2 δυ 2 τρια 3 τρεισ 3 τεσσερα 4 τεσσερισ 4 πεντε 5 εξι 6 εφτα 7 επτα 7 οχτω 8 οκτω 8 εννια 9 εννεα 9 δεκα 10 εντεκα 11 δωδεκα 12 ' +
 'ena 1 enas 1 mia 1 dio 2 dyo 2 duo 2 tria 3 treis 3 tris 3 tessera 4 tesera 4 tesseris 4 pente 5 eksi 6 exi 6 efta 7 epta 7 oxto 8 okto 8 ohto 8 ennia 9 enia 9 deka 10 enteka 11 endeka 11 dodeka 12 ' +
 'one 1 two 2 three 3 four 4 five 5 six 6 seven 7 eight 8 nine 9 ten 10 eleven 11 twelve 12 ' +
 'один 1 одна 1 одно 1 два 2 две 2 двое 2 двух 2 три 3 трое 3 трех 3 четыре 4 четверо 4 четырех 4 пять 5 пятеро 5 пяти 5 шесть 6 шести 6 семь 7 семи 7 восемь 8 восьми 8 девять 9 девяти 9 десять 10 десяти 10 одиннадцать 11 двенадцать 12')
  .split(' ').forEach((w, i, a) => { if (i % 2 === 0) NUM[norm(w)] = Number(a[i + 1]); });
const num = (tok?: Tok): number | null => (!tok ? null : tok.n ? Number(tok.t) : NUM[tok.t] ?? null);

// ---------------------------------------------------------------- 2. word lists (all without accents)
const SEP = '→ ⇒ -> => - – — > / |';
const AIRPORT = 'αεροδρομι* αερολιμεν* αερ aerodromi* aer airport airp apt aeroport* аэропорт* аеропорт* аэр ад α/δ';
const GREEKLISH = 'avrio|simera|methavrio|apo|gia|pros|stis|tis|sto|sti|atoma|atomo|aerodromio|larnaka|lemeso|lemesos|pafo|pafos|lefkosia|kai|proi|vradi|apogevma|mesimeri|doulia|adios|valitses';
const SKIP = 'τησ του την τον το η ο τα tis tou tin ton to the of a an г город* hotel ξενοδοχει* ksenodoxei* xenodoxei* отель отеля отел* гостиниц* πολη city town центр* κεντρο kentro centre center international';
const FROM = 'απο apo που from iz ot из от с со ап откуда pickup παραλαβη paralavi';
const TO = 'για προσ gia pros ja to до в во на куда dropoff προορισμοσ destination heading';
const AT = 'στο στη στην στισ στα sto sti stin at in ειμαι eimai ime имею';
const PERSON = 'ατ ατομ* at ppl persn* chel chelovek* passazhir* atom* πελατ* pelat* επιβατ* epivat* epibat* pax passenger* people person* persons guest* tourist* adult* adults чел человек* человека пассажир* турист* взросл* гост* ενηλικ* enilik* клиент*';
const ADULT = 'adult* ενηλικ* enilik* взросл*';
const CHILD = 'child children kid kids παιδι παιδια paidi paidia pedi pedia ребен* дети детеи дет infant baby μωρο moro';
const SEATWORD = 'seats seat θεσεισ θεση theseis thesis мест места место';
const BAG = 'βαλ valiz* chemodan* βαλιτσ* valits* balits* bag bags suitcase* suitcases case cases luggage baggage чемодан* сумк* сумок αποσκευ* aposkev* багаж* bagaz*';
const MONEY = '€ eur euro euros ευρω ευρο evro evra euros евро evros';
const PRICE = 'τιμη timi price цена ценои fare κομιστρο komistro стоимость cost ποσο';

// ---------------------------------------------------------------- 3. not a job
const CANCEL = 'ακυρ**|akyr**|akir**|cancel**|отмен**'; // R1: any ending ("ακυρώθηκε", "akirothike", "отменяется")
const NOJOB: [string, string][] = [
  ['traffic', 'κινηση|kinisi|kinhsh|μπλοκο|mploko|bloko|ατυχημα|atixima|atyxima|atihima|ουρα|oura|accident|traffic|avoid|road|police|jam|αστυνομια|astinomia|авария|аварии|дтп|пробк*|трасс*|полиция|κλειστοσ δρομοσ'],
  ['talk about the past', 'χτεσ|χθεσ|xtes|xthes|extes|yesterday|last week|last night|προχτεσ|вчера|vchera|на прошлой|πηγα|piga'],
  ['question about opening hours', 'τι ωρα κλειν*|τι ωρα ανοιγ*|ti ora klin*|ti ora klein*|ti ora anig*|what time does|does it open|работает ли|открыт* ли|до скольк*'],
  ['for sale', 'πουλαω|πουλω|πωλειται|πουλιε*|poulao|pulao|pulaw|poulaw|polite|polise|sell|selling|for sale|продаю|продам|продает*'],
  ['help wanted', 'ζητειται οδηγ*|ζητουνται οδηγ*|zitite odig*|ziteitai odig*|driver wanted|вакансия|требуется водител*'],
  ['question about a price', 'ποσο παιρν*|ποσο χρεων*|poso pairn*|poso pern*|poso xreon*|how much|сколько стоит|сколько берет*'],
];

/** Does the euro sign in front of number i belong to it, or to the number before the sign? "18:30 €25" / "25€ 18.30" / "18.30 EUR 25" / "25 EUR 18:30" */
const euroBefore = (T: Tok[], i: number): boolean => {
  const c = T[i - 1], p = T[i - 2]; if (!any(c, MONEY) || !T[i]?.n || T[i + 1]?.t === ':') return false; if (!p?.n) return true;
  const left = p.b === c.a, right = c.b === T[i].a; if (right !== left) return right;
  return [':', '/', '.'].includes(T[i - 3]?.t) && T[i - 3].b === p.a;
};

// ---------------------------------------------------------------- 4. days
const DAY0 = 'segodnya|segodnia|σημερα|αποψε|simera|shmera|apopse|today|tonight|сегодня', DAY1 = 'αυριο|αυριαν*|avrio|aurio|avrian*|aurian*|zavtra|tomorrow|tmrw|tmr|tomorow|завтра|завтрашн*';
const DAY2 = 'μεθαυριο|μεθαυριαν*|methavrio|methaurio|metavrio|me8avrio|day after tomorrow|послезавтра';
const WEEK = ['κυριακη*|kyriak*|kiriak*|sunday|sun|воскресень*|вс', 'δευτερα*|deutera*|deftera*|monday|mon|понедельник*|пн', 'τριτη*|triti*|tuesday|tues|tue|вторник*|вт', 'τεταρτη*|tetarti*|wednesday|wed|среда|среду|среды|ср',
  'πεμπτη*|pempti*|pemti*|thursday|thurs|thur|thu|четверг*|чт', 'παρασκευη*|paraskevi*|paraskeui*|friday|fri|пятниц*|пт', 'σαββατο*|savvato*|sabbato*|savato*|saturday|sat|суббот*|сб'];
const MONTH = ['ιανουαρ*|γεναρ*|ianouar*|january|jan|genar*|январ*|янв', 'φεβρουαρ*|φλεβαρ*|fevrouar*|february|feb|феврал*|фев', 'μαρτι*|marti*|march|mar|март*', 'απριλ*|april*|april|apr|апрел*|апр', 'μαιου|μαιοσ|μαη|maiou|may|мая|маи', 'ιουν*|ioun*|june|jun|июн*',
  'ιουλ*|ioul*|july|jul|июл*', 'αυγουστ*|avgoust*|august|aug|август*|авг', 'σεπτεμβρ*|septem*|september|sep|sept|сентябр*|сен', 'οκτωβρ*|oktovr*|october|oct|октябр*|окт', 'νοεμβρ*|noemvr*|november|nov|ноябр*|ноя', 'δεκεμβρ*|dekemvr*|december|dec|декабр*|дек'];
const w1 = (tok: Tok | undefined, list: string) => list.split('|').some((w) => is(tok, w));

// ---------------------------------------------------------------- 5. times
type Part = 'am' | 'noon' | 'pm' | 'eve' | 'night';
interface Time { h: number; m: number; part: Part | null; exact: boolean; i: number; j: number; role: 'pickup' | 'landing' | 'takeoff' | null; ask?: boolean; plus?: number } // ask = "5:30" without a part of the day, plus = days to add
const PART: [Part, string[]][] = [
  ['am', ['πρωι', 'πρωιν*', 'proi', 'prwi', 'proin*', 'morning', 'утра', 'утром', 'am', 'a.m', 'πμ', 'π.μ', 'utra', 'utrom', 'ξημερωμα*', 'ksimeroma*', 'ximeroma*', 'xhmerwma*']], ['noon', ['μεσημερι*', 'mesimeri*', 'meshmeri*', 'дня', 'днем', 'noon']],
  ['pm', ['απογευμα*', 'απογεμα', 'apogevma*', 'apogeuma*', 'apogema', 'apoyevma', 'afternoon', 'pm', 'p.m', 'μμ', 'μ.μ']], ['eve', ['βραδυ', 'βραδια*', 'vradi', 'vrady', 'vradu', 'bradi', 'bradu', 'evening', 'вечера', 'вечером', 'vechera', 'vecherom', 'tonight', 'αποψε', 'apopse']],
  ['night', ['νυχτα*', 'nixta', 'nyxta', 'nychta', 'nihta', 'night', 'ночи', 'ночью']]];
function partAt(T: Tok[], i: number): [Part, number] | null { // looks at i and skips "το", "in the", ","
  let k = i; for (let n = 0; n < 3 && any(T[k], 'το τη την τα to ti tin ta in the at στο sto'); n++) k++;
  for (const [p, ws] of PART) for (const w of ws) { const e = phrase(T, k, w.split('.')); if (e > 0) return [p, e]; } return null;
}
function partBefore(T: Tok[], i: number): Part | null { // "in the morning at 8": the part of the day stands at most three words before the hour
  for (let k = i - 1; k >= Math.max(0, i - 3); k--) { if (T[k].n || T[k].t === ',' || T[k].t === '.') break; for (const [p, ws] of PART) if (ws.some((w) => !w.includes('.') && is(T[k], w))) return p; if (!any(T[k], HOURMARK + ' το to')) break; }
  return null;
}
function to24(h: number, part: Part | null): number {
  if (part === 'am') return h === 12 ? 0 : h; if (part === 'noon') return h >= 1 && h <= 5 ? h + 12 : h; if (part === 'pm') return h < 12 ? h + 12 : h;
  if (part === 'eve') return h >= 5 && h < 12 ? h + 12 : h === 12 ? 0 : h; if (part === 'night') return h >= 9 && h < 12 ? h + 12 : h === 12 ? 0 : h; return h;
}
const RU_HALF: Record<string, number> = { первого: 1, второго: 2, третьего: 3, четвертого: 4, пятого: 5, шестого: 6, седьмого: 7, восьмого: 8, девятого: 9, десятого: 10, одиннадцатого: 11, двенадцатого: 12 };
const HOURMARK = 'στισ στη στην stis sti stin ωρα ora wra κατα kata γυρω around about at в к около с after μετα meta';

function findTimes(T: Tok[], dates: { i: number; j: number }[]): Time[] {
  const out: Time[] = []; const inDate = (i: number) => dates.some((d) => i >= d.i && i < d.j);
  const push = (h: number, m: number, i: number, j: number, exact: boolean, part: Part | null) => { if (h <= 23 && m <= 59 && !out.some((x) => i < x.j && j > x.i)) out.push({ h: to24(h, part), m, part, exact: exact || part !== null || h > 12 || h === 0, i, j, role: null }); };
  for (let i = 0; i < T.length; i++) {
    if (inDate(i)) continue;
    // 18:30, 14.35, with an optional part of the day behind it
    if (T[i].n && T[i].t.length <= 2 && (T[i + 1]?.t === ':' || T[i + 1]?.t === '.') && T[i + 2]?.n && T[i + 2].t.length === 2 && T[i + 1].a === T[i].b && T[i + 2].a === T[i + 1].b && (T[i + 1].t === ':' || (!euroBefore(T, i) && !any(T[i - 1], PRICE) && !(T[i - 1]?.t === ':' && any(T[i - 2], PRICE)) && !(any(T[i + 3], MONEY) && !T[i + 4]?.n)))) {
      const p = partAt(T, i + 3), pb = p ? null : partBefore(T, T[i - 1]?.t === ',' ? i - 1 : i), n = out.length; push(+T[i].t, +T[i + 2].t, i, p ? p[1] : i + 3, true, p ? p[0] : pb); // R2: "tomorrow afternoon 5:30"
      if (out.length > n && !p && !pb && +T[i].t >= 1 && +T[i].t <= 11 && !T[i].t.startsWith('0')) out[n].ask = true; // R3: "5:30" can be morning or evening, "05:30" cannot
      if (p) i = p[1] - 1; else i += 2; continue;
    }
    if (T[i].n && T[i].t.length === 4 && any(T[i - 1], HOURMARK + ' time up pickup') && +T[i].t.slice(0, 2) < 24 && +T[i].t.slice(2) < 60) { push(+T[i].t.slice(0, 2), +T[i].t.slice(2), i, i + 1, true, null); continue; }
    if (num(T[i]) !== null && num(T[i])! < 13 && any(T[i + 1], 'με me εωσ eos μεχρι mexri - – to до') && num(T[i + 2]) !== null && partAt(T, i + 3)) { const p = partAt(T, i + 3)!; push(num(T[i])!, 0, i, p[1], false, p[0]); i = p[1] - 1; continue; }
    if (num(T[i]) !== null && num(T[i])! < 13 && any(T[i - 1], HOURMARK + ' from από απο apo') && any(T[i + 1], 'με me εωσ eos μεχρι mexri - – to до') && T[i + 2]?.n && +T[i + 2].t > 12 && +T[i + 2].t <= 24 && T[i + 3]?.t !== ':') { push(num(T[i])!, 0, i, i + 3, true, null); i += 2; continue; }
    if (any(T[i], 'between μεταξυ metaksi metaxy между') && num(T[i + 1]) !== null && num(T[i + 3]) !== null && partAt(T, i + 4)) { const p = partAt(T, i + 4)!; push(num(T[i + 1])!, 0, i, p[1], false, p[0]); i = p[1] - 1; continue; }
    // now, in 40 minutes, in an hour
    if (any(T[i], 'τωρα tora twra now сеичас')) { push(REF.h, REF.m, i, i + 1, true, null); continue; }
    if (any(T[i], 'σε se in через') && num(T[i + 1]) !== null && any(T[i + 2], 'λεπτα λεπτ* lepta minutes min mins минут* мин')) { const t = REF.h * 60 + REF.m + num(T[i + 1])!; push(Math.floor(t / 60) % 24, t % 60, i, i + 3, true, null); if (t >= 1440 && out.length) out[out.length - 1].plus = 1; continue; } // R5: 23:40 and 40 minutes is tomorrow
    // half past five, quarter to eight
    if (any(T[i], 'half quarter') && any(T[i + 1], 'past to') && num(T[i + 2]) !== null) { const p = partAt(T, i + 3), h = num(T[i + 2])!, q = T[i].t === 'half' ? 30 : 15; const mm = T[i + 1].t === 'past' ? q : 60 - q; const hh = T[i + 1].t === 'past' ? h : h - 1; push(hh, mm, i, p ? p[1] : i + 3, false, p ? p[0] : null); continue; }
    // полседьмого, в половине седьмого, без четверти девять, без 15 девять, четверть девятого
    const half = /^пол(?:овин[аеу])?(.*)$/.exec(T[i].t); if (half) { const wd = half[1] || (T[i + 1]?.t === '-' ? T[i + 2]?.t : T[i + 1]?.t) || ''; const h = RU_HALF[wd]; if (h) { const e = half[1] ? i + 1 : T[i + 1]?.t === '-' ? i + 3 : i + 2; const p = partAt(T, e); push(h - 1 || 12, 30, i, p ? p[1] : e, false, p ? p[0] : partBefore(T, i)); continue; } }
    if (T[i].t === 'без' && num(T[i + 2]) !== null && (T[i + 1]?.t === 'четверти' || num(T[i + 1]) !== null)) { const mm = T[i + 1].t === 'четверти' ? 15 : num(T[i + 1])!; const p = partAt(T, i + 3); push(num(T[i + 2])! - 1 || 12, 60 - mm, i, p ? p[1] : i + 3, false, p ? p[0] : null); continue; }
    if (T[i].t === 'четверть' && RU_HALF[T[i + 1]?.t]) { const p = partAt(T, i + 2); push(RU_HALF[T[i + 1].t] - 1 || 12, 15, i, p ? p[1] : i + 2, false, p ? p[0] : null); continue; }
    // noon and midnight as words
    if (any(T[i], 'noon полдень') && num(T[i - 1]) === null) { push(12, 0, i, i + 1, true, null); continue; } if (any(T[i], 'midnight μεσανυχτα mesanixta mesanyxta полночь')) { push(0, 0, i, i + 1, true, null); continue; }
    // a single hour: only with a word before it (στις, at, в) or a part of the day behind it
    const h = num(T[i]); if (h === null || h < 0 || h > 23 || (T[i].n && T[i].t.length > 2)) continue;
    let j = i + 1, m = 0, ext = false;
    if (any(T[j], 'μιση misi mish') && T[j].a === T[i].b) { m = 30; j += 1; ext = true; } else if (any(T[j], 'και kai ke k')) { // 6 και μισή, 8 και τέταρτο, 8 και 10
      if (any(T[j + 1], 'μιση misi mish')) { m = 30; j += 2; ext = true; } else if (any(T[j + 1], 'τεταρτο tetarto')) { m = 15; j += 2; ext = true; } else if (num(T[j + 1]) !== null && (partAt(T, j + 2) || any(T[i - 1], HOURMARK))) { m = num(T[j + 1])!; j += 2; ext = true; }
    } else if (any(T[j], 'παρα para')) { if (any(T[j + 1], 'τεταρτο tetarto')) { m = -15; j += 2; ext = true; } else if (num(T[j + 1]) !== null) { m = -num(T[j + 1])!; j += 2; ext = true; } }
    if (any(T[j], 'час часа часов ωρα ora o') && !(T[j].t === 'o' && T[j + 1]?.t !== "'")) j += T[j].t === 'o' ? 3 : 1; // 3 часа, 9 o'clock
    const p = partAt(T, j); const marked = (ext && m === 30) || any(T[i - 1], HOURMARK) || (any(T[i - 1], 'τισ tis') && any(T[i - 2], 'απο apo μετα meta κατα kata'));
    if (!p && !marked) continue; if (!p && any(T[j], PERSON + ' ' + BAG + ' ' + SEATWORD + ' ' + MONEY + ' минут* λεπτα lepta minutes χιλιομετρα km')) continue; if (!p && (T[j]?.t === '/' || T[j]?.t === '.' || T[j]?.t === ':') && T[j + 1]?.n) continue;
    const hh = m < 0 ? h - 1 : h, pb = p ? null : partBefore(T, i); push(hh, m < 0 ? 60 + m : m, i, p ? p[1] : j, false, p ? p[0] : pb); if (p) i = p[1] - 1; else if (ext) i = j - 1;
  }
  // what the time belongs to: the word closest before it decides
  for (const t of out) for (let k = t.i - 1; k >= Math.max(0, t.i - 7); k--) {
    if (T[k].t === '.' && T[k + 1]?.a > T[k].b) break; if (out.some((x) => x !== t && k >= x.i && k < x.j)) break;
    if (any(T[k], 'pickup παραλαβη paralavi подачи подача забрать collection collect') || (T[k].t === 'up' && T[k - 1]?.t === 'pick')) { t.role = 'pickup'; break; }
    if (any(T[k], 'lands landing land arriving arrival arrives προσγειωση* φτανει ftanei αφιξη afixi прилет прилетает прибытие')) { t.role = 'landing'; break; }
    if (any(T[k], 'departs takeoff απογειωση* apogeiosi вылет вылетает')) { t.role = 'takeoff'; break; }
  }
  return out;
}

// ---------------------------------------------------------------- 6. the reader
let REF = { y: 2027, mo: 1, d: 12, h: 10, m: 0 };
const isoDay = (off: number) => new Date(Date.UTC(REF.y, REF.mo - 1, REF.d + off)).toISOString().slice(0, 10);
const utc = (y: number, m: number, d: number) => Date.UTC(y, m - 1, d);

/** now = the present moment as shown on a clock in Cyprus. */
export function readMessage(text: string, now: { y: number; mo: number; d: number; h: number; m: number }): Draft {
  REF = now; const T = tokens(text.slice(0, 1000)); const d: Draft = { isJob: false, secondTrip: false, questions: [] };
  const F = <X,>(value: X, i: number, j: number, state: State = 'read'): Found<X> => ({ value, state, from: T[i].a, to: T[Math.max(i, j - 1)].b });
  const used = new Set<number>(); const use = (i: number, j: number) => { for (let k = i; k < j; k++) used.add(k); };

  // --- flight number: capital letters or the word "flight" before it, and an airline that flies to Cyprus
  const FL = /(^|[^A-Za-z0-9])(CY|A3|OA|W6|W4|FR|U2|LH|BA|TK|EK|EL|PC|LS|BY|DE|VY|AF|SK|QS|GQ|LO|LX|OS|KL|SN|EW|RO|JU|LY|IZ|6H|MS|RJ|ME|GF|QR|EY|AY|DY|OU|H4|SU|S7|ZF|EZY|RYR|WZZ|TOM|EXS|CYP)[ -]?(\d{2,4})(?!\d|[:.]\d)/g;
  let fl = FL.exec(text); if (!fl) { const m = /(?:flight|fl\.|πτήση|πτηση|ptisi|рейс)\s*:?\s*([a-z][a-z0-9]|[0-9][a-z])[ -]?(\d{2,4})(?!\d)/iu.exec(text); if (m) fl = [m[0], '', m[1].toUpperCase(), m[2]] as any, ((fl as any).index = m.index); }
  if (fl) { const a = text.indexOf(fl[3], (fl as any).index) - 0, st = (fl as any).index + fl[1].length; d.flight = { value: fl[2].toUpperCase() + fl[3], state: 'read', from: st, to: a + fl[3].length }; T.forEach((t, i) => { if (t.a >= st && t.b <= a + fl![3].length) used.add(i); }); }

  // --- dates: 14/1, 14.01.2027, 14 January, weekday, tomorrow
  const dates: { i: number; j: number; iso: string; state: State }[] = []; const words: { i: number; j: number; iso: string; state: State }[] = [];
  const clock = T.some((t, i) => t.n && T[i + 1]?.t === ':' && T[i + 2]?.n);
  for (let i = 0; i < T.length; i++) {
    const put = (day: number, mon: number, yr: number | null, j: number) => {
      if (day < 1 || day > 31 || mon < 1 || mon > 12) return; let y = yr ?? now.y; if (y < 100) y += 2000; if (yr === null && utc(y, mon, day) < utc(now.y, now.mo, now.d)) y++;
      const far = (utc(y, mon, day) - utc(now.y, now.mo, now.d)) / 86_400_000; dates.push({ i, j, iso: new Date(utc(y, mon, day)).toISOString().slice(0, 10), state: far < 0 || far > 90 ? 'check' : 'read' });
    };
    const s = T[i + 1]?.t;
    if (T[i].n && T[i].t.length <= 2 && T[i + 2]?.n && T[i + 2].t.length <= 2 && T[i + 1].a === T[i].b && T[i + 2].a === T[i + 1].b && !used.has(i)) {
      const y = T[i + 3]?.t === s && T[i + 4]?.n && (T[i + 4].t.length === 4 || T[i + 4].t.length === 2) && T[i + 3].a === T[i + 2].b && T[i + 4].a === T[i + 3].b ? +T[i + 4].t : null;
      if (T[i].t === '24' && T[i + 2].t === '7' && y === null) continue; if (s === '/' || (s === '-' && y !== null) || (s === '.' && (y !== null || (clock && +T[i + 2].t >= 1 && +T[i + 2].t <= 12 && T[i + 2].t.length === 2)))) { put(+T[i].t, +T[i + 2].t, y, y !== null ? i + 5 : i + 3); i += y !== null ? 4 : 2; continue; }
    }
    if (T[i].n && T[i].t.length <= 2 && +T[i].t >= 1 && +T[i].t <= 31 && T[i + 1]?.a === T[i].b && any(T[i + 1], 'st nd rd th го ого η ης') && MONTH.findIndex((m) => w1(T[i + 2], m)) < 0) { const dd = +T[i].t; const mm = dd >= now.d ? now.mo : now.mo % 12 + 1; put(dd, mm, null, i + 2); if (dates.length) dates[dates.length - 1].state = 'check'; i += 1; continue; }
    const mo = MONTH.findIndex((m) => w1(T[i + 1], m)); if (T[i].n && T[i].t.length <= 2 && mo >= 0) { const y = T[i + 2]?.n && T[i + 2].t.length === 4 ? +T[i + 2].t : null; put(+T[i].t, mo + 1, y, y ? i + 3 : i + 2); i += y ? 2 : 1; continue; }
    if (phrase(T, i, ['day', 'after', 'tomorrow']) > 0) { words.push({ i, j: i + 3, iso: isoDay(2), state: 'read' }); i += 2; continue; }
    if (w1(T[i], DAY2)) words.push({ i, j: i + 1, iso: isoDay(2), state: 'read' }); else if (w1(T[i], DAY1)) words.push({ i, j: i + 1, iso: isoDay(1), state: 'read' }); else if (w1(T[i], DAY0)) words.push({ i, j: i + 1, iso: isoDay(0), state: 'read' });
    else { const wd = WEEK.findIndex((x) => w1(T[i], x)); if (wd >= 0 && !(any(T[i - 1], 'και kai') && T[i].t.startsWith('τεταρτ'))) { const today = new Date(utc(now.y, now.mo, now.d)).getUTCDay(); const off = (wd - today + 7) % 7; words.push({ i, j: i + 1, iso: isoDay(off), state: off === 0 ? 'check' : 'read' }); } }
  }
  dates.forEach((x) => use(x.i, x.j)); const times = findTimes(T, dates); times.forEach((x) => use(x.i, x.j));

  // --- a second trip in the same text (return, back on ...). "returning empty" and "back to Paphos" are not a second trip.
  // --- an outbound trip with customers and the empty way home in one text: only the part from the word "empty" on counts for places and time
  const emptyAt = has(T, 'αδειοσ|αδειο|αδεια|αδειανοσ|αδειαν*|adios|adeios|adio|adianos|adeianos|empty|пусто*|пустая|порожн*|порожняком|porozhnyakom|pustoi|без пассажиров|без клиентов|car free|without passengers');

  // --- places
  interface Hit { id: string; i: number; j: number; role: 'from' | 'to' | 'at' | null; state: State }
  let hits: Hit[] = [];
  for (let i = 0; i < T.length; i++) {
    let best: { id: string; j: number } | null = null;
    for (const p of PLACES) for (const w of p.words) { const e = phrase(T, i, w.split(' ')); if (e > 0 && (!best || e > best.j)) best = { id: p.id, j: e }; }
    if (best && !used.has(i)) { hits.push({ id: best.id, i, j: best.j, role: null, state: 'read' }); i = best.j - 1; }
  }
  for (let i = 0; i < T.length; i++) if (any(T[i], AIRPORT) || phrase(T, i, ['α', '/', 'δ']) > 0) { // the airport word belongs to the town next to it
    let a = T[i].t === 'α' ? i + 3 : i + 1; while (any(T[a], 'τησ του tis tou of в г ( .')) a++; let b = i - 1; while (b >= 0 && any(T[b], 'international ( )')) b--;
    const nx = hits.find((h) => h.i === a && AIRPORT_OF[h.id]), pv = hits.find((h) => h.j - 1 === b && AIRPORT_OF[h.id]); const latin = T[i].t === 'airport'; const h = latin ? pv ?? nx : nx ?? pv;
    if (h) { h.id = AIRPORT_OF[h.id]; h.i = Math.min(h.i, i); h.j = Math.max(h.j, i + 1); } else if (!hits.some((x) => (x.id === 'LCA' || x.id === 'PFO') && Math.abs(x.i - i) <= 2)) d.questions.push('Which airport, Larnaca or Paphos?');
  }
  hits = hits.filter((h, k) => !(k && hits[k - 1].id === h.id && h.i - hits[k - 1].j <= 2)); // "Larnaca Airport LCA" is one place
  const gl = has(T, GREEKLISH) >= 0;
  for (const h of hits) { // the word before the place gives the direction
    let k = h.i - 1; for (let n = 0; n < 4 && k >= 0 && (any(T[k], SKIP) && (gl || !any(T[k], 'to')) || T[k].t === ':' || T[k].t === '('); n++) k--;
    if (T[k]?.t === 'off' && T[k - 1]?.t === 'drop') h.role = 'to'; else if (T[k]?.t === 'up' && T[k - 1]?.t === 'pick') h.role = 'from'; else if (any(T[k], FROM)) h.role = 'from'; else if (any(T[k], TO)) h.role = 'to'; else if (any(T[k], AT)) h.role = 'at';
    if (h.role === 'to' && any(T[k], 'в на') && (T[k - 1]?.t === 'я' || any(T[k - 1], 'отель отеля отел* гостиниц* вилл* ресторан*') || T[k + 1]?.t === 'аэропорту')) h.role = 'at'; if (h.role === 'at' && any(T[k - 1], 'dropping off landing arriving ειμαι eimai')) h.role = 'from'; if (any(T[k], 'ειμαι eimai')) h.role = 'from';
  }
  let cut = T.length; const second = has(T, 'επιστροφη|epistrofi|πισω|piso|pisw|обратно|return on|and return|and back|back on|return transfer|departure :|αναχωρηση :');
  if (second > 0 && new Set(hits.filter((h) => h.i < second).map((h) => h.id)).size >= 2) { d.secondTrip = true; cut = second; }
  const d2 = dates.find((x) => x.iso !== dates[0].iso); if (d2) { d.secondTrip = true; cut = Math.min(cut, d2.i); }
  if (!d.secondTrip && hits.length >= 3 && emptyAt < 0) { // third place with an own time or an own pair behind the first route
    const p3 = hits[2], p4 = hits[3]; const own = times.some((x) => x.i > hits[1].i && x.role === null) && times.length >= 2; const back = p3.id === hits[0].id && p3.i - hits[1].j <= 2;
    if ((p4 && own) || back) { d.secondTrip = true; const t2 = times.filter((x) => x.i > hits[1].j && x.i < p3.i)[0]; cut = back ? cut : t2 && times[0] !== t2 ? t2.i : p3.i; }
  }
  let use2 = hits.filter((h) => h.i < cut); if (use2.length < 2) use2 = hits; if (emptyAt >= 0 && hits.filter((h) => h.i > emptyAt).length >= 2 && hits.length > 2) use2 = hits.filter((h) => h.i > emptyAt);
  const A = use2[0], B = use2.find((h) => h !== A && h.id !== A?.id);
  if (A && B) {
    let o = A, z = B; let state: State = 'read'; const fr = use2.find((h) => h.role === 'from') ?? (A.role === 'at' ? A : undefined), to = use2.find((h) => h.role === 'to' && h !== fr);
    if (fr && to) { o = fr; z = to; } else if (fr) { o = fr; z = use2.find((h) => h.id !== fr.id)!; } else if (to) { z = to; o = use2.find((h) => h.id !== to.id)!; const pair = B.i <= A.j || (B.i === A.j + 1 && SEP.split(' ').includes(T[A.j].t)); // "free for Limassol - Nicosia" is a route in this order
      if (A.role === 'to' && (B.role === 'to' || pair)) { o = A; z = B; state = 'check'; } }
    d.origin = F(o.id, o.i, o.j, state); d.destination = F(z.id, z.i, z.j, state);
  } else if (A) { if (A.role === 'to') d.destination = F(A.id, A.i, A.j); else if (A.role) d.origin = F(A.id, A.i, A.j); else d.origin = F(A.id, A.i, A.j, 'check'); }

  const abroad = has(T, 'αθηνα|αθηνασ|athina|athens|αθηνων|θεσσαλονικη|thessaloniki|london|λονδινο|londino|heathrow|gatwick|stansted|manchester|vienna|berlin|frankfurt|paris|rome|warsaw|tel aviv|dubai|афин*|лондон*|тель авив*|варшав*|берлин*');
  if (abroad >= 0 && d.origin && d.destination) { d.origin.state = d.destination.state = 'check'; d.questions.push('A foreign city is named. Is the direction of the taxi trip right?'); }

  // --- which time and which day
  const fix = has(T, 'λαθοσ|lathos|sorry|συγγνωμη|signomi|sygnomi|διορθωση|diorthosi|correction|ошиб*|вернее|точнее|изменение|not|οχι|oxi|τελικα|telika|actually');
  const old = has(T, 'αντι|anti|instead of|вместо'); if (old >= 0 && times.length > 1) { const o = times.find((x) => x.i > old); if (o) { times.splice(times.indexOf(o), 1); } }
  let ts = times.filter((x) => x.i < cut); if (emptyAt >= 0 && use2[0]?.i > emptyAt && hits.length > 2) { const late = ts.filter((x) => x.i > emptyAt); if (late.length) ts = late; }
  let tm: Time | undefined = ts.find((x) => x.role === 'pickup') ?? ts.find((x) => x.role !== 'takeoff'); let corrected = false;
  if (fix >= 0) { const after = ts.filter((x) => x.i > fix); const before = ts.filter((x) => x.i < fix); if (after.length && before.length) { tm = after[after.length - 1]; corrected = true; if (!tm.exact && before[before.length - 1].part) { tm.part = before[before.length - 1].part; tm.h = to24(tm.h, tm.part); tm.exact = true; } } }
  let loose = false; if (tm && (!tm.exact || tm.ask) && ts.length === 1) { const ps = T.map((_, i) => i).filter((i) => !(i >= tm!.i && i < tm!.j) && !(tm!.i <= i && i < tm!.j)).map((i) => PART.find(([, ws]) => ws.some((w) => !w.includes('.') && w !== 'am' && w !== 'pm' && is(T[i], w) && !any(T[i - 1], 'good')))?.[0]).filter(Boolean) as Part[]; if (new Set(ps).size === 1) { tm.part = ps[0]; tm.h = to24(tm.h, ps[0]); tm.exact = true; tm.ask = false; loose = true; } } // "good morning" says nothing about the trip
  if (!tm) { const k = T.findIndex((t, i) => t.n && t.t.length === 4 && !used.has(i) && +t.t.slice(0, 2) < 24 && +t.t.slice(2) < 60 && +t.t % 5 === 0 && !(+t.t > 2023 && +t.t < 2030) && !any(T[i + 1], MONEY) && !any(T[i - 1], MONEY + ' + 00357 357')); if (k >= 0) { tm = { h: +T[k].t.slice(0, 2), m: +T[k].t.slice(2), part: null, exact: true, i: k, j: k + 1, role: null }; loose = true; use(k, k + 1); } } // "1400" without any mark
  if (tm) {
    if (tm.exact) d.time = F(`${String(tm.h).padStart(2, '0')}:${String(tm.m).padStart(2, '0')}`, tm.i, tm.j, corrected || loose || tm.ask || tm.role === 'landing' || ts.length > 1 ? 'check' : 'read');
    if (!tm.exact || tm.ask) d.questions.push(`${tm.h}:${String(tm.m).padStart(2, '0')} in the morning or in the evening?`);
    if (tm.role === 'landing') { d.questions.push('This is the landing time. When should the driver be there?'); if (d.origin && AIRPORT_OF[d.origin.value]) { d.origin.value = AIRPORT_OF[d.origin.value]; d.origin.state = 'check'; } }
  }
  const inCut = (x: { i: number }) => x.i < cut; const dt = dates.filter(inCut)[0] ?? dates[0], wd = words.filter(inCut)[0] ?? words[0];
  if (dt) { d.day = F(dt.iso, dt.i, dt.j, dt.state); const wk = words.find((x) => WEEK.some((w) => w1(T[x.i], w)) && x.i < cut); if (wk && new Date(wk.iso).getUTCDay() !== new Date(dt.iso).getUTCDay()) { d.day.state = 'check'; d.questions.push('The weekday and the date do not fit together. Which one is right?'); } }
  else if (wd) d.day = F(wd.iso, wd.i, wd.j, wd.state); else if (tm && any(T[tm.i], 'τωρα tora twra now сеичас σε se in через')) d.day = F(isoDay(tm.plus ?? 0), tm.i, tm.j);
  // R4 to R6: a day that can be meant in two ways is asked, never decided
  const askDay = (why: string) => { if (d.day) d.day.state = 'check'; if (!d.questions.some((q) => q.startsWith('Which day'))) d.questions.push(`Which day? ${why}`); };
  if (d.day && d.time && tm && !tm.plus && d.day.value === isoDay(0) && tm.h * 60 + tm.m < now.h * 60 + now.m) askDay(`${d.time.value} has already passed today.`); // R4
  if (!dt && wd && now.h < 4) askDay('It is shortly after midnight.'); // R5: at 00:30 "tomorrow" can mean the day that has just begun
  if (d.day && tm && tm.h < 5 && (tm.part === 'eve' || tm.part === 'night')) askDay(`${d.time?.value ?? tm.h} at night lies between two days.`); // R5
  if (wd && !dt && WEEK.some((w) => w1(T[wd.i], w)) && any(T[wd.i - 1], 'next αλλη αλλο επομενη επομενο alli allo epomeni epomeno следующ**')) askDay('"Next" can mean this week or the week after.'); // R6

  const town = [d.origin, d.destination].find((x) => x && AIRPORT_OF[x.value]); if (d.flight && town && ![d.origin, d.destination].some((x) => x?.value === 'LCA' || x?.value === 'PFO')) { town.state = 'check'; d.questions.push('Which airport or town? There is a flight number, but only the name of the town.'); } // R7

  // --- people, suitcases, child seats
  const free = (i: number) => T[i] && !used.has(i); let total = 0, adults = 0, kids = 0, pi = -1, pj = -1, carSeats = false;
  const csAt = (i: number) => { for (const p of ['παιδικ* καθισμα*', 'pedik* kathism*', 'paidik* kathism*', 'child seat', 'child seats', 'baby seat', 'baby seats', 'booster seat', 'booster seats', 'booster', 'car seats', 'car seat', 'детск* кресл*', 'кресл* детск*', 'автокресл*', 'бустер*']) { const e = phrase(T, i, p.split(' ')); if (e > 0) return e; } return -1; };
  for (let i = 0; i < T.length; i++) { const e = csAt(i); if (e < 0) continue; let n: number | null = null, a = i, b = e; if (free(i - 1) && num(T[i - 1]) !== null) { n = num(T[i - 1]); a = i - 1; } else { let k = e; if (any(T[k], ': x х')) k++; if (free(k) && T[k]?.n && T[k].t.length === 1 && !any(T[k + 1], PERSON)) { n = num(T[k]); b = k + 1; } } d.childSeats = F(n ?? 1, a, b, n === null ? 'check' : 'read'); use(a, b); break; }
  const label = (i: number, list: string): number => (any(T[i], list) && T[i + 1]?.t === ':' && num(T[i + 2]) !== null ? i + 2 : -1);
  const pcut = cut < T.length && !T.some((t, i) => i < cut && num(t) !== null && any(T[i + 1], PERSON)) ? T.length : cut; let groups = 0; T.forEach((t, i) => { if (num(t) !== null && any(T[i + 1], PERSON)) groups++; });
  for (let i = 0; i < (groups > 1 ? cut : pcut); i++) {
    const lp = label(i, PERSON); if (lp > 0 && free(lp)) { if (any(T[i], ADULT)) adults += num(T[lp])!; else total += num(T[lp])!; if (pi < 0) pi = i; pj = lp + 1; use(i, lp + 1); if (any(T[lp + 1], ADULT)) use(lp + 1, lp + 2); continue; }
    const lk = label(i, CHILD); if (lk > 0 && free(lk)) { kids += num(T[lk])!; use(i, lk + 1); continue; }
    const lb = label(i, BAG); if (lb > 0 && free(lb) && !d.bags) { d.bags = F(num(T[lb])!, i, lb + 1); use(i, lb + 1); if (any(T[lb + 1], BAG)) use(lb + 1, lb + 2); continue; }
    if (any(T[i], 'family семья οικογενεια ikogeneia') && !total) { let k = i + 1; if (any(T[k], 'of , :')) k++; const a = num(T[k]); if (a !== null && a <= 8) { const b = T[k + 1]?.t === '+' ? num(T[k + 2]) : 0; total = a + (b ?? 0); pi = i; pj = b ? k + 3 : k + 1; use(i, pj); i = pj - 1; continue; } }
    const n = free(i) ? num(T[i]) : null; if (n === null || n > 20 || euroBefore(T, i)) continue; if (T[i + 1]?.t === 'at' && (T[i + 2]?.n || n > 8)) continue; /* "3 at" = three persons in Greeklish, "at 12:00" is English */ let k = i + 1; if (T[k]?.t === 'x' || T[k]?.t === 'х') k++; if (!any(T[k], PERSON + ' ' + CHILD + ' ' + BAG + ' ' + SEATWORD)) k = any(T[k + 1], PERSON) && !T[k]?.n && T[k] && /\p{L}/u.test(T[k].t) ? k + 1 : k; // "2 American tourists"
    if (any(T[k], BAG)) { if (!d.bags) d.bags = F(n, i, k + 1); use(i, k + 1); } else if (any(T[k], PERSON) || any(T[k], CHILD)) { if (any(T[k], CHILD)) kids += n; else if (any(T[k], ADULT)) adults += n; else total += n; if (pi < 0) pi = i; pj = k + 1; use(i, k + 1); }
    else if (any(T[k], SEATWORD) && !total) { if (any(T[k + 1], 'багаж*')) { d.bags = F(n, i, k + 2); use(i, k + 2); } else { total = n; pi = i; pj = k + 1; carSeats = true; use(i, k + 1); } }
  }
  { const b = has(T, '+ μωρο|+ moro|+ baby|and a baby|and baby|και μωρο|kai moro|+ младенец|и младенец'); if (b >= 0 && b < cut && total + adults > 0 && !kids) { kids = 1; } }
  const split = adults + kids, people = total && !adults ? total + kids : total && split === total ? total : Math.max(total, adults ? split : 0);
  if (people > 0) d.seats = F(people, pi, pj, people > 8 || (total && adults && split !== total) || (kids === 1 && total > 0 && !adults) ? 'check' : 'read');

  // --- money. A bare number counts only behind a word such as "price"
  const sums: { v: number; i: number; j: number; bare: boolean }[] = [];
  for (let i = 0; i < T.length; i++) {
    if (!T[i].n || used.has(i)) continue; let j = i + 1, v = +T[i].t; if ((T[j]?.t === '.' || T[j]?.t === ',') && T[j + 1]?.n && T[j + 1].t.length <= 2 && T[j].a === T[i].b && T[j + 1].a === T[j].b) { v = parseFloat(`${T[i].t}.${T[j + 1].t}`); j += 2; } else if (T[j]?.t === '.' && T[j + 1]?.n && T[j + 1].t.length === 3 && T[j].a === T[i].b && T[j + 1].a === T[j].b) { v = v * 1000 + +T[j + 1].t; j += 2; } // R8: 1.200 = one thousand two hundred
    const after = (any(T[j], MONEY) && !(T[j + 1]?.n && euroBefore(T, j + 1))) || (T[j]?.t === 'e' || T[j]?.t === 'ε' || T[j]?.t === 'е') && T[j].a === T[j - 1].b, before = euroBefore(T, i); let k = i - 1; if (T[k]?.t === ':') k--; const word = any(T[k], PRICE) || any(T[k], 'keep keeps μενουν menoun');
    if ((after || before || word) && v > 0 && v < 2000) sums.push({ v, i: before ? i - 1 : i, j: after ? j + 1 : j, bare: !after && !before }); i = j - 1; // R8: the part behind the point is no second sum
  }
  if (sums.length) { const s = sums[sums.length - 1]; d.amount = F(s.v, s.i, s.j, s.bare || sums.length > 1 ? 'check' : 'read'); }
  if (d.amount) {
    const b = has(T, 'σε μενα|για μενα|se mena|emena|gia mena|to me|for me|мне|προμηθεια|promithia|promitheia|commission|комисси*'), f = has(T, 'πληρωνει ο πελατ*|πελατ* πληρωνει|pelat* plironei|plironei o pelat*|customer pays|passenger pays|paid|πληρωμεν*|plirom*|клиент платит|оплачено|fare|κομιστρο|komistro');
    if (b >= 0 && f < 0) d.amountRole = F('between', b, b + 1); else if (f >= 0 && b < 0) d.amountRole = F('fare', f, f + 1);
  }

  // --- what is it
  const cover = has(T, 'επειγον|επειγοντωσ|epigon|epeigon|epigontos|urgent|срочно|δεν προλαβαιν*|den prolaven*|den prolavain*|δεν μπορω|den mporo|den boro|den mporw|cant make|can t make|car won t start|won t start|do my|kamni to|kanei to|can t do|cannot do|cannot make|не успева*|не могу|αρρωστ*|arrost*|sick|ill|заболел*|χαλασε|xalase|halase|broke down|сломал*');
  const look = has(T, 'ψαχνω|psaxno|psahno|psachno|psaxnw|looking for|ищу|θελω κατι|thelo kati|need a job|need something'), ask = has(T, 'ποιοσ|ποιοι|κανεισ|καποιοσ|poios|kanis|kaneis|kapios|kapoios|who|anyone|anybody|someone|кто|кто нибудь');
  const give = has(T, 'δινω|dino|dinw|δουλεια|doulia|douleia|need driver|need taxi|need a driver|need a taxi|θελω ταξι|thelo taxi|нужна машина|нужно такси|нужен|отдам|отдаю|заказ|job to give|transfer|трансфер|πελατ*|pelat*|customer|customers|client|clients|клиент*'), freeCar = has(T, 'ελευθεροσ|eleftheros|eleutheros|free|свободен|свободна');
  if (cover >= 0) d.kind = F('cover_request', cover, cover + 1); else if (look >= 0 && d.seats === undefined) d.kind = F('return_wanted', look, look + 1); else if (emptyAt >= 0) d.kind = F('empty_vehicle', emptyAt, emptyAt + 1);
  else if (freeCar >= 0 && ask < 0 && (!d.seats || carSeats) && !d.flight) d.kind = F('empty_vehicle', freeCar, freeCar + 1); else if (give >= 0) d.kind = F('passenger_job', give, give + 1); else if (d.seats || d.flight) d.kind = { ...(d.seats ?? d.flight)!, value: 'passenger_job' as Kind, state: 'check' };

  const back = has(T, 'returning empty|return empty|coming back empty|back empty|επιστροφη αδει*|επιστρεφω αδει*|γυριζω αδει*|γυρναω αδει*|epistrofi adi*|epistrofi ade*|girizo adi*|girnao adi*|обратно пуст*|возвращаюсь пуст*|возвращаюсь без');
  if (back >= 0 && d.origin && d.destination && hits.filter((h) => h.i < back).length >= 2 && !hits.some((h) => h.i > back)) { d.secondTrip = false; d.origin.state = d.destination.state = 'check'; d.questions.unshift('Which way is your car empty: the way you wrote, or the way back?'); }

  if (d.seats && d.seats.value > 8) d.questions.push('More than 8 passengers: one job for each car?');

  // --- is it a job at all
  const gone = has(T, CANCEL); // R1: near the start and without an offer or a search = a cancellation. Anywhere else ("free cancellation", "my job was cancelled, I am free") = a question
  if (gone >= 0 && gone < 6 && emptyAt < 0 && freeCar < 0 && look < 0 && cover < 0) d.notAJob = 'cancelled'; else if (gone >= 0) { d.questions.unshift('Is this job cancelled? The text says so in one place.'); for (const f of [d.origin, d.destination, d.day, d.time]) if (f) f.state = 'check'; }
  for (const [why, list] of NOJOB) if (!d.notAJob && has(T, list) >= 0 && !d.seats && !d.flight) d.notAJob = why; // "Dhekelia Road" in a booking is no traffic news
  const facts = [tm, d.day, d.seats, d.flight, d.kind, d.origin && d.destination ? d.amount : undefined].filter(Boolean).length; if (!d.notAJob && (!d.origin && !d.destination || facts === 0 || (T.some((t) => t.t === '?' || t.t === ';') && !(d.origin && d.destination) && !d.kind))) d.notAJob = 'no trip found';
  if (d.notAJob) return { isJob: false, notAJob: d.notAJob, secondTrip: false, questions: [] };
  d.isJob = true;
  if (!d.origin) d.questions.push('Where does it start?'); if (!d.destination) d.questions.push('Where does it go?'); if (!d.day) d.questions.push('Which day? Today?'); if (!d.time && !d.questions.some((q) => q.includes('morning or'))) d.questions.push('What time?');
  if (!d.kind) d.questions.push('Is your car empty, or do you have a customer?'); if (d.kind && d.kind.value === 'passenger_job' && !d.seats) d.questions.push('How many passengers?'); if (d.amount && (!d.amountRole || sums.length > 1)) d.questions.push(`${[...new Set(sums.map((x) => x.v))].join(' and ')} euros: does the passenger pay this, or is it between you and the colleague?`);
  if (d.secondTrip) d.questions.push('There is a second trip in this text. Make a second job from it?');
  return d;
}
export const placeName = (id: string, lang: 'en' | 'el' | 'ru') => PLACE[id]?.[lang] ?? id;
