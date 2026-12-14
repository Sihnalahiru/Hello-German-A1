import { GrammarTopic } from '../types';

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  // ==================== A1 GRAMMAR TOPICS ====================
  {
    id: 'gram-a1-articles',
    level: 'A1',
    titleDe: 'Artikel & Genus (der · die · das)',
    titleEn: 'Articles & Gender (der, die, das)',
    titleSi: 'නාමපද ලිංග භේදය සහ Article (der, die, das)',
    summaryEn:
      'Every German noun has one of three grammatical genders: masculine (der - Blue), feminine (die - Red), or neuter (das - Green). In plural, all nouns take "die". Always learn nouns together with their article!',
    summarySi:
      'ජර්මන් භාෂාවේ සෑම නාම පදයකටම ලිංග භේදයක් ඇත: පුරුෂ ලිංග (der - නිල්), ස්ත්‍රී ලිංග (die - රතු), සහ නපුංසක ලිංග (das - කොළ). බහුවචන (Plural) සියල්ලම "die" ගනී. වචනයක් පාඩම් කරන විට සැමවිටම Article එක සමඟ මතක තබා ගන්න!',
    keyPointsEn: [
      'Masculine (der): Male people, days, months, seasons, weather, -er/-or/-ig/-ling endings.',
      'Feminine (die): Female people, numbers as nouns, -ung/-heit/-keit/-schaft/-tion/-ei/-e (most) endings.',
      'Neuter (das): -chen/-lein (diminutives), -ment/-um/-ma, colors, infinitives used as nouns (das Essen).',
      'Indefinite articles (a/an): ein (der/das), eine (die). Negative: kein / keine.'
    ],
    keyPointsSi: [
      'der (පුරුෂ ලිංග): පිරිමි පුද්ගලයින්, දින, මාස, සෘතු, සහ -er/-ig/-ling වලින් අවසන් වන බොහෝ වචන.',
      'die (ස්ත්‍රී ලිංග): ගැහැණු පුද්ගලයින්, සහ -ung/-heit/-keit/-tion/-schaft වලින් අවසන් වන සියලු වචන.',
      'das (නපුංසක ලිංග): -chen/-lein අගට ඇති වචන (das Mädchen), වර්ණ, සහ ක්‍රියාපද නාමපද ලෙස යෙදීම (das Essen).',
      'අවිනිශ්චිත Article (a/an): ein (der/das සඳහා) සහ eine (die සඳහා). නැත යන්නට kein / keine යෙදේ.'
    ],
    tableHeaders: ['Genus (Gender)', 'Bestimmt (The)', 'Unbestimmt (A/An)', 'Negation (No/Not a)'],
    tableRows: [
      { col1: 'Maskulin (Blue)', col2: 'der Tisch / der Mann', col3: 'ein Tisch / ein Mann', col4: 'kein Tisch' },
      { col1: 'Feminin (Red)', col2: 'die Lampe / die Frau', col3: 'eine Lampe / eine Frau', col4: 'keine Lampe' },
      { col1: 'Neutrum (Green)', col2: 'das Buch / das Kind', col3: 'ein Buch / ein Kind', col4: 'kein Buch' },
      { col1: 'Plural (All)', col2: 'die Bücher / die Kinder', col3: '— (viele Bücher)', col4: 'keine Bücher' },
    ],
    examples: [
      { de: 'Der Kaffee ist heiß, und die Tasse ist weiß.', en: 'The coffee is hot, and the cup is white.', si: 'කෝපි උණුසුම් ය, කෝප්පය සුදු පැහැති ය.', article: 'der' },
      { de: 'Die Wohnung hat eine Küche und ein Bad.', en: 'The apartment has a kitchen and a bathroom.', si: 'නිවසේ මුළුතැන්ගෙයක් සහ නාන කාමරයක් ඇත.', article: 'die' },
      { de: 'Das Mädchen liest ein Buch.', en: 'The girl is reading a book.', si: 'දැරිය පොතක් කියවයි.', article: 'das' },
    ],
    drills: [
      {
        questionDe: 'Welcher Artikel passt? „___ Zeitung liegt auf dem Tisch.“',
        options: ['Der', 'Die', 'Das'],
        answer: 'Die',
        noteEn: 'Nouns ending in -ung are always feminine (die Zeitung).',
        noteSi: '"-ung" අගට යෙදෙන සෑම වචනයක්ම ස්ත්‍රී ලිංග (die) වේ.'
      },
      {
        questionDe: 'Ergänzen Sie die Negation: „Ich habe leider ___ Zeit.“ (die Zeit)',
        options: ['kein', 'keine', 'keinen'],
        answer: 'keine',
        noteEn: '"die Zeit" is feminine, so use "keine Zeit".',
        noteSi: '"die Zeit" ස්ත්‍රී ලිංග නිසා "keine Zeit" යෙදේ.'
      },
      {
        questionDe: 'Welcher Artikel passt zu „Mädchen“?',
        options: ['der', 'die', 'das'],
        answer: 'das',
        noteEn: 'All nouns ending in -chen are neuter (das Mädchen).',
        noteSi: '"-chen" අගට යෙදෙන වචන සැමවිටම නපුංසක ලිංග (das) වේ.'
      },
    ],
  },
  {
    id: 'gram-a1-verbs',
    level: 'A1',
    titleDe: 'Verbkonjugation im Präsens',
    titleEn: 'Present Tense Verb Conjugation',
    titleSi: 'වර්තමාන කාල ක්‍රියා පද වරනැගීම (Präsens)',
    summaryEn:
      'German regular verbs change their ending to match the subject (ich -e, du -st, er/sie/es -t, wir -en, ihr -t, sie/Sie -en). The conjugated verb ALWAYS stands in Position 2 of a statement!',
    summarySi:
      'ජර්මන් භාෂාවේ ක්‍රියා පදය කර්තෘ අනුව අග කොටස වෙනස් වේ (ich -e, du -st, er/sie/es -t, wir -en, ihr -t, sie/Sie -en). සාමාන්‍ය වාක්‍යයක ක්‍රියා පදය සැමවිටම දෙවන ස්ථානයේ (Position 2) සිටී!',
    keyPointsEn: [
      'Remove "-en" from the infinitive (e.g., wohnen -> stem "wohn-") and attach personal endings.',
      'Stem-changing verbs (a->ä, e->i/ie) ONLY change in du and er/sie/es (e.g., fahren -> du fährst; sprechen -> er spricht).',
      'Always learn "sein" (to be) and "haben" (to have) by heart.'
    ],
    keyPointsSi: [
      'මූල පදයේ "-en" ඉවත් කර (උදා: wohnen -> wohn-) පුද්ගලයාට අදාළ අග කොටස එක් කරන්න.',
      'ස්වර වෙනස් වන ක්‍රියාපද (fahren -> fährst, essen -> isst) වෙනස් වන්නේ du සහ er/sie/es සඳහා පමණි.',
      '"sein" (වෙනවා) සහ "haben" (තියෙනවා) අත්‍යවශ්‍ය අක්‍රමවත් ක්‍රියා පද දෙකකි.'
    ],
    tableHeaders: ['Pronomen', 'wohnen (regular)', 'sein (to be)', 'haben (to have)'],
    tableRows: [
      { col1: 'ich (I)', col2: 'ich wohne', col3: 'ich bin', col4: 'ich habe' },
      { col1: 'du (you inf.)', col2: 'du wohnst', col3: 'du bist', col4: 'du hast' },
      { col1: 'er / sie / es', col2: 'er wohnt', col3: 'er ist', col4: 'er hat' },
      { col1: 'wir / sie / Sie', col2: 'wir wohnen', col3: 'wir sind', col4: 'wir haben' },
      { col1: 'ihr (you pl.)', col2: 'ihr wohnt', col3: 'ihr seid', col4: 'ihr habt' },
    ],
    examples: [
      { de: 'Ich wohne in Colombo, aber meine Schwester arbeitet in Berlin.', en: 'I live in Colombo, but my sister works in Berlin.', si: 'මම කොළඹ පදිංචිව සිටිමි, නමුත් මගේ සහෝදරිය බර්ලින්හි වැඩ කරයි.' },
      { de: 'Sprichst du schon ein bisschen Deutsch?', en: 'Do you already speak a little German?', si: 'ඔබ දැනටමත් ජර්මන් ටිකක් කතා කරනවාද?' },
    ],
    drills: [
      {
        questionDe: 'Ergänzen Sie: „Am Wochenende ___ wir nach Kandy.“ (fahren)',
        options: ['fahren', 'fährt', 'fahre', 'fährst'],
        answer: 'fahren',
        noteEn: 'With "wir" (we), the verb always keeps the "-en" ending.',
        noteSi: '"wir" සමඟ ක්‍රියා පදය සැමවිටම "-en" සමඟ යෙදේ (fahren).'
      },
      {
        questionDe: 'Wie heißt die richtige Form? „Er ___ sehr gut Deutsch.“ (sprechen)',
        options: ['spricht', 'sprecht', 'spreche', 'sprichst'],
        answer: 'spricht',
        noteEn: 'Stem vowel changes e -> i in "er/sie/es": er spricht.',
        noteSi: '"sprechen" හි e අකුර er/sie/es සඳහා i බවට හැරේ (er spricht).'
      },
    ],
  },
  {
    id: 'gram-a1-cases',
    level: 'A1',
    titleDe: 'Nominativ, Akkusativ & Dativ',
    titleEn: 'Cases: Nominativ, Akkusativ & Dativ',
    titleSi: 'විභක්ති: Nominativ, Akkusativ සහ Dativ',
    summaryEn:
      'German uses cases to show the role of a noun in a sentence. Nominativ is the subject (Wer?), Akkusativ is the direct object (Wen/Was?), and Dativ is the indirect recipient (Wem?) or location.',
    summarySi:
      'වාක්‍යයක නාමපදයක කාර්යභාරය පෙන්වීමට විභක්ති භාවිතා වේ. Nominativ යනු කර්තෘ ය (කවුද?). Akkusativ යනු සෘජු කර්මයයි (කුමක්ද/කාවද?). Dativ යනු වක්‍ර කර්මය (කාටද?) හෝ ස්ථානයයි.',
    keyPointsEn: [
      'In Akkusativ, ONLY masculine changes: der -> den, ein -> einen, kein -> keinen!',
      'Feminine (die), Neuter (das), and Plural (die) stay identical in Nominativ and Akkusativ.',
      'In Dativ: der/das -> dem, die -> der, Plural -> den (+ -n on noun).',
      'Common Dativ verbs: helfen, danken, gefallen, gehören, gratulieren, schmecken.'
    ],
    keyPointsSi: [
      'Akkusativ හිදී වෙනස් වන්නේ පුරුෂ ලිංග (der) පමණි: der -> den, ein -> einen!',
      'die, das සහ බහුවචන (die) Akkusativ හිදී වෙනස් නොවේ.',
      'Dativ හිදී: der/das -> dem, die -> der, Plural -> den (+ නාමපදය අගට -n).',
      'Dativ ගන්නා ප්‍රධාන ක්‍රියාපද: helfen (උදව් කරනවා), danken (ස්තූති කරනවා), gefallen (කැමති/සිත් ගන්නවා), schmecken (රසවත් වෙනවා).'
    ],
    tableHeaders: ['Kasus', 'Maskulin (der)', 'Feminin (die)', 'Neutrum (das) / Plural'],
    tableRows: [
      { col1: 'Nominativ (Wer?)', col2: 'der / ein Mann', col3: 'die / eine Frau', col4: 'das Kind / die Kinder' },
      { col1: 'Akkusativ (Wen/Was?)', col2: 'den / einen Mann', col3: 'die / eine Frau', col4: 'das Kind / die Kinder' },
      { col1: 'Dativ (Wem?)', col2: 'dem / einem Mann', col3: 'der / einer Frau', col4: 'dem Kind / den Kindern' },
    ],
    examples: [
      { de: 'Ich kaufe einen Laptop (Akkusativ, der Laptop).', en: 'I am buying a laptop.', si: 'මම ලැප්ටොප් එකක් මිලදී ගනිමි.' },
      { de: 'Ich helfe der Kollegin und dem Kollegen (Dativ).', en: 'I help the female colleague and male colleague.', si: 'මම සහෝදර සේවිකාවට සහ සේවකයාට උදව් කරමි.' },
    ],
    drills: [
      {
        questionDe: 'Ergänzen Sie: „Ich suche ___ Bahnhof.“ (der Bahnhof)',
        options: ['der', 'den', 'dem'],
        answer: 'den',
        noteEn: '"suchen" takes Akkusativ; masculine "der" becomes "den".',
        noteSi: '"suchen" සෘජු කර්මය (Akkusativ) ගන්නා නිසා der -> den වේ.'
      },
      {
        questionDe: 'Ergänzen Sie: „Das Essen schmeckt ___ Kindern sehr gut.“ (Plural)',
        options: ['die', 'der', 'den', 'dem'],
        answer: 'den',
        noteEn: '"schmecken" takes Dativ; Plural Dativ is always "den".',
        noteSi: '"schmecken" Dativ ගන්නා බැවින් බහුවචනයට "den" යෙදේ.'
      },
    ],
  },
  {
    id: 'gram-a1-modals-separable',
    level: 'A1',
    titleDe: 'Modalverben & Trennbare Verben',
    titleEn: 'Modal Verbs & Separable Verbs',
    titleSi: 'සහාය ක්‍රියා (Modalverben) සහ වෙන්වන ක්‍රියා පද',
    summaryEn:
      'Both modal verbs and separable verbs create a "sentence bracket" (Satzklammer): the conjugated part goes in Position 2, and the infinitive or separated prefix goes to the very end of the sentence!',
    summarySi:
      'Modal ක්‍රියා පද සහ වෙන්වන ක්‍රියා පද වාක්‍යයේ වරහනක් (Satzklammer) සාදයි: වරනැගූ කොටස දෙවන ස්ථානයේ (Position 2) සිටින අතර මූල ක්‍රියාපදය හෝ වෙන්වන උපසර්ගය වාක්‍යයේ අවසානයට යයි!',
    keyPointsEn: [
      '6 Modal verbs: können (can), müssen (must), wollen (want), möchten (would like), dürfen (may/allowed), sollen (should).',
      'In singular (ich, er/sie/es), modal verbs have NO ending (ich kann, er muss, sie will).',
      'Separable prefixes (an-, auf-, aus-, ein-, mit-, vor-, fern-, zurück-) split to the end in Präsens: "Ich stehe um 6 Uhr auf."'
    ],
    keyPointsSi: [
      'ප්‍රධාන Modal ක්‍රියාපද 6: können (පුළුවන්), müssen (අවශ්‍යයි/සිදුවෙනවා), wollen (ඕනෑ), möchten (කැමතියි), dürfen (අවසර ඇත), sollen (කළ යුතුයි).',
      'ich සහ er/sie/es සඳහා අගට -e හෝ -t එකතු නොවේ (ich kann, er muss).',
      'වෙන්වන ක්‍රියා පදවල උපසර්ගය (einkaufen -> kaufe ... ein) වාක්‍යයේ අගටම යයි.'
    ],
    tableHeaders: ['Verb', 'ich / er, sie, es', 'du', 'wir / sie / Sie'],
    tableRows: [
      { col1: 'können (can)', col2: 'kann', col3: 'kannst', col4: 'können' },
      { col1: 'müssen (must)', col2: 'muss', col3: 'musst', col4: 'müssen' },
      { col1: 'wollen (want)', col2: 'will', col3: 'willst', col4: 'wollen' },
      { col1: 'dürfen (may)', col2: 'darf', col3: 'darfst', col4: 'dürfen' },
      { col1: 'sollen (should)', col2: 'soll', col3: 'sollst', col4: 'sollen' },
    ],
    examples: [
      { de: 'Hier darf man nicht laut telefonieren.', en: 'One is not allowed to make loud phone calls here.', si: 'මෙහි හයියෙන් දුරකථන ඇමතුම් ගැනීමට අවසර නැත.' },
      { de: 'Der Zug kommt um 14:20 Uhr an.', en: 'The train arrives at 14:20.', si: 'දුම්රිය 14:20 ට පැමිණේ.' },
    ],
    drills: [
      {
        questionDe: 'Ergänzen Sie: „Morgen ___ ich um 7 Uhr auf.“ (aufstehen)',
        options: ['stehe', 'aufstehe', 'stehst'],
        answer: 'stehe',
        noteEn: '"auf" is already at the end of the sentence, so put "stehe" in position 2.',
        noteSi: '"auf" වාක්‍යයේ අග ඇති බැවින් දෙවන ස්ථානයට "stehe" යෙදේ.'
      },
      {
        questionDe: '„Mein Bruder ___ sehr gut Gitarre spielen.“ (können)',
        options: ['kann', 'könnt', 'kanne', 'können'],
        answer: 'kann',
        noteEn: '3rd person singular of können is "kann" (no -t ending!).',
        noteSi: '"er/mein Bruder" සමඟ "kann" යෙදේ (-t නැත).'
      },
    ],
  },

  // ==================== A2 GRAMMAR TOPICS ====================
  {
    id: 'gram-a2-perfekt-praeteritum',
    level: 'A2',
    titleDe: 'Perfekt & Präteritum (Vergangenheit)',
    titleEn: 'Past Tenses: Perfekt & Präteritum',
    titleSi: 'අතීත කාලය: Perfekt සහ Präteritum',
    summaryEn:
      'In spoken German, we mainly use Perfekt (haben/sein + Partizip II at the end). For sein (war), haben (hatte), and modal verbs (konnte, musste, wollte), Germans prefer the simple past (Präteritum).',
    summarySi:
      'කතාබහේදී අතීත කාලය සඳහා බහුලව භාවිතා වන්නේ Perfekt (haben/sein + Partizip II) වේ. නමුත් sein (war), haben (hatte) සහ Modal ක්‍රියා පද (konnte, musste, wollte) සඳහා Präteritum භාවිතා කරයි.',
    keyPointsEn: [
      'Use "sein" in Perfekt for movement A->B (fahren, gehen, fliegen), change of state (aufwachen), plus sein & bleiben.',
      'Use "haben" for all other verbs (kaufen, essen, arbeiten, schlafen).',
      'Verbs ending in "-ieren" (studieren -> studiert) and inseparable prefixes (be-, ver-, er-, ent-) take NO "ge-".'
    ],
    keyPointsSi: [
      'චලනයක් (gehen, fahren, fliegen) හෝ තත්ත්ව වෙනසක් (aufstehen) ඇති විට "sein" (bin/bist/ist) සහාය ක්‍රියාව ලෙස ගනී.',
      'අනෙකුත් සියලු ක්‍රියාපද සඳහා "haben" යෙදේ (Ich habe gekauft).',
      '"-ieren" වලින් අවසන් වන (studiert) හෝ be-/ver-/er- ඇති ක්‍රියාපදවල මුලට "ge-" නොයෙදේ.'
    ],
    tableHeaders: ['Verb', 'Präteritum (3rd Sg.)', 'Perfekt Hilfsverb', 'Partizip II'],
    tableRows: [
      { col1: 'sein (to be)', col2: 'war (ich war)', col3: 'sein', col4: 'gewesen' },
      { col1: 'haben (to have)', col2: 'hatte (ich hatte)', col3: 'haben', col4: 'gehabt' },
      { col1: 'gehen (to go)', col2: 'ging', col3: 'sein (bin/ist)', col4: 'gegangen' },
      { col1: 'kaufen (to buy)', col2: 'kaufte', col3: 'haben', col4: 'gekauft' },
      { col1: 'fernsehen (watch TV)', col2: 'sah fern', col3: 'haben', col4: 'ferngesehen' },
    ],
    examples: [
      { de: 'Gestern bin ich nach Berlin gefahren und habe Freunde besucht.', en: 'Yesterday I traveled to Berlin and visited friends.', si: 'ඊයේ මම බර්ලින් වෙත ගොස් මිතුරන් බැලුවෙමි.' },
      { de: 'Als Kind hatte ich einen Hund und war sehr glücklich.', en: 'As a child I had a dog and was very happy.', si: 'ළමා කාලයේදී මට බල්ලෙක් සිටි අතර මම ඉතා සතුටින් සිටියෙමි.' },
    ],
    drills: [
      {
        questionDe: 'Ergänzen Sie Perfekt: „Wir ___ um 8 Uhr nach München geflogen.“',
        options: ['sind', 'haben', 'waren'],
        answer: 'sind',
        noteEn: '"fliegen" expresses movement from A to B, so it uses "sein" -> Wir sind geflogen.',
        noteSi: '"fliegen" (පියාසර කිරීම) ගමනක් නිසා "sind" යෙදේ.'
      },
      {
        questionDe: 'Wie heißt das Partizip II von „einkaufen“?',
        options: ['eingekauft', 'gekauft ein', 'einkauft'],
        answer: 'eingekauft',
        noteEn: 'For separable verbs, "-ge-" goes between the prefix and stem: ein + ge + kauft.',
        noteSi: 'වෙන්වන ක්‍රියාපදවල "ge-" යෙදෙන්නේ මැදටයි (ein-ge-kauft).'
      },
    ],
  },
  {
    id: 'gram-a2-wechselpraepositionen',
    level: 'A2',
    titleDe: 'Wechselpräpositionen (Wohin? vs. Wo?)',
    titleEn: 'Two-Way Prepositions (Akkusativ vs. Dativ)',
    titleSi: 'ද්විත්ව නිපාත: Wohin? (Akkusativ) හා Wo? (Dativ)',
    summaryEn:
      'Nine prepositions (in, an, auf, unter, über, vor, hinter, neben, zwischen) take Akkusativ when there is movement toward a place (Wohin?) and Dativ when describing a static location (Wo?).',
    summarySi:
      'ස්ථානය පෙන්වන නිපාත 9ක් (in, an, auf, unter, über, vor, hinter, neben, zwischen) චලනයක් පෙන්වන විට (Wohin? - කොහේටද?) Akkusativ ද, නිශ්චල ස්ථානයක් පෙන්වන විට (Wo? - කොහේද?) Dativ ද ගනී.',
    keyPointsEn: [
      'Wohin? (Movement / Action verbs: stellen, legen, setzen, hängen) -> AKKUSATIV (in den Park, auf den Tisch).',
      'Wo? (Static Position verbs: stehen, liegen, sitzen, hängen) -> DATIV (im Park, auf dem Tisch).',
      'Contractions: in + dem = im, an + dem = am, in + das = ins, an + das = ans.'
    ],
    keyPointsSi: [
      'Wohin? (තබනවා/දමනවා: stellen, legen, setzen) -> AKKUSATIV (auf den Tisch).',
      'Wo? (තිබෙනවා/ඉන්නවා: stehen, liegen, sitzen) -> DATIV (auf dem Tisch).',
      'කෙටි යෙදුම්: in + dem = im, an + dem = am, in + das = ins.'
    ],
    tableHeaders: ['Preposition', 'Wohin? (Akkusativ)', 'Wo? (Dativ)', 'Sinhala Meaning'],
    tableRows: [
      { col1: 'auf (on top)', col2: 'Ich lege das Buch auf den Tisch.', col3: 'Das Buch liegt auf dem Tisch.', col4: 'මත / උඩ' },
      { col1: 'in (inside)', col2: 'Sie geht ins (=in das) Kino.', col3: 'Sie ist im (=in dem) Kino.', col4: 'ඇතුළේ / තුළ' },
      { col1: 'an (on/at edge)', col2: 'Er hängt das Bild an die Wand.', col3: 'Das Bild hängt an der Wand.', col4: 'බිත්තියේ / අද්දර' },
      { col1: 'vor / hinter', col2: 'Ich stelle den Stuhl vor das Bett.', col3: 'Der Stuhl steht vor dem Bett.', col4: 'ඉදිරිපිට / පිටුපස' },
    ],
    examples: [
      { de: 'Wohin gehst du? Ich gehe in den Supermarkt (Akkusativ).', en: 'Where are you going? I am going into the supermarket.', si: 'ඔබ කොහේද යන්නේ? මම සුපිරි වෙළඳසැලට යමි.' },
      { de: 'Wo bist du? Ich bin im (= in dem) Supermarkt (Dativ).', en: 'Where are you? I am in the supermarket.', si: 'ඔබ කොහේද ඉන්නේ? මම සුපිරි වෙළඳසැලේ ඉන්නවා.' },
    ],
    drills: [
      {
        questionDe: 'Wo hängt die Uhr? „Die Uhr hängt an ___ Wand.“ (die Wand)',
        options: ['der', 'die', 'dem'],
        answer: 'der',
        noteEn: '"hängen" (static location, Wo?) takes Dativ: die Wand -> der Wand.',
        noteSi: 'ඔරලෝසුව එල්ලී තිබෙන තැන (Wo?) Dativ ගන්නා බැවින් die -> der වේ.'
      },
      {
        questionDe: 'Wohin stellst du die Tasse? „Ich stelle die Tasse auf ___ Tisch.“ (der Tisch)',
        options: ['den', 'dem', 'der'],
        answer: 'den',
        noteEn: '"stellen" shows movement (Wohin?), so use Akkusativ: der Tisch -> den Tisch.',
        noteSi: 'තබන දිශාව (Wohin?) Akkusativ ගන්නා බැවින් der -> den වේ.'
      },
    ],
  },
  {
    id: 'gram-a2-conjunctions',
    level: 'A2',
    titleDe: 'Nebensätze: weil, dass, wenn, obwohl & deshalb',
    titleEn: 'Conjunctions & Word Order (weil, dass, wenn, obwohl)',
    titleSi: 'සංයෝජක පද: weil, dass, wenn, obwohl සහ deshalb',
    summaryEn:
      'Subordinating conjunctions (weil, dass, wenn, obwohl, ob) send the conjugated verb to the VERY END of the clause. Contrast with ADUSO (aber, denn, und, sondern, oder = Position 0) and "deshalb/trotzdem" (Verb directly after!).',
    summarySi:
      'weil (නිසා), dass (බව), wenn (නම්/විට), obwohl (වුවත්), ob (ද යන්න) යෙදෙන අනු වාක්‍යවල ක්‍රියා පදය වාක්‍යයේ අවසානයට යයි! නමුත් "deshalb" (ඒ නිසා) වලින් පසුව කෙලින්ම ක්‍රියා පදය යෙදේ.',
    keyPointsEn: [
      'Nebensatz (weil / dass / wenn / obwohl / ob): Verb at the END! ("... weil ich müde bin.")',
      'ADUSO (und, oder, aber, denn, sondern): Position 0 -> normal Subject + Verb order ("... denn ich bin müde.").',
      'Adverb connector (deshalb, trotzdem, dann): Position 1 -> Verb immediately in Position 2 ("Deshalb schlafe ich jetzt.").'
    ],
    keyPointsSi: [
      'weil / dass / wenn / obwohl: ක්‍රියා පදය අගට! ("... weil ich viel Arbeit habe.")',
      'denn / aber / und / oder: සාමාන්‍ය වාක්‍ය රටාව ("... denn ich habe viel Arbeit.")',
      'deshalb / trotzdem (ඒ නිසා / එසේ වුවත්): පළමු පදයට පසු වහාම ක්‍රියා පදය! ("Deshalb arbeite ich heute länger.")'
    ],
    tableHeaders: ['Connector', 'Meaning (EN / SI)', 'Verb Position', 'Example'],
    tableRows: [
      { col1: 'weil', col2: 'because / නිසා', col3: 'END of clause', col4: 'Ich lerne Deutsch, weil ich in Berlin arbeiten möchte.' },
      { col1: 'dass', col2: 'that / බව', col3: 'END of clause', col4: 'Ich hoffe, dass du bald kommst.' },
      { col1: 'wenn', col2: 'when / if / නම්', col3: 'END of clause', col4: 'Wenn es regnet, bleibe ich zu Hause.' },
      { col1: 'obwohl', col2: 'although / වුවත්', col3: 'END of clause', col4: 'Er geht spazieren, obwohl es kalt ist.' },
      { col1: 'deshalb', col2: 'therefore / ඒ නිසා', col3: 'Position 2 (Inversion)', col4: 'Es regnet, deshalb bleibe ich drinnen.' },
    ],
    examples: [
      { de: 'Obwohl der Test schwer war, habe ich ihn bestanden.', en: 'Although the test was hard, I passed it.', si: 'පරීක්ෂණය අමාරු වුවත් මම එය සමත් වුණා.' },
      { de: 'Ich habe Kopfschmerzen, deshalb gehe ich früher nach Hause.', en: 'I have a headache, therefore I am going home early.', si: 'මට හිසරදය තිබේ, ඒ නිසා මම කලින් ගෙදර යමි.' },
    ],
    drills: [
      {
        questionDe: 'Welcher Satz ist richtig?',
        options: [
          'Ich komme später, weil der Bus Verspätung hat.',
          'Ich komme später, weil der Bus hat Verspätung.',
          'Ich komme später, weil hat der Bus Verspätung.'
        ],
        answer: 'Ich komme später, weil der Bus Verspätung hat.',
        noteEn: '"weil" pushes the conjugated verb "hat" to the end.',
        noteSi: '"weil" නිසා ක්‍රියා පදය (hat) අවසානයට යයි.'
      },
      {
        questionDe: 'Ergänzen Sie: „Ich bin krank, ___ bleibe ich heute im Bett.“',
        options: ['deshalb', 'weil', 'obwohl', 'dass'],
        answer: 'deshalb',
        noteEn: 'Notice the verb "bleibe" directly after the connector -> requires "deshalb".',
        noteSi: 'ක්‍රියා පදය (bleibe) කෙලින්ම පසුව යෙදී ඇති නිසා "deshalb" නිවැරදිය.'
      },
    ],
  },
  {
    id: 'gram-a2-reflexive-adjectives',
    level: 'A2',
    titleDe: 'Reflexive Verben & Adjektivdeklination',
    titleEn: 'Reflexive Verbs & Adjective Endings (A2)',
    titleSi: 'ප්‍රතිවර්ත ක්‍රියා පද සහ නාම විශේෂණ අග කොටස්',
    summaryEn:
      'Reflexive verbs use mich/dich/sich/uns/euch (e.g., sich freuen, sich ärgern, sich bewerben). At A2, adjectives before nouns also take endings (-e, -en, -er, -es) depending on the article, gender, and case!',
    summarySi:
      'ප්‍රතිවර්ත ක්‍රියා පද සමඟ mich/dich/sich/uns/euch යෙදේ (උදා: sich freuen - සතුටු වෙනවා). නාමපදයකට පෙර යෙදෙන විශේෂණ පද (Adjektiv) Article එක සහ විභක්තිය අනුව -e, -en, -er, -es ලෙස අග වෙනස් වේ.',
    keyPointsEn: [
      'Reflexive pronouns: ich -> mich, du -> dich, er/sie/es -> sich, wir -> uns, ihr -> euch, sie/Sie -> sich.',
      'Important A2 reflexive verbs: sich freuen auf/über, sich erinnern an, sich interessieren für, sich beeilen.',
      'Adjective endings after der/die/das (Nominativ): der neue Mantel, die neue Jacke, das neue Kleid, die neuen Schuhe.'
    ],
    keyPointsSi: [
      'ප්‍රතිවර්ත සර්වනාම: ich -> mich, du -> dich, er/sie/es/Sie -> sich, wir -> uns, ihr -> euch.',
      'බහුල A2 ප්‍රතිවර්ත ක්‍රියාපද: sich freuen auf (බලාපොරොත්තුවෙන් සතුටු වෙනවා), sich erinnern an (මතක් කරනවා), sich interessieren für.',
      'der/die/das පසු Nominativ හිදී ඒකවචන විශේෂණයට "-e" ද, බහුවචන හා Akkusativ පුරුෂ ලිංග (den) සඳහා "-en" ද යෙදේ.'
    ],
    tableHeaders: ['Article Type', 'Maskulin (Mantel)', 'Feminin (Jacke)', 'Neutrum (Hemd) / Plural'],
    tableRows: [
      { col1: 'Bestimmt (Nom.)', col2: 'der rote Mantel', col3: 'die rote Jacke', col4: 'das rote Hemd / die roten Schuhe' },
      { col1: 'Bestimmt (Akk.)', col2: 'den roten Mantel', col3: 'die rote Jacke', col4: 'das rote Hemd / die roten Schuhe' },
      { col1: 'Unbestimmt (Nom.)', col2: 'ein roter Mantel', col3: 'eine rote Jacke', col4: 'ein rotes Hemd / rote Schuhe' },
      { col1: 'Unbestimmt (Akk.)', col2: 'einen roten Mantel', col3: 'eine rote Jacke', col4: 'ein rotes Hemd / rote Schuhe' },
    ],
    examples: [
      { de: 'Ich interessiere mich sehr für deutsche Geschichte.', en: 'I am very interested in German history.', si: 'මම ජර්මානු ඉතිහාසය ගැන ඉතා උනන්දු වෙමි.' },
      { de: 'Ich kaufe einen blauen Pullover und ein weißes Hemd.', en: 'I am buying a blue sweater and a white shirt.', si: 'මම නිල් පාට ස්වෙටරයක් සහ සුදු පාට කමිසයක් මිලදී ගනිමි.' },
    ],
    drills: [
      {
        questionDe: 'Ergänzen Sie: „Wir freuen ___ schon auf die Ferien!“',
        options: ['uns', 'sich', 'euch', 'mich'],
        answer: 'uns',
        noteEn: 'The reflexive pronoun for "wir" is "uns".',
        noteSi: '"wir" සඳහා ප්‍රතිවර්ත සර්වනාමය "uns" වේ.'
      },
      {
        questionDe: 'Ergänzen Sie die Adjektivendung: „Das ist ein ___ Film!“ (gut)',
        options: ['guter', 'gute', 'gutes', 'guten'],
        answer: 'guter',
        noteEn: '"der Film" is masculine Nominativ after "ein", so the adjective shows the -er marker: ein guter Film.',
        noteSi: '"ein" සමඟ පුරුෂ ලිංග Nominativ (der Film) ඇති විට විශේෂණයට "-er" යෙදේ (ein guter Film).'
      },
    ],
  },
  {
    id: 'gram-a1-questions',
    level: 'A1',
    titleDe: 'W-Fragen & Ja/Nein-Fragen',
    titleEn: 'Question Words & Yes/No Questions',
    titleSi: 'ප්‍රශ්න වචන (W-Fragen) සහ ඔව්/නැහැ ප්‍රශ්න',
    summaryEn:
      'In German W-questions (Wer, Was, Wo, Wohin, Woher, Wann, Wie, Warum), the question word comes FIRST and the conjugated verb ALWAYS comes SECOND. In Yes/No questions, the conjugated verb comes FIRST!',
    summarySi:
      'W-ප්‍රශ්නවලදී (Wer, Was, Wo, Wann, Wie, Warum) ප්‍රශ්න වචනය පළමුවෙන්ද ක්‍රියා පදය දෙවන ස්ථානයේද යෙදේ. ඔව්/නැහැ ප්‍රශ්නවලදී ක්‍රියා පදය මුලටම පැමිණේ!',
    keyPointsEn: [
      'Wo? = Where (static location); Wohin? = Where to (direction); Woher? = Where from (origin).',
      'Wie viel? = How much (uncountable); Wie viele? = How many (plural countable); Wie spät? = What time?',
      'Ja/Nein-Fragen start directly with the verb: "Sprechen Sie Deutsch?"'
    ],
    keyPointsSi: [
      'Wo? = කොහේද? (ස්ථානය); Wohin? = කොහේටද? (ගමන); Woher? = කොහෙන්ද? (පැමිණීම).',
      'Wie viel? = කොපමණද?; Wie lange? = කොච්චර වෙලාද?; Warum? = ඇයි?',
      'ඔව්/නැහැ ප්‍රශ්නවලදී ක්‍රියාපදය මුලින් යෙදේ: "Kommst du heute?"'
    ],
    tableHeaders: ['W-Wort', 'Meaning (EN / SI)', 'Example Question', 'Sample Answer'],
    tableRows: [
      { col1: 'Wer? / Was?', col2: 'Who? / What? (කවුද / කුමක්ද)', col3: 'Wer wohnt hier?', col4: 'Frau Weber.' },
      { col1: 'Wo? / Wohin?', col2: 'Where? / Where to? (කොහේද)', col3: 'Wohin fährst du?', col4: 'Nach Berlin.' },
      { col1: 'Woher?', col2: 'Where from? (කොහෙන්ද)', col3: 'Woher kommen Sie?', col4: 'Aus Sri Lanka.' },
      { col1: 'Wann? / Wie oft?', col2: 'When? / How often? (කවදාද)', col3: 'Wann beginnt der Kurs?', col4: 'Um 9:00 Uhr.' },
    ],
    examples: [
      { de: 'Woher kommst du und wo wohnst du jetzt?', en: 'Where do you come from and where do you live now?', si: 'ඔබ කොහෙන්ද එන්නේ සහ දැන් පදිංචි කොහේද?' },
      { de: 'Haben Sie am Montagvormittag Zeit?', en: 'Do you have time on Monday morning?', si: 'සඳුදා උදේ ඔබට වේලාවක් තිබේද?' },
    ],
    drills: [
      {
        questionDe: 'Ergänzen Sie: „___ fahren wir im Sommer?“ — „Nach Hamburg.“',
        options: ['Wohin', 'Wo', 'Woher'],
        answer: 'Wohin',
        noteEn: '"fahren nach" expresses direction/destination, so use "Wohin?".',
        noteSi: 'ගමනාන්තයක් ගැන අසන නිසා "Wohin?" (කොහේටද?) යෙදේ.'
      },
      {
        questionDe: 'Welche Ja/Nein-Frage ist richtig?',
        options: ['Trinkst du gern Tee?', 'Du trinkst gern Tee?', 'Gern trinkst du Tee?'],
        answer: 'Trinkst du gern Tee?',
        noteEn: 'Yes/No questions always place the verb in Position 1.',
        noteSi: 'ඔව්/නැහැ ප්‍රශ්නයක ක්‍රියා පදය (Trinkst) පළමු ස්ථානයේ සිටී.'
      },
    ],
  },
  {
    id: 'gram-a1-imperativ',
    level: 'A1',
    titleDe: 'Imperativ & Höfliche Bitten',
    titleEn: 'Imperative Commands & Polite Requests',
    titleSi: 'විධාන සහ ආචාරශීලී ඉල්ලීම් (Imperativ)',
    summaryEn:
      'Use the Imperative for instructions, signs, and Sprechen Teil 3! Formal (Sie) keeps "Sie" after the verb ("Kommen Sie bitte!"). Informal singular (du) drops the "-st" and "du" ("Komm bitte!").',
    summarySi:
      'උපදෙස් දීමට හා Sprechen විභාග කොටසේ ඉල්ලීම් කිරීමට Imperativ භාවිතා වේ. ආචාරශීලී (Sie) ආකාරයේදී ක්‍රියාපදය මුලට ගෙන "Sie" පසුව යොදයි ("Sprechen Sie bitte!").',
    keyPointsEn: [
      'Formal (Sie): Verb + Sie + bitte ("Lesen Sie den Text bitte!")',
      'Plural (ihr): Remove "ihr", keep -t ("Lest das Buch!")',
      'Singular (du): Verb stem without -st or du ("Mach das Fenster auf!", "Nimm einen Stift!")',
      'Exception "sein": Seien Sie, sei, seid!'
    ],
    keyPointsSi: [
      'Sie (ආචාරශීලී): ක්‍රියා පදය + Sie + bitte ("Füllen Sie bitte das Formular aus!")',
      'ihr (බහුවචන): -t අග කොටස සමඟ ("Kommt schnell!")',
      'du (ඒකවචන මිතුරු): du සහ -st ඉවත් කරන්න ("Gib mir bitte das Salz!")',
      'වැඩි ආචාරශීලී බව සඳහා: "Könnten Sie bitte...?" යොදන්න.'
    ],
    tableHeaders: ['Infinitiv', 'Sie (Formal)', 'du (Informal)', 'ihr (Plural)'],
    tableRows: [
      { col1: 'kommen', col2: 'Kommen Sie bitte!', col3: 'Komm bitte!', col4: 'Kommt bitte!' },
      { col1: 'nehmen', col2: 'Nehmen Sie Platz!', col3: 'Nimm das Buch!', col4: 'Nehmt das Buch!' },
      { col1: 'sprechen', col2: 'Sprechen Sie langsam!', col3: 'Sprich langsamer!', col4: 'Sprecht lauter!' },
      { col1: 'sein', col2: 'Seien Sie pünktlich!', col3: 'Sei ruhig!', col4: 'Seid ruhig!' },
    ],
    examples: [
      { de: 'Geben Sie mir bitte noch eine Tasse Kaffee!', en: 'Please give me another cup of coffee!', si: 'කරුණාකර මට තව කෝපි කෝප්පයක් දෙන්න!' },
      { de: 'Mach bitte die Tür zu, es ist kalt.', en: 'Please close the door, it is cold.', si: 'කරුණාකර දොර වහන්න, සීතලයි.' },
    ],
    drills: [
      {
        questionDe: 'Formeller Imperativ an Frau Weber: „___ Sie bitte langsam!“ (sprechen)',
        options: ['Sprechen', 'Sprich', 'Sprecht'],
        answer: 'Sprechen',
        noteEn: 'Formal imperative always uses the infinitive form + Sie.',
        noteSi: '"Sie" සමඟ Imperativ හිදී මූල ක්‍රියාපදය (Sprechen Sie) යෙදේ.'
      },
      {
        questionDe: 'Informeller Imperativ an deinen Freund: „___ mir bitte dein Handy!“ (geben)',
        options: ['Gib', 'Gebst', 'Geben'],
        answer: 'Gib',
        noteEn: 'Stem-vowel change e->i applies in du-imperative: gib!',
        noteSi: '"geben" හි du-විධානය "Gib" වේ.'
      },
    ],
  },
  {
    id: 'gram-a1-time-prepositions',
    level: 'A1',
    titleDe: 'Temporale Präpositionen (am · um · im · seit · vor)',
    titleEn: 'Time Prepositions (am, um, im, seit, vor)',
    titleSi: 'කාලය හඟවන නිපාත (am, um, im, seit, vor)',
    summaryEn:
      'Using the right time preposition is tested in every Goethe A1 and A2 exam: "um" for clock times, "am" for days & parts of day, "im" for months & seasons, and "seit + Dativ" for ongoing actions starting in the past!',
    summarySi:
      'Goethe විභාගයේ අනිවාර්යයෙන්ම එන කාල නිපාත: වේලාවට "um", දින හා දවසේ කොටස්වලට "am", මාස හා සෘතුවලට "im", සහ අතීතයේ පටන් තවමත් සිදුවන දේට "seit" යෙදේ.',
    keyPointsEn: [
      'um + Uhrzeit: um 8:30 Uhr, um Mitternacht.',
      'am + Tag/Tageszeit/Datum: am Montag, am Morgen, am 15. Mai (EXCEPTION: in der Nacht!).',
      'im + Monat/Jahreszeit: im Januar, im Sommer.',
      'seit + Dativ (Present tense!): "Ich wohne seit zwei Jahren in Köln." (still living there!).'
    ],
    keyPointsSi: [
      'um: ඔරලෝසු වේලාව (um 9 Uhr).',
      'am: සතියේ දින, දවසේ කොටස් සහ දින (am Samstag, am Abend — වෙනස: in der Nacht).',
      'im: මාස සහ සෘතු (im Juli, im Winter).',
      'seit (+ Dativ): පටන් තවමත් (Ich lerne seit drei Monaten Deutsch).'
    ],
    tableHeaders: ['Präposition', 'Used With', 'Examples', 'English / සිංහල'],
    tableRows: [
      { col1: 'um', col2: 'Clock time', col3: 'um 14:15 Uhr, um halb acht', col4: 'at 2:15 PM / 14:15 ට' },
      { col1: 'am', col2: 'Days, dates, daytime', col3: 'am Freitag, am 3. Oktober', col4: 'on Friday / සිකුරාදාට' },
      { col1: 'im', col2: 'Months & Seasons', col3: 'im August, im Frühling', col4: 'in August / අගෝස්තු මාසයේ' },
      { col1: 'seit (+ Dativ)', col2: 'Still happening now', col3: 'seit einer Woche / seit 2024', col4: 'for / since / සිට' },
    ],
    examples: [
      { de: 'Am Dienstag um 10 Uhr habe ich einen Arzttermin.', en: 'On Tuesday at 10 AM I have a doctor’s appointment.', si: 'අඟහරුවාදා උදේ 10ට මට වෛද්‍ය හමුවීමක් ඇත.' },
      { de: 'Ich lerne seit sechs Monaten intensiv Deutsch.', en: 'I have been learning German intensively for six months.', si: 'මම මාස හයක සිට උනන්දුවෙන් ජර්මන් ඉගෙන ගනිමි.' },
    ],
    drills: [
      {
        questionDe: 'Ergänzen Sie: „Der Flug geht ___ 18:45 Uhr.“',
        options: ['um', 'am', 'im'],
        answer: 'um',
        noteEn: 'Always use "um" before clock times.',
        noteSi: 'වේලාවකට පෙර සැමවිටම "um" යෙදේ.'
      },
      {
        questionDe: 'Ergänzen Sie: „___ November ist es in Berlin oft neblig.“',
        options: ['Im', 'Am', 'Um'],
        answer: 'Im',
        noteEn: 'Months and seasons always take "im".',
        noteSi: 'මාස සහ සෘතු සඳහා "im" යෙදේ.'
      },
    ],
  },
  {
    id: 'gram-a2-comparative-superlative',
    level: 'A2',
    titleDe: 'Komparativ & Superlativ (als vs. wie)',
    titleEn: 'Comparatives & Superlatives (als vs. wie)',
    titleSi: 'සංසන්දනය කිරීම: Komparativ සහ Superlativ',
    summaryEn:
      'Compare things easily in A2: add "-er" + "als" for differences ("schneller als"), use "genauso ... wie" for equality ("so groß wie"), and use "am ...-sten" or "der/die/das ...-ste" for superlatives!',
    summarySi:
      'දෙකක් සංසන්දනය කිරීමේදී: වෙනසක් පෙන්වීමට "-er + als" (වඩා), සමාන බව පෙන්වීමට "genauso ... wie" (වගේම), සහ උපරිම අවස්ථාවට "am ...-sten" (හොඳම/වැඩිම) යෙදේ.',
    keyPointsEn: [
      'Equal: genauso + Adjektiv + wie ("Mein Bruder ist genauso groß wie ich.")',
      'Different: Komparativ (-er) + als ("Der Zug ist schneller als der Bus.")',
      'Short adjectives with a/o/u often take an Umlaut: alt -> älter, groß -> größer, warm -> wärmer, jung -> jünger.',
      'Irregular champions: gut -> besser -> am besten; viel -> mehr -> am meisten; gern -> lieber -> am liebsten.'
    ],
    keyPointsSi: [
      'සමාන: genauso ... wie (වගේම).',
      'වෙනස්: "-er + als" (වඩා ... ය).',
      'වැදගත් අක්‍රමවත් වචන: gut -> besser -> am besten (හොඳ -> වඩා හොඳ -> හොඳම), viel -> mehr -> am meisten, gern -> lieber -> am liebsten.'
    ],
    tableHeaders: ['Positiv', 'Komparativ (+ als)', 'Superlativ (am ...)', 'Meaning'],
    tableRows: [
      { col1: 'schnell', col2: 'schneller als', col3: 'am schnellsten', col4: 'fast / වේගවත්' },
      { col1: 'groß', col2: 'größer als', col3: 'am größten', col4: 'big / විශාල' },
      { col1: 'gut', col2: 'besser als', col3: 'am besten', col4: 'good / හොඳ' },
      { col1: 'viel', col2: 'mehr als', col3: 'am meisten', col4: 'much / ගොඩක්' },
    ],
    examples: [
      { de: 'Ein Tablet ist leichter als ein Laptop, aber das Handy ist am kleinsten.', en: 'A tablet is lighter than a laptop, but the phone is smallest.', si: 'ටැබ්ලට් එක ලැප්ටොප් එකට වඩා සැහැල්ලු ය, නමුත් දුරකථනය කුඩාම වේ.' },
      { de: 'Heute ist es genauso heiß wie gestern.', en: 'Today it is just as hot as yesterday.', si: 'අද ඊයේ වගේම රස්නයයි.' },
    ],
    drills: [
      {
        questionDe: 'Ergänzen Sie: „Deutsch macht Spaß, aber Sprechen finde ich besser ___ Grammatik.“',
        options: ['als', 'wie', 'am'],
        answer: 'als',
        noteEn: 'After a comparative ("besser"), always use "als" (than)!',
        noteSi: '"besser" වැනි සංසන්දනාත්මක පදයකට පසුව "als" (වඩා) යෙදේ.'
      },
      {
        questionDe: 'Wie heißt der Superlativ von „gut“? „Dieses Café schmeckt ___!“',
        options: ['am besten', 'am gutsten', 'besser'],
        answer: 'am besten',
        noteEn: 'gut -> besser -> am besten.',
        noteSi: '"gut" හි උපරිම ස්වරූපය "am besten" වේ.'
      },
    ],
  },
];

