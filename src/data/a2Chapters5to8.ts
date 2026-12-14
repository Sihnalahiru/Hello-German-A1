import { CurriculumChapter } from '../types';

export const A2_CHAPTERS_5_TO_8: CurriculumChapter[] = [
  // ==================== A2 CHAPTER 5: WEATHER, NATURE & ENVIRONMENT ====================
  {
    id: 'a2-ch5',
    level: 'A2',
    order: 5,
    titleDe: 'Wetter, Natur & Umwelt',
    titleEn: 'Weather, Nature & Environment',
    titleSi: 'කාලගුණය, සොබාදහම සහ පරිසරය',
    subtitleEn: 'Climate, seasons, recycling, protecting nature & comparatives',
    subtitleSi: 'කාලගුණ වාර්තා, ප්‍රතිචක්‍රීකරණය, සොබාදහම රැකීම සහ සංසන්දනාත්මක විශේෂණ',
    iconName: 'cloud-sun',
    accentColor: '#58CC02',
    vocab: [
      { id: 'a2c5_v1', de: 'das Wetter', article: 'das', en: 'weather', si: 'කාලගුණය', exampleDe: 'Das Wetter ist heute sonnig, aber kühl.', exampleEn: 'The weather today is sunny, but cool.', exampleSi: 'අද කාලගුණය අව්ව සහිත නමුත් සිසිල් ය.', visualTag: 'sun' },
      { id: 'a2c5_v2', de: 'die Umwelt', article: 'die', en: 'environment', si: 'පරිසරය', exampleDe: 'Wir müssen unsere Umwelt aktiv schützen.', exampleEn: 'We must actively protect our environment.', exampleSi: 'අපි අපේ පරිසරය සක්‍රීයව ආරක්ෂා කළ යුතුය.', visualTag: 'nature' },
      { id: 'a2c5_v3', de: 'der Klimawandel', article: 'der', en: 'climate change', si: 'දේශගුණික විපර්යාසය', exampleDe: 'Der Klimawandel betrifft die ganze Welt.', exampleEn: 'Climate change affects the entire world.', exampleSi: 'දේශගුණික විපර්යාසය මුළු ලෝකයටම බලපායි.', visualTag: 'nature' },
      { id: 'a2c5_v4', de: 'das Gewitter', article: 'das', plural: 'die Gewitter', en: 'thunderstorm', si: 'ගිගුරුම් සහිත වැස්ස / කුණාටුව', exampleDe: 'Am Nachmittag gibt es ein starkes Gewitter.', exampleEn: 'In the afternoon there will be a strong thunderstorm.', exampleSi: 'සවස් වරුවේ තද ගිගුරුම් සහිත වැස්සක් ඇති වේ.', visualTag: 'rain' },
      { id: 'a2c5_v5', de: 'der Schnee', article: 'der', en: 'snow', si: 'හිම', exampleDe: 'Im Januar liegt in den Bergen viel Schnee.', exampleEn: 'In January there is a lot of snow in the mountains.', exampleSi: 'ජනවාරි මාසයේ කඳුකරයේ හිම ගොඩක් තිබේ.', visualTag: 'snow' },
      { id: 'a2c5_v6', de: 'der Wind', article: 'der', plural: 'die Winde', en: 'wind', si: 'සුළඟ', exampleDe: 'An der Nordsee weht ein kalter Wind.', exampleEn: 'A cold wind blows at the North Sea.', exampleSi: 'උතුරු මුහුද අසල සීතල සුළඟක් හමයි.', visualTag: 'wind' },
      { id: 'a2c5_v7', de: 'die Temperatur', article: 'die', plural: 'die Temperaturen', en: 'temperature', si: 'උෂ්ණත්වය', exampleDe: 'Die Temperatur steigt morgen auf zwanzig Grad.', exampleEn: 'The temperature rises to twenty degrees tomorrow.', exampleSi: 'හෙට උෂ්ණත්වය අංශක විස්ස දක්වා ඉහළ යයි.', visualTag: 'sun' },
      { id: 'a2c5_v8', de: 'der Müll', article: 'der', en: 'garbage / waste', si: 'කසළ / අපද්‍රව්‍ය', exampleDe: 'In Deutschland trennt man den Müll genau.', exampleEn: 'In Germany people sort garbage carefully.', exampleSi: 'ජර්මනියේදී කසළ ඉතා නිවැරදිව වෙන් කරයි.', visualTag: 'recycle' },
      { id: 'a2c5_v9', de: 'das Plastik', article: 'das', en: 'plastic', si: 'ප්ලාස්ටික්', exampleDe: 'Wir kaufen weniger Obst in Plastik.', exampleEn: 'We buy less fruit in plastic.', exampleSi: 'අපි ප්ලාස්ටික් ඇසුරුම්වල ඇති පළතුරු අඩුවෙන් මිලදී ගනිමු.', visualTag: 'recycle' },
      { id: 'a2c5_v10', de: 'das Papier', article: 'das', plural: 'die Papiere', en: 'paper', si: 'කඩදාසි', exampleDe: 'Altes Papier gehört in die blaue Tonne.', exampleEn: 'Old paper belongs in the blue bin.', exampleSi: 'පරණ කඩදාසි නිල් පැහැති කසළ බඳුනට දැමිය යුතුය.', visualTag: 'book' },
      { id: 'a2c5_v11', de: 'die Energie', article: 'die', plural: 'die Energien', en: 'energy', si: 'බලශක්තිය', exampleDe: 'Solarenergie ist sauber und umweltfreundlich.', exampleEn: 'Solar energy is clean and eco-friendly.', exampleSi: 'සූර්ය බලශක්තිය පිරිසිදු හා පරිසර හිතකාමී වේ.', visualTag: 'sun' },
      { id: 'a2c5_v12', de: 'sparen', en: 'to save (energy/water/money)', si: 'ඉතිරි කරනවා', exampleDe: 'Mach das Licht aus, wir wollen Strom sparen.', exampleEn: 'Turn off the light, we want to save electricity.', exampleSi: 'විදුලි පහන නිවන්න, අපට විදුලිය ඉතිරි කිරීමට අවශ්‍යයි.', visualTag: 'home' },
      { id: 'a2c5_v13', de: 'schützen', en: 'to protect', si: 'ආරක්ෂා කරනවා', exampleDe: 'Bäume schützen das Klima und die Luft.', exampleEn: 'Trees protect the climate and the air.', exampleSi: 'ගස්වැල් දේශගුණය සහ වාතය ආරක්ෂා කරයි.', visualTag: 'nature' },
      { id: 'a2c5_v14', de: 'der Wald', article: 'der', plural: 'die Wälder', en: 'forest', si: 'වනාන්තරය / කැලය', exampleDe: 'Am Wochenende wandern wir im Schwarzwald.', exampleEn: 'On the weekend we hike in the Black Forest.', exampleSi: 'සති අන්තයේ අපි බ්ලැක් ෆොරස්ට් වනාන්තරයේ ඇවිදින්න යමු.', visualTag: 'nature' },
      { id: 'a2c5_v15', de: 'der See', article: 'der', plural: 'die Seen', en: 'lake', si: 'වැව / විල', exampleDe: 'Im Sommer schwimmen wir gern im See.', exampleEn: 'In summer we like to swim in the lake.', exampleSi: 'ගිම්හානයේදී අපි විලේ පිහිනන්න කැමතියි.', visualTag: 'nature' },
      { id: 'a2c5_v16', de: 'der Berg', article: 'der', plural: 'die Berge', en: 'mountain', si: 'කන්ද', exampleDe: 'Die Zugspitze ist der höchste Berg Deutschlands.', exampleEn: 'The Zugspitze is the highest mountain in Germany.', exampleSi: 'Zugspitze යනු ජර්මනියේ උසම කන්දයි.', visualTag: 'nature' },
      { id: 'a2c5_v17', de: 'umweltfreundlich', en: 'environmentally friendly', si: 'පරිසර හිතකාමී', exampleDe: 'Fahrradfahren ist viel umweltfreundlicher als Autofahren.', exampleEn: 'Cycling is much more eco-friendly than driving.', exampleSi: 'බයිසිකල් පැදීම මෝටර් රථ පැදවීමට වඩා පරිසර හිතකාමී ය.', visualTag: 'recycle' },
      { id: 'a2c5_v18', de: 'die Pflanze', article: 'die', plural: 'die Pflanzen', en: 'plant', si: 'පැළෑටිය / ශාකය', exampleDe: 'Ich gieße meine Pflanzen jeden zweiten Tag.', exampleEn: 'I water my plants every second day.', exampleSi: 'මම දිනක් හැර දිනක් මගේ පැළවලට වතුර දමමි.', visualTag: 'nature' },
      { id: 'a2c5_v19', de: 'der Nebel', article: 'der', en: 'fog', si: 'මීදුම', exampleDe: 'Heute Morgen gab es dichten Nebel auf der Straße.', exampleEn: 'This morning there was thick fog on the road.', exampleSi: 'අද උදේ පාරේ ඝන මීදුමක් තිබුණා.', visualTag: 'rain' },
      { id: 'a2c5_v20', de: 'recyceln', en: 'to recycle', si: 'ප්‍රතිචක්‍රීකරණය කරනවා', exampleDe: 'Glas und Metall kann man sehr gut recyceln.', exampleEn: 'Glass and metal can be recycled very well.', exampleSi: 'වීදුරු සහ ලෝහ ඉතා හොඳින් ප්‍රතිචක්‍රීකරණය කළ හැකිය.', visualTag: 'recycle' },
    ],
    redemittel: [
      { id: 'a2c5_r1', de: 'Wie wird das Wetter am Wochenende?', en: 'What will the weather be like on the weekend?', si: 'සති අන්තයේ කාලගුණය කෙසේ වේවිද?', context: 'Wetterbericht' },
      { id: 'a2c5_r2', de: 'Es soll morgen den ganzen Tag regnen.', en: 'It is supposed to rain all day tomorrow.', si: 'හෙට දවස පුරාම වැසි ඇති වීමට නියමිතයි.', context: 'Vorhersage' },
      { id: 'a2c5_r3', de: 'Im Sommer ist es viel wärmer als im Frühling.', en: 'In summer it is much warmer than in spring.', si: 'වසන්ත කාලයට වඩා ගිම්හානයේදී ගොඩක් උණුසුම් ය.', context: 'Komparativ' },
      { id: 'a2c5_r4', de: 'Ich fahre lieber mit dem Zug, weil das umweltfreundlicher ist.', en: 'I prefer traveling by train because it is greener.', si: 'දුම්රියෙන් යාම වඩාත් පරිසර හිතකාමී නිසා මම එයට කැමතියි.', context: 'Meinung' },
      { id: 'a2c5_r5', de: 'Wir sollten weniger Plastik verwenden.', en: 'We should use less plastic.', si: 'අපි ප්ලාස්ටික් භාවිතය අඩු කළ යුතුයි.', context: 'Umweltschutz' },
      { id: 'a2c5_r6', de: 'Wo kommt hier das Altglas hin?', en: 'Where does the used glass go here?', si: 'මෙහි පරණ වීදුරු දමන්නේ කොතැනටද?', context: 'Mülltrennung' },
      { id: 'a2c5_r7', de: 'Wenn die Sonne scheint, gehen wir in den Park.', en: 'When the sun shines, we go to the park.', si: 'අව්ව පායන විට අපි උද්‍යානයට යමු.', context: 'Nebensatz' },
      { id: 'a2c5_r8', de: 'Die Luft auf dem Land ist frischer als in der Großstadt.', en: 'The air in the countryside is fresher than in the big city.', si: 'මහා නගරයට වඩා ගමේ වාතය නැවුම් ය.', context: 'Komparativ' },
      { id: 'a2c5_r9', de: 'Heizung aus, wenn das Fenster offen ist!', en: 'Heating off when the window is open!', si: 'ජනේලය ඇර ඇති විට හීටරය නිවන්න!', context: 'Energiesparen' },
      { id: 'a2c5_r10', de: 'Der Herbst ist meine liebste Jahreszeit.', en: 'Autumn is my favorite season.', si: 'සරත් සෘතුව මගේ ප්‍රියතම සෘතුවයි.', context: 'Jahreszeiten' },
    ],
    quizzes: [
      {
        id: 'a2c5_q1', type: 'article',
        promptDe: 'Welcher Artikel passt? „___ Umwelt muss geschützt werden.“',
        promptEn: 'Choose the correct article for "Umwelt".',
        promptSi: '"Umwelt" (පරිසරය) සඳහා නිවැරදි Article එක තෝරන්න.',
        options: ['der', 'die', 'das'],
        correctAnswer: 'die',
        explanationEn: 'All nouns ending in "-welt" take "die" (die Umwelt).',
        explanationSi: '"Umwelt" යන්න ස්ත්‍රී ලිංග (die Umwelt) නාම පදයකි.'
      },
      {
        id: 'a2c5_q2', type: 'choice',
        promptDe: 'Heute ist es 32 Grad. Gestern war es nur 24 Grad. Heute ist es ___.',
        promptEn: 'Choose the correct comparative adjective.',
        promptSi: 'නිවැරදි සංසන්දනාත්මක විශේෂණ පදය (Komparativ) තෝරන්න.',
        options: ['wärmer', 'warmer', 'am wärmsten', 'kühler'],
        correctAnswer: 'wärmer',
        explanationEn: 'Warm forms its comparative with an umlaut: warm -> wärmer.',
        explanationSi: '"warm" යන්න සංසන්දනාත්මක ස්වරූපයේදී "wärmer" (වඩා උණුසුම්) බවට පත්වේ.'
      },
      {
        id: 'a2c5_q3', type: 'listening',
        promptDe: 'Hören Sie den Wetterbericht. Wie wird das Wetter am Sonntag?',
        promptEn: 'Listen to the weather report. What is Sunday’s weather?',
        promptSi: 'කාලගුණ වාර්තාවට සවන් දී ඉරිදා කාලගුණය තෝරන්න.',
        audioText: 'Am Samstag bleibt es trocken bei achtzehn Grad. Aber am Sonntag gibt es leider starken Wind und ein Gewitter am Nachmittag.',
        options: ['Sonnig und heiß', 'Windig mit Gewitter', 'Schnee und Nebel', 'Trocken und warm'],
        correctAnswer: 'Windig mit Gewitter',
        explanationEn: 'On Sunday there will be strong wind ("starken Wind") and a thunderstorm ("ein Gewitter").',
        explanationSi: 'ඉරිදා දිනයේදී තද සුළඟ සහ ගිගුරුම් සහිත වැස්ස (Gewitter) ඇති වන බව පවසයි.'
      },
      {
        id: 'a2c5_q4', type: 'fill',
        promptDe: 'Altes Papier wirft man in Germany in die blaue ___.',
        promptEn: 'Complete the sentence about recycling bins.',
        promptSi: 'කසළ වෙන් කිරීමේ වාක්‍යය සම්පූර්ණ කරන්න.',
        options: ['Tonne', 'Wolke', 'Temperatur', 'Wiese'],
        correctAnswer: 'Tonne',
        explanationEn: '"die Mülltonne" or "die blaue Tonne" means the recycling/trash bin.',
        explanationSi: '"die Tonne" යනු කසළ බඳුනයි.'
      },
      {
        id: 'a2c5_q5', type: 'sentence',
        promptDe: 'Verbinden Sie mit „weil“: Ich nehme das Rad. Es spart Energie.',
        promptEn: 'Choose the grammatically correct "weil" clause.',
        promptSi: '"weil" (නිසා) යොදා නිවැරදිව සෑදූ වාක්‍යය තෝරන්න.',
        options: [
          'Ich nehme das Rad, weil es Energie spart.',
          'Ich nehme das Rad, weil es spart Energie.',
          'Ich nehme das Rad, weil spart es Energie.',
          'Weil ich nehme das Rad, es Energie spart.'
        ],
        correctAnswer: 'Ich nehme das Rad, weil es Energie spart.',
        explanationEn: 'With "weil", the conjugated verb ("spart") goes to the very end.',
        explanationSi: '"weil" ඇති අනු වාක්‍යයේ ක්‍රියා පදය (spart) අවසානයට යයි.'
      },
      {
        id: 'a2c5_q6', type: 'article',
        promptDe: 'Welcher Artikel gehört zu „Klimawandel“?',
        promptEn: 'Select the gender article for "Klimawandel".',
        promptSi: '"Klimawandel" සඳහා නිවැරදි Article එක කුමක්ද?',
        options: ['der', 'die', 'das'],
        correctAnswer: 'der',
        explanationEn: '"der Wandel" -> "der Klimawandel" (masculine).',
        explanationSi: '"der Klimawandel" පුරුෂ ලිංග නාම පදයකි.'
      },
      {
        id: 'a2c5_q7', type: 'choice',
        promptDe: 'Was bedeutet „Strom sparen“?',
        promptEn: 'What does "Strom sparen" mean?',
        promptSi: '"Strom sparen" යන්නෙහි තේරුම කුමක්ද?',
        options: ['Save electricity', 'Buy a computer', 'Open a window', 'Recycle bottles'],
        correctAnswer: 'Save electricity',
        explanationEn: '"der Strom" = electricity/power; "sparen" = to save.',
        explanationSi: '"Strom sparen" යනු විදුලිය ඉතිරි කිරීමයි.'
      },
      {
        id: 'a2c5_q8', type: 'listening',
        promptDe: 'Hören Sie das Gespräch. Was macht Lukas für die Umwelt?',
        promptEn: 'Listen: What does Lukas do for the environment?',
        promptSi: 'සංවාදයට සවන් දෙන්න. ලූකස් පරිසරය වෙනුවෙන් කරන්නේ කුමක්ද?',
        dialogueLines: [
          { speaker: 'A', text: 'Fährst du mit dem Auto zur Arbeit, Lukas?' },
          { speaker: 'B', text: 'Nein, ich habe mein Auto verkauft. Ich fahre jetzt jeden Tag mit dem Zug.' }
        ],
        options: ['Er fährt mit dem Zug', 'Er kauft ein neues Auto', 'Er fliegt oft', 'Er bleibt zu Hause'],
        correctAnswer: 'Er fährt mit dem Zug',
        explanationEn: 'Lukas sold his car and commutes by train every day.',
        explanationSi: 'ලූකස් තම මෝටර් රථය විකුණා දිනපතා දුම්රියෙන් වැඩට යයි.'
      },
      {
        id: 'a2c5_q9', type: 'fill',
        promptDe: 'Wenn es im Winter kalt ist, fällt weißer ___.',
        promptEn: 'Fill in the weather noun.',
        promptSi: 'හිස්තැනට සුදුසු කාලගුණ වචනය තෝරන්න.',
        options: ['Schnee', 'Nebel', 'Wald', 'Müll'],
        correctAnswer: 'Schnee',
        explanationEn: '"der Schnee" = snow.',
        explanationSi: 'ශීත කාලයේ වැටෙන සුදු පැහැති දෙය "Schnee" (හිම) වේ.'
      },
      {
        id: 'a2c5_q10', type: 'choice',
        promptDe: 'Was ist der Superlativ von „hoch“? „Die Zugspitze ist der ___ Berg.“',
        promptEn: 'Choose the correct adjective form for highest mountain.',
        promptSi: '"hoch" (උස) යන්නෙහි උපරිම අවස්ථාව තෝරන්න.',
        options: ['höchste', 'hohe', 'mehr hoch', 'höhste'],
        correctAnswer: 'höchste',
        explanationEn: 'Irregular comparison: hoch -> höher -> am höchsten / der höchste.',
        explanationSi: '"hoch" යන්න "der höchste" (උසම) ලෙස වෙනස් වේ.'
      },
      {
        id: 'a2c5_q11', type: 'article',
        promptDe: 'Welcher Artikel passt zu „Gewitter“?',
        promptEn: 'Choose the article for "Gewitter".',
        promptSi: '"Gewitter" සඳහා නිවැරදි Article එක තෝරන්න.',
        options: ['der', 'die', 'das'],
        correctAnswer: 'das',
        explanationEn: '"das Gewitter" (thunderstorm) is neuter.',
        explanationSi: '"das Gewitter" නපුංසක ලිංග පදයකි.'
      },
      {
        id: 'a2c5_q12', type: 'sentence',
        promptDe: 'Bilden Sie einen „wenn“-Satz: Es regnet. Ich bleibe daheim.',
        promptEn: 'Pick the correct "wenn" conditional sentence.',
        promptSi: '"wenn" (විට / නම්) භාවිතයෙන් නිවැරදි වාක්‍යය තෝරන්න.',
        options: [
          'Wenn es regnet, bleibe ich daheim.',
          'Wenn regnet es, ich bleibe daheim.',
          'Wenn es regnet, ich bleibe daheim.',
          'Ich bleibe daheim, wenn regnet es.'
        ],
        correctAnswer: 'Wenn es regnet, bleibe ich daheim.',
        explanationEn: 'Verb-comma-verb rule: "Wenn es regnet, bleibe ich daheim."',
        explanationSi: 'පළමු වාක්‍යය "Wenn" වලින් පටන් ගන්නා විට දෙවන කොටස ක්‍රියා පදයෙන් (bleibe) ආරම්භ වේ.'
      }
    ]
  },

  // ==================== A2 CHAPTER 6: FESTIVALS & GERMAN CULTURE ====================
  {
    id: 'a2-ch6',
    level: 'A2',
    order: 6,
    titleDe: 'Feste & Deutsche Kultur',
    titleEn: 'Festivals & German Culture',
    titleSi: 'උත්සව සහ ජර්මානු සංස්කෘතිය',
    subtitleEn: 'Weihnachten, Ostern, invitations, wishes & polite subjunctive',
    subtitleSi: 'නත්තල්, පාස්කු, ආරාධනා පත්‍ර, සුබ පැතුම් සහ ආචාරශීලී වාක්‍ය රටා',
    iconName: 'gift',
    accentColor: '#CE82FF',
    vocab: [
      { id: 'a2c6_v1', de: 'das Fest', article: 'das', plural: 'die Feste', en: 'festival / celebration', si: 'උත්සවය', exampleDe: 'Im Herbst gibt es in München ein großes Fest.', exampleEn: 'In autumn there is a big festival in Munich.', exampleSi: 'සරත් සෘතුවේදී මියුනිච් හි විශාල උත්සවයක් පැවැත්වේ.', visualTag: 'gift' },
      { id: 'a2c6_v2', de: 'feiern', en: 'to celebrate', si: 'සමරනවා', exampleDe: 'Wir feiern heute Annas Geburtstag im Garten.', exampleEn: 'Today we are celebrating Anna’s birthday in the garden.', exampleSi: 'අපි අද උද්‍යානයේදී ඇනාගේ උපන්දිනය සමරමු.', visualTag: 'gift' },
      { id: 'a2c6_v3', de: 'die Einladung', article: 'die', plural: 'die Einladungen', en: 'invitation', si: 'ආරාධනාව / ආරාධනා පත්‍රය', exampleDe: 'Vielen Dank für die nette Einladung zur Party!', exampleEn: 'Many thanks for the kind invitation to the party!', exampleSi: 'සාදයට කළ කාරුණික ආරාධනාවට බොහොම ස්තූතියි!', visualTag: 'mail' },
      { id: 'a2c6_v4', de: 'das Geschenk', article: 'das', plural: 'die Geschenke', en: 'gift / present', si: 'තෑග්ග', exampleDe: 'Ich habe ein schönes Geschenk für dich mitgebracht.', exampleEn: 'I brought a nice present for you.', exampleSi: 'මම ඔබ වෙනුවෙන් ලස්සන තෑග්ගක් ගෙනාවා.', visualTag: 'gift' },
      { id: 'a2c6_v5', de: 'Weihnachten', en: 'Christmas', si: 'නත්තල් උත්සවය', exampleDe: 'An Weihnachten treffen wir die ganze Familie.', exampleEn: 'At Christmas we meet the whole family.', exampleSi: 'නත්තලේදී අපි මුළු පවුලම එකට හමුවෙමු.', visualTag: 'gift' },
      { id: 'a2c6_v6', de: 'der Weihnachtsmarkt', article: 'der', plural: 'die Weihnachtsmärkte', en: 'Christmas market', si: 'නත්තල් වෙළඳපොළ', exampleDe: 'Auf dem Weihnachtsmarkt trinken viele Leute Kinderpunsch.', exampleEn: 'At the Christmas market many people drink fruit punch.', exampleSi: 'නත්තල් වෙළඳපොළේදී බොහෝ අය පළතුරු පානයක් බොති.', visualTag: 'shopping' },
      { id: 'a2c6_v7', de: 'Ostern', en: 'Easter', si: 'පාස්කු උත්සවය', exampleDe: 'Zu Ostern bemalen die Kinder bunte Eier.', exampleEn: 'At Easter the children paint colorful eggs.', exampleSi: 'පාස්කු උත්සවයට ළමයි වර්ණවත් බිත්තර පාට කරති.', visualTag: 'gift' },
      { id: 'a2c6_v8', de: 'Silvester', en: 'New Year’s Eve', si: 'අලුත් අවුරුදු උදාව (දෙසැ. 31)', exampleDe: 'An Silvester gibt es um Mitternacht Feuerwerk.', exampleEn: 'On New Year’s Eve there are fireworks at midnight.', exampleSi: 'අලුත් අවුරුදු උදාවේ මධ්‍යම රාත්‍රියේ ගිනිකෙළි පත්තු කරයි.', visualTag: 'star' },
      { id: 'a2c6_v9', de: 'die Hochzeit', article: 'die', plural: 'die Hochzeiten', en: 'wedding', si: 'විවාහ මංගල්‍යය', exampleDe: 'Zur Hochzeit wünsche ich euch alles Gute!', exampleEn: 'I wish you all the best for your wedding!', exampleSi: 'ඔබේ විවාහ මංගල්‍යයට මම සුබ පතමි!', visualTag: 'heart' },
      { id: 'a2c6_v10', de: 'gratulieren', en: 'to congratulate (+ Dativ)', si: 'සුබ පතනවා', exampleDe: 'Ich gratuliere dir herzlich zum Bestehen der Prüfung!', exampleEn: 'I warmly congratulate you on passing the exam!', exampleSi: 'විභාගය සමත් වීම ගැන මම ඔබට හදවතින්ම සුබ පතමි!', visualTag: 'star' },
      { id: 'a2c6_v11', de: 'der Gast', article: 'der', plural: 'die Gäste', en: 'guest', si: 'ආරාධිත අමුත්තා', exampleDe: 'Wir erwarten zwanzig Gäste am Samstagabend.', exampleEn: 'We expect twenty guests on Saturday evening.', exampleSi: 'සෙනසුරාදා සවස අමුත්තන් විස්සක් පැමිණේ යැයි අපි බලාපොරොත්තු වෙමු.', visualTag: 'family' },
      { id: 'a2c6_v12', de: 'der Feiertag', article: 'der', plural: 'die Feiertage', en: 'public holiday', si: 'රජයේ නිවාඩු දිනය', exampleDe: 'Am Feiertag sind alle Supermärkte geschlossen.', exampleEn: 'On a public holiday all supermarkets are closed.', exampleSi: 'නිවාඩු දිනයේදී සියලුම සුපිරි වෙළඳසැල් වසා ඇත.', visualTag: 'calendar' },
      { id: 'a2c6_v13', de: 'die Tradition', article: 'die', plural: 'die Traditionen', en: 'tradition', si: 'සම්ප්‍රදාය', exampleDe: 'Kaffee und Kuchen am Sonntag ist eine Tradition.', exampleEn: 'Coffee and cake on Sunday is a tradition.', exampleSi: 'ඉරිදා දිනයේ කෝපි සහ කේක් ගැනීම සම්ප්‍රදායකි.', visualTag: 'coffee' },
      { id: 'a2c6_v14', de: 'der Brauch', article: 'der', plural: 'die Bräuche', en: 'custom / tradition', si: 'චාරිත්‍රය', exampleDe: 'Jede Region hat ihre eigenen Bräuche.', exampleEn: 'Every region has its own customs.', exampleSi: 'සෑම කලාපයකටම ආවේණික චාරිත්‍ර ඇත.', visualTag: 'book' },
      { id: 'a2c6_v15', de: 'sich bedanken', en: 'to thank (someone)', si: 'ස්තූති කරනවා', exampleDe: 'Ich möchte mich für die Blumen bedanken.', exampleEn: 'I would like to say thank you for the flowers.', exampleSi: 'මල් වෙනුවෙන් ස්තූති කිරීමට මම කැමතියි.', visualTag: 'heart' },
      { id: 'a2c6_v16', de: 'mitbringen', en: 'to bring along', si: 'රැගෙන එනවා', exampleDe: 'Soll ich einen Salat zur Party mitbringen?', exampleEn: 'Should I bring a salad to the party?', exampleSi: 'සාදයට මම සලාදයක් රැගෙන එන්නද?', visualTag: 'food' },
      { id: 'a2c6_v17', de: 'zusagen', en: 'to accept an invitation / RSVP yes', si: 'පැමිණෙන බව දන්වනවා', exampleDe: 'Bitte sagen Sie bis Freitag zu oder ab.', exampleEn: 'Please accept or decline by Friday.', exampleSi: 'කරුණාකර සිකුරාදා වන විට පැමිණෙනවාද නැද්ද යන්න දන්වන්න.', visualTag: 'mail' },
      { id: 'a2c6_v18', de: 'absagen', en: 'to cancel / decline', si: 'අවලංගු කරනවා / නොපැමිණෙන බව කියනවා', exampleDe: 'Leider muss ich den Termin heute absagen.', exampleEn: 'Unfortunately I have to cancel the appointment today.', exampleSi: 'අවාසනාවකට අද හමුවීම අවලංගු කිරීමට සිදු වේ.', visualTag: 'clock' },
      { id: 'a2c6_v19', de: 'die Überraschung', article: 'die', plural: 'die Überraschungen', en: 'surprise', si: 'පුදුම කිරීම / විස්මය', exampleDe: 'Die Party war eine tolle Überraschung!', exampleEn: 'The party was a great surprise!', exampleSi: 'ඒ සාදය හරිම අපූරු පුදුම කිරීමක් වුණා!', visualTag: 'gift' },
      { id: 'a2c6_v20', de: 'prost!', en: 'cheers!', si: 'චියර්ස්! / සුබ පැතුම්!', exampleDe: 'Auf deinen neuen Job! Prost!', exampleEn: 'To your new job! Cheers!', exampleSi: 'ඔබේ නව රැකියාවට සුබ පැතුම්! චියර්ස්!', visualTag: 'coffee' },
    ],
    redemittel: [
      { id: 'a2c6_r1', de: 'Herzlichen Glückwunsch zum Geburtstag!', en: 'Happy Birthday! (Warm congratulations)', si: 'සුබ උපන්දිනයක් වේවා!', context: 'Glückwünsche' },
      { id: 'a2c6_r2', de: 'Ich lade dich herzlich zu meiner Feier ein.', en: 'I warmly invite you to my celebration.', si: 'මගේ උත්සවයට පැමිණෙන ලෙස මම ඔබට හදවතින්ම ආරාධනා කරමි.', context: 'Einladung' },
      { id: 'a2c6_r3', de: 'Vielen Dank für die Einladung, ich komme sehr gern!', en: 'Thanks for the invitation, I would love to come!', si: 'ආරාධනාවට ස්තූතියි, මම ඉතා කැමැත්තෙන් එන්නම්!', context: 'Zusage' },
      { id: 'a2c6_r4', de: 'Es tut mir leid, aber am Samstag habe ich leider keine Zeit.', en: 'I am sorry, but on Saturday I unfortunately have no time.', si: 'සමාවෙන්න, නමුත් සෙනසුරාදා මට වේලාවක් නැහැ.', context: 'Absage' },
      { id: 'a2c6_r5', de: 'Kann ich etwas zu essen oder trinken mitbringen?', en: 'Can I bring something to eat or drink?', si: 'මට කන්න හෝ බොන්න යමක් රැගෙන එන්න පුළුවන්ද?', context: 'Höflichkeit' },
      { id: 'a2c6_r6', de: 'Wir wünschen euch frohe Weihnachten und ein gutes neues Jahr!', en: 'We wish you Merry Christmas and a Happy New Year!', si: 'ඔබ සැමට සුබ නත්තලක් සහ සුබ නව වසරක් වේවා!', context: 'Feiertage' },
      { id: 'a2c6_r7', de: 'Viel Erfolg bei der Deutschprüfung!', en: 'Good luck / Great success with the German exam!', si: 'ජර්මන් විභාගයට සුබ පැතුම්!', context: 'Wünsche' },
      { id: 'a2c6_r8', de: 'Gute Besserung! Werde schnell wieder gesund.', en: 'Get well soon!', si: 'ඉක්මන් සුවය ලැබේවා!', context: 'Wünsche' },
      { id: 'a2c6_r9', de: 'Dürfte ich ein Stück Kuchen nehmen?', en: 'Might I take a piece of cake?', si: 'මට කේක් කෑල්ලක් ගන්න පුළුවන්ද?', context: 'Konjunktiv II' },
      { id: 'a2c6_r10', de: 'Könnten Sie mir bitte das Salz geben?', en: 'Could you please pass me the salt?', si: 'කරුණාකර මට ලුණු ටික දෙන්න පුළුවන්ද?', context: 'Höflichkeit' },
    ],
    quizzes: [
      {
        id: 'a2c6_q1', type: 'choice',
        promptDe: 'Welcher Fall steht nach „gratulieren“? „Ich gratuliere ___ herzlich.“',
        promptEn: 'Which pronoun fits after "gratulieren" (Dativ verb)?',
        promptSi: '"gratulieren" සමඟ යෙදෙන නිවැරදි සර්වනාමය (Dativ) තෝරන්න.',
        options: ['dir', 'dich', 'du', 'dein'],
        correctAnswer: 'dir',
        explanationEn: '"gratulieren" always takes Dativ (mir, dir, Ihnen, ihm, ihr).',
        explanationSi: '"gratulieren" ක්‍රියා පදය සැමවිටම Dativ (dir / Ihnen) ගනී.'
      },
      {
        id: 'a2c6_q2', type: 'article',
        promptDe: 'Welcher Artikel passt? „___ Einladung liegt auf dem Tisch.“',
        promptEn: 'Choose the article for "Einladung".',
        promptSi: '"Einladung" සඳහා නිවැරදි Article එක කුමක්ද?',
        options: ['der', 'die', 'das'],
        correctAnswer: 'die',
        explanationEn: 'All German nouns ending in "-ung" are feminine ("die Einladung").',
        explanationSi: '"-ung" අගට යෙදෙන සියලුම නාම පද ස්ත්‍රී ලිංග (die) වේ.'
      },
      {
        id: 'a2c6_q3', type: 'listening',
        promptDe: 'Hören Sie die Einladung. Wann findet das Sommerfest statt?',
        promptEn: 'Listen: When does the summer party take place?',
        promptSi: 'ආරාධනාවට සවන් දෙන්න. ගිම්හාන සාදය පැවැත්වෙන්නේ කවදාද?',
        audioText: 'Hallo Freunde! Ich möchte meinen Abschluss feiern und lade euch herzlich am Samstag um neunzehn Uhr in meinen Garten ein.',
        options: ['Am Samstag um 19 Uhr', 'Am Freitag um 18 Uhr', 'Am Sonntag um 15 Uhr', 'Am Montag um 20 Uhr'],
        correctAnswer: 'Am Samstag um 19 Uhr',
        explanationEn: 'He invites friends on Saturday at 19:00 ("am Samstag um neunzehn Uhr").',
        explanationSi: 'සෙනසුරාදා රාත්‍රී 7ට (19:00) සාදය පැවැත්වෙන බව ඔහු පවසයි.'
      },
      {
        id: 'a2c6_q4', type: 'fill',
        promptDe: 'Am ersten Januar ist ein gesetzlicher ___ in Deutschland.',
        promptEn: 'Fill in the noun meaning "public holiday".',
        promptSi: 'රජයේ නිවාඩු දිනය යන අර්ථය දෙන වචනය තෝරන්න.',
        options: ['Feiertag', 'Weihnachtsmarkt', 'Gast', 'Geburtstag'],
        correctAnswer: 'Feiertag',
        explanationEn: '"der Feiertag" = public holiday.',
        explanationSi: '"Feiertag" යනු රජයේ නිවාඩු දිනයයි.'
      },
      {
        id: 'a2c6_q5', type: 'sentence',
        promptDe: 'Welche Bitte ist besonders höflich (Konjunktiv II)?',
        promptEn: 'Choose the most polite request using Konjunktiv II.',
        promptSi: 'වඩාත්ම ආචාරශීලී ඉල්ලීම (Konjunktiv II) තෝරන්න.',
        options: [
          'Könnten Sie mir bitte helfen?',
          'Du hilfst mir jetzt sofort!',
          'Helfen Sie mir!',
          'Kannst mir helfen?'
        ],
        correctAnswer: 'Könnten Sie mir bitte helfen?',
        explanationEn: '"Könnten Sie..." uses Konjunktiv II for polite requests.',
        explanationSi: '"Könnten Sie..." යනු ඉතා ආචාරශීලී ඉල්ලීමකි.'
      },
      {
        id: 'a2c6_q6', type: 'article',
        promptDe: 'Welcher Artikel gehört zu „Geschenk“?',
        promptEn: 'Select the article for "Geschenk".',
        promptSi: '"Geschenk" (තෑග්ග) සඳහා නිවැරදි Article එක කුමක්ද?',
        options: ['der', 'die', 'das'],
        correctAnswer: 'das',
        explanationEn: '"das Geschenk" is neuter.',
        explanationSi: '"das Geschenk" නපුංසක ලිංග පදයකි.'
      },
      {
        id: 'a2c6_q7', type: 'choice',
        promptDe: 'Was wünscht man einem kranken Freund?',
        promptEn: 'What do you wish a sick friend?',
        promptSi: 'අසනීප වූ මිතුරෙකුට ඔබ සුබ පතන්නේ කෙසේද?',
        options: ['Gute Besserung!', 'Guten Appetit!', 'Prost!', 'Schöne Ferien!'],
        correctAnswer: 'Gute Besserung!',
        explanationEn: '"Gute Besserung!" = Get well soon!',
        explanationSi: '"Gute Besserung!" යනු ඉක්මන් සුවය ලැබේවා යන්නයි.'
      },
      {
        id: 'a2c6_q8', type: 'listening',
        promptDe: 'Hören Sie das Telefonat. Was bringt Mia mit?',
        promptEn: 'Listen: What is Mia bringing to the party?',
        promptSi: 'ඇමතුමට සවන් දෙන්න. මියා සාදයට රැගෙන එන්නේ කුමක්ද?',
        dialogueLines: [
          { speaker: 'A', text: 'Hallo Paul, danke für die Einladung! Soll ich einen Kuchen backen?' },
          { speaker: 'B', text: 'Kuchen haben wir schon genug. Kannst du lieber Apfelsaft mitbringen?' },
          { speaker: 'A', text: 'Klar, mache ich gern!' }
        ],
        options: ['Apfelsaft', 'Einen Kuchen', 'Blumen', 'Brot'],
        correctAnswer: 'Apfelsaft',
        explanationEn: 'Paul asks Mia to bring apple juice ("Apfelsaft") instead of cake.',
        explanationSi: 'කේක් ප්‍රමාණවත් බැවින් ඇපල් යුෂ (Apfelsaft) රැගෙන එන ලෙස පෝල් ඉල්ලයි.'
      },
      {
        id: 'a2c6_q9', type: 'fill',
        promptDe: 'Ich danke ___ sehr für die tollen Blumen!',
        promptEn: 'Choose the formal Dativ pronoun ("you").',
        promptSi: 'ආචාරශීලීව ස්තූති කිරීමට නිවැරදි Dativ පදය තෝරන්න.',
        options: ['Ihnen', 'Sie', 'Ihr', 'euch'],
        correctAnswer: 'Ihnen',
        explanationEn: '"danken" takes Dativ -> "Ich danke Ihnen".',
        explanationSi: '"danken" ක්‍රියා පදය සමඟ "Ihnen" (ඔබට) යෙදේ.'
      },
      {
        id: 'a2c6_q10', type: 'choice',
        promptDe: 'Was bedeutet „absagen“?',
        promptEn: 'What does "absagen" mean?',
        promptSi: '"absagen" යන්නෙහි තේරුම කුමක්ද?',
        options: ['To cancel / decline', 'To invite someone', 'To celebrate', 'To bring a gift'],
        correctAnswer: 'To cancel / decline',
        explanationEn: '"absagen" = to cancel or decline; "zusagen" = to accept.',
        explanationSi: '"absagen" යනු අවලංගු කිරීම හෝ නොපැමිණෙන බව දැන්වීමයි.'
      },
      {
        id: 'a2c6_q11', type: 'article',
        promptDe: 'Welcher Artikel passt zu „Gast“?',
        promptEn: 'Select the article for "Gast".',
        promptSi: '"Gast" (අමුත්තා) සඳහා Article එක තෝරන්න.',
        options: ['der', 'die', 'das'],
        correctAnswer: 'der',
        explanationEn: '"der Gast" (plural: die Gäste) is masculine.',
        explanationSi: '"der Gast" පුරුෂ ලිංග නාම පදයකි.'
      },
      {
        id: 'a2c6_q12', type: 'sentence',
        promptDe: 'Ordnen Sie den Satz: „für / danke / Einladung / die / ich / mich / bedanke“',
        promptEn: 'Pick the correct sentence with reflexive "sich bedanken".',
        promptSi: '"sich bedanken" යොදා නිවැරදිව සෑදූ වාක්‍යය තෝරන්න.',
        options: [
          'Ich bedanke mich für die Einladung.',
          'Ich bedanke für die Einladung mich.',
          'Ich mich bedanke für die Einladung.',
          'Für die Einladung ich bedanke mich.'
        ],
        correctAnswer: 'Ich bedanke mich für die Einladung.',
        explanationEn: 'Subject + conjugated verb + reflexive pronoun: "Ich bedanke mich für...".',
        explanationSi: 'නිවැරදි පිළිවෙළ: "Ich bedanke mich für die Einladung."'
      }
    ]
  },

  // ==================== A2 CHAPTER 7: WORKPLACE & APPLICATIONS ====================
  {
    id: 'a2-ch7',
    level: 'A2',
    order: 7,
    titleDe: 'Arbeitswelt & Bewerbung',
    titleEn: 'Workplace & Applications',
    titleSi: 'රැකියා ලෝකය සහ අයදුම්පත්',
    subtitleEn: 'Job interviews, CVs, colleagues, contracts & office tasks',
    subtitleSi: 'සම්මුඛ පරීක්ෂණ, ජීව දත්ත පත්‍රිකා (CV), රැකියා ස්ථානය සහ කාර්යාල කටයුතු',
    iconName: 'briefcase',
    accentColor: '#1CB0F6',
    vocab: [
      { id: 'a2c7_v1', de: 'die Bewerbung', article: 'die', plural: 'die Bewerbungen', en: 'job application', si: 'රැකියා අයදුම්පත', exampleDe: 'Ich schreibe heute drei Bewerbungen.', exampleEn: 'Today I am writing three job applications.', exampleSi: 'අද මම රැකියා අයදුම්පත් තුනක් ලියමි.', visualTag: 'work' },
      { id: 'a2c7_v2', de: 'der Lebenslauf', article: 'der', plural: 'die Lebensläufe', en: 'CV / résumé', si: 'ජීව දත්ත පත්‍රිකාව (CV)', exampleDe: 'Bitte schicken Sie Ihren Lebenslauf per E-Mail.', exampleEn: 'Please send your CV by email.', exampleSi: 'කරුණාකර ඔබේ ජීව දත්ත පත්‍රිකාව විද්‍යුත් තැපෑලෙන් එවන්න.', visualTag: 'mail' },
      { id: 'a2c7_v3', de: 'das Vorstellungsgespräch', article: 'das', plural: 'die Vorstellungsgespräche', en: 'job interview', si: 'සම්මුඛ පරීක්ෂණය', exampleDe: 'Am Dienstag habe ich ein Vorstellungsgespräch.', exampleEn: 'On Tuesday I have a job interview.', exampleSi: 'අඟහරුවාදා මට රැකියා සම්මුඛ පරීක්ෂණයක් ඇත.', visualTag: 'work' },
      { id: 'a2c7_v4', de: 'der Vertrag', article: 'der', plural: 'die Verträge', en: 'contract', si: 'ගිවිසුම', exampleDe: 'Sie hat den Arbeitsvertrag gestern unterschrieben.', exampleEn: 'She signed the employment contract yesterday.', exampleSi: 'ඇය ඊයේ රැකියා ගිවිසුමට අත්සන් කළාය.', visualTag: 'work' },
      { id: 'a2c7_v5', de: 'das Gehalt', article: 'das', plural: 'die Gehälter', en: 'salary', si: 'වැටුප', exampleDe: 'Wie hoch ist das monatliche Gehalt?', exampleEn: 'How high is the monthly salary?', exampleSi: 'මාසික වැටුප කොපමණද?', visualTag: 'money' },
      { id: 'a2c7_v6', de: 'die Erfahrung', article: 'die', plural: 'die Erfahrungen', en: 'experience', si: 'පළපුරුද්ද / අත්දැකීම', exampleDe: 'Er hat fünf Jahre Berufserfahrung in der Pflege.', exampleEn: 'He has five years of work experience in nursing.', exampleSi: 'ඔහුට හෙද සේවයේ වසර පහක පළපුරුද්දක් ඇත.', visualTag: 'work' },
      { id: 'a2c7_v7', de: 'die Ausbildung', article: 'die', plural: 'die Ausbildungen', en: 'vocational training / apprenticeship', si: 'වෘත්තීය පුහුණුව', exampleDe: 'Nach der Schule macht Tim eine Ausbildung als Koch.', exampleEn: 'After school Tim does an apprenticeship as a chef.', exampleSi: 'පාසලෙන් පසු ටිම් සූපවේදියෙකු ලෙස වෘත්තීය පුහුණුවක් ලබයි.', visualTag: 'book' },
      { id: 'a2c7_v8', de: 'der Chef / die Chefin', article: 'der', en: 'boss / manager', si: 'ප්‍රධානියා / කළමනාකරු', exampleDe: 'Meine Chefin ist sehr fair und hilfsbereit.', exampleEn: 'My boss is very fair and helpful.', exampleSi: 'මගේ ප්‍රධානියා ඉතා සාධාරණ සහ උපකාරශීලී ය.', visualTag: 'work' },
      { id: 'a2c7_v9', de: 'die Kollegin', article: 'die', plural: 'die Kolleginnen', en: 'female colleague', si: 'සහෝදර සේවිකාව', exampleDe: 'Meine Kollegin erklärt mir das neue Programm.', exampleEn: 'My colleague explains the new program to me.', exampleSi: 'මගේ සේවා සගයා මට නව වැඩසටහන පැහැදිලි කර දෙයි.', visualTag: 'laptop' },
      { id: 'a2c7_v10', de: 'die Teilzeit', article: 'die', en: 'part-time', si: 'අර්ධ කාලීන', exampleDe: 'Sie arbeitet in Teilzeit, zwanzig Stunden pro Woche.', exampleEn: 'She works part-time, twenty hours per week.', exampleSi: 'ඇය සතියකට පැය විස්සක් අර්ධ කාලීනව වැඩ කරයි.', visualTag: 'clock' },
      { id: 'a2c7_v11', de: 'die Vollzeit', article: 'die', en: 'full-time', si: 'පූර්ණ කාලීන', exampleDe: 'Ich suche eine Stelle in Vollzeit.', exampleEn: 'I am looking for a full-time position.', exampleSi: 'මම පූර්ණ කාලීන රැකියාවක් සොයමි.', visualTag: 'work' },
      { id: 'a2c7_v12', de: 'die Überstunde', article: 'die', plural: 'die Überstunden', en: 'overtime hour', si: 'අතිකාල පැය', exampleDe: 'Im Dezember müssen wir manchmal Überstunden machen.', exampleEn: 'In December we sometimes have to work overtime.', exampleSi: 'දෙසැම්බර් මාසයේදී අපට සමහර විට අතිකාල වැඩ කිරීමට සිදු වේ.', visualTag: 'clock' },
      { id: 'a2c7_v13', de: 'die Kündigung', article: 'die', plural: 'die Kündigungen', en: 'resignation / termination notice', si: 'ඉල්ලා අස්වීම / සේවය අවසන් කිරීම', exampleDe: 'Die Kündigung muss schriftlich erfolgen.', exampleEn: 'The resignation must be made in writing.', exampleSi: 'ඉල්ලා අස්වීම ලිඛිතව ඉදිරිපත් කළ යුතුය.', visualTag: 'mail' },
      { id: 'a2c7_v14', de: 'der Urlaub', article: 'der', plural: 'die Urlaube', en: 'paid leave / vacation', si: 'නිවාඩුව', exampleDe: 'Jeder Mitarbeiter hat mindestens 24 Tage Urlaub.', exampleEn: 'Every employee has at least 24 days of leave.', exampleSi: 'සෑම සේවකයෙකුටම අවම වශයෙන් නිවාඩු දින 24ක් ඇත.', visualTag: 'plane' },
      { id: 'a2c7_v15', de: 'verdienen', en: 'to earn', si: 'උපයනවා', exampleDe: 'Als Ingenieurin verdient sie gut.', exampleEn: 'As an engineer she earns well.', exampleSi: 'ඉංජිනේරුවරියක් ලෙස ඇය හොඳ වැටුපක් උපයයි.', visualTag: 'money' },
      { id: 'a2c7_v16', de: 'sich bewerben (um)', en: 'to apply (for a job)', si: 'රැකියාවකට අයදුම් කරනවා', exampleDe: 'Ich möchte mich um die Stelle als Verkäufer bewerben.', exampleEn: 'I would like to apply for the position as a salesperson.', exampleSi: 'විකුණුම්කරු තනතුර සඳහා අයදුම් කිරීමට මම කැමතියි.', visualTag: 'work' },
      { id: 'a2c7_v17', de: 'pünktlich', en: 'punctual / on time', si: 'වෙලාවට වැඩ කරන', exampleDe: 'In Deutschland ist es wichtig, pünktlich zu sein.', exampleEn: 'In Germany it is important to be punctual.', exampleSi: 'ජර්මනියේදී නියමිත වේලාවට වැඩ කිරීම ඉතා වැදගත් ය.', visualTag: 'clock' },
      { id: 'a2c7_v18', de: 'das Praktikum', article: 'das', plural: 'die Praktika', en: 'internship', si: 'පුහුණු පත්වීම (Internship)', exampleDe: 'Im Sommer mache ich ein Praktikum im Krankenhaus.', exampleEn: 'In summer I am doing an internship at the hospital.', exampleSi: 'ගිම්හානයේදී මම රෝහලේ පුහුණුවක් ලබමි.', visualTag: 'health' },
      { id: 'a2c7_v19', de: 'die Besprechung', article: 'die', plural: 'die Besprechungen', en: 'meeting', si: 'රැස්වීම / සාකච්ඡාව', exampleDe: 'Um 10 Uhr beginnt die Besprechung im Raum 4.', exampleEn: 'At 10 AM the meeting starts in Room 4.', exampleSi: 'උදේ 10ට 4 වන කාමරයේදී රැස්වීම ආරම්භ වේ.', visualTag: 'chat' },
      { id: 'a2c7_v20', de: 'selbstständig', en: 'self-employed / independent', si: 'ස්වයං රැකියා / ස්වාධීන', exampleDe: 'Mein Onkel arbeitet selbstständig als Fotograf.', exampleEn: 'My uncle works self-employed as a photographer.', exampleSi: 'මගේ මාමා ඡායාරූප ශිල්පියෙකු ලෙස ස්වාධීනව වැඩ කරයි.', visualTag: 'camera' },
    ],
    redemittel: [
      { id: 'a2c7_r1', de: 'Ich bewerbe mich um die ausgeschriebene Stelle als ...', en: 'I am applying for the advertised position as ...', si: 'ප්‍රකාශයට පත් කර ඇති ... තනතුර සඳහා මම අයදුම් කරමි.', context: 'Anschreiben' },
      { id: 'a2c7_r2', de: 'Zu meinen Stärken gehören Teamfähigkeit und Pünktlichkeit.', en: 'My strengths include teamwork and punctuality.', si: 'කණ්ඩායම් හැඟීම සහ වෙලාවට වැඩ කිරීම මගේ ශක්තීන් අතර වේ.', context: 'Vorstellungsgespräch' },
      { id: 'a2c7_r3', de: 'Ich habe drei Jahre Erfahrung in diesem Bereich.', en: 'I have three years of experience in this field.', si: 'මෙම ක්ෂේත්‍රයේ මට වසර තුනක පළපුරුද්දක් ඇත.', context: 'Vorstellungsgespräch' },
      { id: 'a2c7_r4', de: 'Wann könnte ich bei Ihnen anfangen?', en: 'When could I start working with you?', si: 'මට ඔබේ ආයතනයේ වැඩ ආරම්භ කළ හැක්කේ කවදාද?', context: 'Rückfrage' },
      { id: 'a2c7_r5', de: 'Wie sind die Arbeitszeiten in Ihrer Firma?', en: 'What are the working hours in your company?', si: 'ඔබේ ආයතනයේ වැඩ කරන වේලාවන් කෙසේද?', context: 'Arbeitsbedingungen' },
      { id: 'a2c7_r6', de: 'Ich muss mich heute leider krankmelden.', en: 'Unfortunately I have to call in sick today.', si: 'අවාසනාවකට අද මට අසනීප නිවාඩු දැන්වීමට සිදු වේ.', context: 'Büro' },
      { id: 'a2c7_r7', de: 'Können wir die Besprechung auf morgen verschieben?', en: 'Can we postpone the meeting to tomorrow?', si: 'අපට රැස්වීම හෙටට කල් දැමිය හැකිද?', context: 'Termine' },
      { id: 'a2c7_r8', de: 'Über eine Einladung zu einem persönlichen Gespräch freue ich mich sehr.', en: 'I would be very pleased to receive an invitation to an interview.', si: 'පෞද්ගලික සම්මුඛ පරීක්ෂණයකට ආරාධනාවක් ලැබේ යැයි මම සතුටින් බලා සිටිමි.', context: 'Anschreiben' },
      { id: 'a2c7_r9', de: 'Im Anhang sende ich Ihnen meinen Lebenslauf.', en: 'Attached I am sending you my CV.', si: 'මම මගේ ජීව දත්ත පත්‍රිකාව ඇමුණුමක් ලෙස එවමි.', context: 'E-Mail' },
      { id: 'a2c7_r10', de: 'Ich möchte gern meine Deutschkenntnisse im Beruf nutzen.', en: 'I would like to use my German skills at work.', si: 'මගේ ජර්මන් භාෂා දැනුම රැකියාවේදී භාවිතා කිරීමට මම කැමතියි.', context: 'Motivation' },
    ],
    quizzes: [
      {
        id: 'a2c7_q1', type: 'article',
        promptDe: 'Welcher Artikel gehört zu „Lebenslauf“?',
        promptEn: 'Choose the article for "Lebenslauf".',
        promptSi: '"Lebenslauf" (CV) සඳහා Article එක කුමක්ද?',
        options: ['der', 'die', 'das'],
        correctAnswer: 'der',
        explanationEn: 'Compound nouns take the gender of the last word: der Lauf -> der Lebenslauf.',
        explanationSi: '"der Lauf" පුරුෂ ලිංග බැවින් "der Lebenslauf" වේ.'
      },
      {
        id: 'a2c7_q2', type: 'fill',
        promptDe: 'Ich möchte mich ___ die Stelle als Mechaniker bewerben.',
        promptEn: 'Select the correct preposition with "sich bewerben".',
        promptSi: '"sich bewerben" සමඟ යෙදෙන නිවැරදි නිපාතය තෝරන්න.',
        options: ['um', 'mit', 'aus', 'seit'],
        correctAnswer: 'um',
        explanationEn: 'Fixed preposition: sich bewerben um + Akkusativ (to apply for).',
        explanationSi: 'රැකියාවකට අයදුම් කිරීමේදී "sich bewerben um" යෙදේ.'
      },
      {
        id: 'a2c7_q3', type: 'listening',
        promptDe: 'Hören Sie die Nachricht. Wann ist das Vorstellungsgespräch?',
        promptEn: 'Listen: When is the job interview?',
        promptSi: 'පණිවිඩයට සවන් දී සම්මුඛ පරීක්ෂණය පැවැත්වෙන දිනය හා වේලාව තෝරන්න.',
        audioText: 'Guten Tag, Frau Silva. Hier ist Firma Becker. Vielen Dank für Ihre Bewerbung. Wir laden Sie herzlich am Donnerstag um zehn Uhr dreißig zu einem Gespräch ein.',
        options: ['Am Donnerstag um 10:30 Uhr', 'Am Dienstag um 10:30 Uhr', 'Am Donnerstag um 11:30 Uhr', 'Am Freitag um 10:00 Uhr'],
        correctAnswer: 'Am Donnerstag um 10:30 Uhr',
        explanationEn: 'Firma Becker invites Frau Silva on Thursday at 10:30 ("am Donnerstag um zehn Uhr dreißig").',
        explanationSi: 'බ්‍රහස්පතින්දා උදේ 10:30 ට සම්මුඛ පරීක්ෂණයට පැමිණෙන ලෙස දන්වයි.'
      },
      {
        id: 'a2c7_q4', type: 'choice',
        promptDe: 'Was bedeutet „Teilzeit“?',
        promptEn: 'What does "Teilzeit" mean?',
        promptSi: '"Teilzeit" යන්නෙහි තේරුම කුමක්ද?',
        options: ['Part-time work', 'Full-time work', 'Overtime', 'Paid vacation'],
        correctAnswer: 'Part-time work',
        explanationEn: 'Teilzeit = part-time; Vollzeit = full-time.',
        explanationSi: '"Teilzeit" යනු අර්ධ කාලීන සේවයයි.'
      },
      {
        id: 'a2c7_q5', type: 'article',
        promptDe: 'Welcher Artikel passt zu „Gehalt“?',
        promptEn: 'Choose the article for "Gehalt".',
        promptSi: '"Gehalt" (වැටුප) සඳහා Article එක තෝරන්න.',
        options: ['der', 'die', 'das'],
        correctAnswer: 'das',
        explanationEn: '"das Gehalt" (salary) is neuter.',
        explanationSi: '"das Gehalt" නපුංසක ලිංග පදයකි.'
      },
      {
        id: 'a2c7_q6', type: 'sentence',
        promptDe: 'Welcher Satz passt in ein formelles Bewerbungsschreiben?',
        promptEn: 'Pick the correct formal closing sentence for an application.',
        promptSi: 'විධිමත් රැකියා අයදුම්පතකට සුදුසු නිවැරදි වාක්‍යය තෝරන්න.',
        options: [
          'Über eine Einladung zum Gespräch freue ich mich sehr.',
          'Gib mir den Job, ich warte!',
          'Schick mir eine SMS am Abend.',
          'Ich will viel Urlaub und wenig Arbeit.'
        ],
        correctAnswer: 'Über eine Einladung zum Gespräch freue ich mich sehr.',
        explanationEn: 'Formal, polite, and idiomatic German application phrasing.',
        explanationSi: '"Über eine Einladung zum Gespräch freue ich mich sehr." යනු නිවැරදි විධිමත් ප්‍රකාශයයි.'
      },
      {
        id: 'a2c7_q7', type: 'fill',
        promptDe: 'Gestern habe ich meinen neuen Arbeitsvertrag ___.',
        promptEn: 'Complete the Perfekt past participle for "unterschreiben".',
        promptSi: '"unterschreiben" (අත්සන් කරනවා) යන්නෙහි අතීත කෘදන්තය තෝරන්න.',
        options: ['unterschrieben', 'geunterschrieben', 'unterschreibt', 'unterschreibte'],
        correctAnswer: 'unterschrieben',
        explanationEn: 'Verbs with inseparable prefix "unter-" do NOT take "ge-": unterschrieben.',
        explanationSi: 'වෙන් නොවන උපසර්ග ඇති "unterschreiben" හි Perfekt රූපය "unterschrieben" වේ ("ge-" නැත).'
      },
      {
        id: 'a2c7_q8', type: 'listening',
        promptDe: 'Hören Sie das Bürogespräch. Warum ruft Jonas an?',
        promptEn: 'Listen: Why is Jonas calling his boss?',
        promptSi: 'සංවාදයට සවන් දෙන්න. ජොනාස් කාර්යාලයට අමතන්නේ ඇයි?',
        dialogueLines: [
          { speaker: 'A', text: 'Hallo Frau Klein, hier spricht Jonas. Ich habe hohes Fieber und kann heute nicht ins Büro kommen.' },
          { speaker: 'B', text: 'Oh je, gute Besserung Jonas! Bitte schicken Sie die Krankmeldung bis morgen.' }
        ],
        options: ['Er ist krank und bleibt zu Hause', 'Er möchte Urlaub buchen', 'Er kommt zehn Minuten später', 'Er kündigt seinen Vertrag'],
        correctAnswer: 'Er ist krank und bleibt zu Hause',
        explanationEn: 'Jonas has a high fever and calls in sick.',
        explanationSi: 'ජොනාස්ට තද උණ ඇති බැවින් ඔහු අසනීප නිවාඩු දන්වයි.'
      },
      {
        id: 'a2c7_q9', type: 'choice',
        promptDe: 'Was ist ein „Praktikum“?',
        promptEn: 'What is a "Praktikum"?',
        promptSi: '"Praktikum" යනු කුමක්ද?',
        options: ['An internship', 'A bonus payment', 'A resignation letter', 'A business trip'],
        correctAnswer: 'An internship',
        explanationEn: '"das Praktikum" = internship / work placement.',
        explanationSi: '"Praktikum" යනු රැකියා පුහුණු පත්වීමකි (Internship).'
      },
      {
        id: 'a2c7_q10', type: 'article',
        promptDe: 'Welcher Artikel passt zu „Vorstellungsgespräch“?',
        promptEn: 'Select the article for "Vorstellungsgespräch".',
        promptSi: '"Vorstellungsgespräch" සඳහා Article එක තෝරන්න.',
        options: ['der', 'die', 'das'],
        correctAnswer: 'das',
        explanationEn: 'das Gespräch -> das Vorstellungsgespräch (neuter).',
        explanationSi: '"das Gespräch" නපුංසක ලිංග බැවින් "das Vorstellungsgespräch" වේ.'
      },
      {
        id: 'a2c7_q11', type: 'fill',
        promptDe: 'Jeder Mitarbeiter bekommt im Jahr 26 Tage ___.',
        promptEn: 'Fill in the missing work word.',
        promptSi: 'හිස්තැනට ගැළපෙන වචනය තෝරන්න.',
        options: ['Urlaub', 'Gehalt', 'Lebenslauf', 'Praktikum'],
        correctAnswer: 'Urlaub',
        explanationEn: '"26 Tage Urlaub" = 26 days of paid leave.',
        explanationSi: '"26 Tage Urlaub" යනු වාර්ෂික නිවාඩු දින 26 කි.'
      },
      {
        id: 'a2c7_q12', type: 'sentence',
        promptDe: 'Welcher Satz ist grammatikalisch richtig (Nebensatz mit „dass“)?',
        promptEn: 'Choose the grammatically correct "dass" clause.',
        promptSi: '"dass" යොදා නිවැරදිව සෑදූ වාක්‍යය තෝරන්න.',
        options: [
          'Ich hoffe, dass ich diese Stelle bekomme.',
          'Ich hoffe, dass ich bekomme diese Stelle.',
          'Ich hoffe, dass bekomme ich diese Stelle.',
          'Ich hoffe, dass diese Stelle ich bekomme.'
        ],
        correctAnswer: 'Ich hoffe, dass ich diese Stelle bekomme.',
        explanationEn: 'In a "dass" subordinate clause, the verb ("bekomme") goes to the end.',
        explanationSi: '"dass" වාක්‍යයක ක්‍රියා පදය (bekomme) අවසානයට යයි.'
      }
    ]
  },

  // ==================== A2 CHAPTER 8: BANK, POST OFFICE & PUBLIC OFFICES ====================
  {
    id: 'a2-ch8',
    level: 'A2',
    order: 8,
    titleDe: 'Bank, Post & Ämter',
    titleEn: 'Bank, Post Office & Authorities',
    titleSi: 'බැංකු, තැපැල් හා රාජ්‍ය ආයතන',
    subtitleEn: 'Opening a bank account, sending parcels, registration (Anmeldung) & forms',
    subtitleSi: 'බැංකු ගිණුම් විවෘත කිරීම, පාර්සල් යැවීම, ලියාපදිංචි වීම (Anmeldung) සහ පෝරම',
    iconName: 'landmark',
    accentColor: '#FF4B4B',
    vocab: [
      { id: 'a2c8_v1', de: 'das Konto', article: 'das', plural: 'die Konten', en: 'bank account', si: 'බැංකු ගිණුම', exampleDe: 'Ich möchte ein Girokonto bei Ihrer Bank eröffnen.', exampleEn: 'I would like to open a checking account at your bank.', exampleSi: 'ඔබේ බැංකුවේ ගිණුමක් විවෘත කිරීමට මම කැමතියි.', visualTag: 'bank' },
      { id: 'a2c8_v2', de: 'die Bankkarte', article: 'die', plural: 'die Bankkarten', en: 'debit / bank card', si: 'බැංකු කාඩ්පත', exampleDe: 'Mit der Bankkarte können Sie am Automaten Geld abheben.', exampleEn: 'With the bank card you can withdraw money at the ATM.', exampleSi: 'බැංකු කාඩ්පතින් ඔබට ATM යන්ත්‍රයෙන් මුදල් ලබා ගත හැකිය.', visualTag: 'bank' },
      { id: 'a2c8_v3', de: 'überweisen', en: 'to transfer (money)', si: 'මුදල් හුවමාරු කරනවා', exampleDe: 'Ich muss heute die Miete an den Vermieter überweisen.', exampleEn: 'Today I have to transfer the rent to the landlord.', exampleSi: 'අද මම නිවාස හිමියාට කුලිය බැංකුවෙන් යැවිය යුතුය.', visualTag: 'money' },
      { id: 'a2c8_v4', de: 'abheben', en: 'to withdraw (cash)', si: 'මුදල් ආපසු ගන්නවා', exampleDe: 'Ich möchte zweihundert Euro bar abheben.', exampleEn: 'I would like to withdraw two hundred euros in cash.', exampleSi: 'මට යුරෝ දෙසීයක් අතට ගැනීමට (withdraw) අවශ්‍යයි.', visualTag: 'money' },
      { id: 'a2c8_v5', de: 'das Paket', article: 'das', plural: 'die Pakete', en: 'parcel / package', si: 'පාර්සලය', exampleDe: 'Ich möchte dieses Paket nach Sri Lanka schicken.', exampleEn: 'I would like to send this parcel to Sri Lanka.', exampleSi: 'මෙම පාර්සලය ශ්‍රී ලංකාවට යැවීමට මට අවශ්‍යයි.', visualTag: 'post' },
      { id: 'a2c8_v6', de: 'die Briefmarke', article: 'die', plural: 'die Briefmarken', en: 'postage stamp', si: 'මුද්දරය', exampleDe: 'Für einen Standardbrief brauchen Sie eine Briefmarke.', exampleEn: 'For a standard letter you need a postage stamp.', exampleSi: 'සාමාන්‍ය ලිපියක් සඳහා ඔබට මුද්දරයක් අවශ්‍ය වේ.', visualTag: 'mail' },
      { id: 'a2c8_v7', de: 'das Amt', article: 'das', plural: 'die Ämter', en: 'public office / authority', si: 'රජයේ කාර්යාලය', exampleDe: 'Am Montag habe ich einen Termin beim Bürgeramt.', exampleEn: 'On Monday I have an appointment at the citizens’ office.', exampleSi: 'සඳුදා මට නගර සභා කාර්යාලයේ (Bürgeramt) හමුවීමක් ඇත.', visualTag: 'city' },
      { id: 'a2c8_v8', de: 'die Anmeldung', article: 'die', plural: 'die Anmeldungen', en: 'registration (address/course)', si: 'ලියාපදිංචි වීම', exampleDe: 'Für die Anmeldung brauchen Sie Ihren Reisepass.', exampleEn: 'For registration you need your passport.', exampleSi: 'ලියාපදිංචි වීම සඳහා ඔබේ විදේශ ගමන් බලපත්‍රය අවශ්‍ය වේ.', visualTag: 'pass' },
      { id: 'a2c8_v9', de: 'der Reisepass', article: 'der', plural: 'die Reisepässe', en: 'passport', si: 'විදේශ ගමන් බලපත්‍රය', exampleDe: 'Mein Reisepass ist noch drei Jahre gültig.', exampleEn: 'My passport is valid for three more years.', exampleSi: 'මගේ විදේශ ගමන් බලපත්‍රය තව වසර තුනක් වලංගු වේ.', visualTag: 'pass' },
      { id: 'a2c8_v10', de: 'das Formular', article: 'das', plural: 'die Formulare', en: 'form', si: 'පෝරමය', exampleDe: 'Bitte füllen Sie dieses Formular vollständig aus.', exampleEn: 'Please fill out this form completely.', exampleSi: 'කරුණාකර මෙම පෝරමය සම්පූර්ණයෙන් පුරවන්න.', visualTag: 'book' },
      { id: 'a2c8_v11', de: 'die Unterschrift', article: 'die', plural: 'die Unterschriften', en: 'signature', si: 'අත්සන', exampleDe: 'Hier unten fehlt noch Ihre Unterschrift.', exampleEn: 'Your signature is still missing down here.', exampleSi: 'මෙතන පහළින් තවමත් ඔබේ අත්සන අඩුයි.', visualTag: 'mail' },
      { id: 'a2c8_v12', de: 'der Ausweis', article: 'der', plural: 'die Ausweise', en: 'ID card', si: 'හැඳුනුම්පත', exampleDe: 'Können Sie mir bitte Ihren Ausweis zeigen?', exampleEn: 'Could you please show me your ID card?', exampleSi: 'කරුණාකර ඔබේ හැඳුනුම්පත මට පෙන්වන්න පුළුවන්ද?', visualTag: 'pass' },
      { id: 'a2c8_v13', de: 'die Gebühr', article: 'die', plural: 'die Gebühren', en: 'fee / charge', si: 'ගාස්තුව', exampleDe: 'Für das neue Dokument zahlt man eine kleine Gebühr.', exampleEn: 'For the new document one pays a small fee.', exampleSi: 'නව ලියවිල්ල සඳහා කුඩා ගාස්තුවක් ගෙවිය යුතුය.', visualTag: 'money' },
      { id: 'a2c8_v14', de: 'der Schalter', article: 'der', plural: 'die Schalter', en: 'counter / service desk', si: 'කවුළුව', exampleDe: 'Bitte warten Sie, bis Ihre Nummer am Schalter erscheint.', exampleEn: 'Please wait until your number appears at the counter.', exampleSi: 'කවුළුවේ ඔබේ අංකය දිස්වන තුරු කරුණාකර රැඳී සිටින්න.', visualTag: 'bank' },
      { id: 'a2c8_v15', de: 'das Bargeld', article: 'das', en: 'cash', si: 'මුදල් (නෝට්ටු/කාසි)', exampleDe: 'In diesem Café kann man nur mit Bargeld zahlen.', exampleEn: 'In this café you can only pay with cash.', exampleSi: 'මෙම ආපනශාලාවේ මුදල් ගෙවිය හැක්කේ අතේ ඇති මුදලින් (Bargeld) පමණි.', visualTag: 'money' },
      { id: 'a2c8_v16', de: 'der Geldautomat', article: 'der', plural: 'die Geldautomaten', en: 'ATM / cash machine', si: 'ATM යන්ත්‍රය', exampleDe: 'Der nächste Geldautomat ist gleich um die Ecke.', exampleEn: 'The nearest ATM is right around the corner.', exampleSi: 'ළඟම ඇති ATM යන්ත්‍රය හැරෙන කෙළවරේම ඇත.', visualTag: 'bank' },
      { id: 'a2c8_v17', de: 'schicken / senden', en: 'to send', si: 'යවනවා', exampleDe: 'Ich schicke meiner Mutter eine Postkarte aus Berlin.', exampleEn: 'I am sending my mother a postcard from Berlin.', exampleSi: 'මම බර්ලින් සිට මගේ අම්මාට තැපැල් පතක් යවමි.', visualTag: 'post' },
      { id: 'a2c8_v18', de: 'wiegen', en: 'to weigh', si: 'බර කිරනවා', exampleDe: 'Der Postbeamte wiegt das Paket.', exampleEn: 'The postal clerk weighs the parcel.', exampleSi: 'තැපැල් නිලධාරියා පාර්සලයේ බර කිරයි.', visualTag: 'post' },
      { id: 'a2c8_v19', de: 'die Adresse', article: 'die', plural: 'die Adressen', en: 'address', si: 'ලිපිනය', exampleDe: 'Schreiben Sie den Absender oben links auf den Umschlag.', exampleEn: 'Write the sender at the top left on the envelope.', exampleSi: 'ලියුම් කවරයේ වම් පස ඉහළින් යවන්නාගේ ලිපිනය ලියන්න.', visualTag: 'mail' },
      { id: 'a2c8_v20', de: 'gültig', en: 'valid', si: 'වලංගු', exampleDe: 'Dieser Gutschein ist noch bis Ende des Jahres gültig.', exampleEn: 'This voucher is valid until the end of the year.', exampleSi: 'මෙම වවුචරය වසර අවසානය දක්වා වලංගු වේ.', visualTag: 'pass' },
    ],
    redemittel: [
      { id: 'a2c8_r1', de: 'Ich möchte gern ein Girokonto eröffnen.', en: 'I would like to open a checking account.', si: 'මට බැංකු ගිණුමක් විවෘත කිරීමට අවශ්‍යයි.', context: 'Bank' },
      { id: 'a2c8_r2', de: 'Welche Unterlagen brauche ich dafür?', en: 'Which documents do I need for that?', si: 'ඒ සඳහා මට කුමන ලියකියවිලි අවශ්‍ය වේද?', context: 'Amt & Bank' },
      { id: 'a2c8_r3', de: 'Ich möchte dieses Paket als Einschreiben verschicken.', en: 'I would like to send this parcel by registered mail.', si: 'මෙම පාර්සලය ලියාපදිංචි තැපෑලෙන් යැවීමට මට අවශ්‍යයි.', context: 'Post' },
      { id: 'a2c8_r4', de: 'Wie viel kostet das Porto ins Ausland?', en: 'How much is postage abroad?', si: 'විදේශයකට තැපැල් ගාස්තුව කීයද?', context: 'Post' },
      { id: 'a2c8_r5', de: 'Ich muss meine neue Adresse anmelden.', en: 'I need to register my new address.', si: 'මගේ නව ලිපිනය ලියාපදිංචි කිරීමට මට අවශ්‍යයි.', context: 'Bürgeramt' },
      { id: 'a2c8_r6', de: 'Können Sie mir zeigen, wo ich unterschreiben soll?', en: 'Can you show me where I should sign?', si: 'මම අත්සන් කළ යුතු තැන මට පෙන්වන්න පුළුවන්ද?', context: 'Formular' },
      { id: 'a2c8_r7', de: 'Ich habe meine Bankkarte verloren und muss sie sperren lassen.', en: 'I lost my bank card and have to block it.', si: 'මගේ බැංකු කාඩ්පත නැති වී ඇති අතර එය අවහිර (block) කළ යුතුය.', context: 'Notfall Bank' },
      { id: 'a2c8_r8', de: 'Kann ich hier auch mit Karte bezahlen?', en: 'Can I also pay by card here?', si: 'මට මෙහිදී කාඩ්පතින් ගෙවිය හැකිද?', context: 'Zahlung' },
      { id: 'a2c8_r9', de: 'Hier ist mein Reisepass und die Meldebestätigung.', en: 'Here is my passport and the registration certificate.', si: 'මෙන්න මගේ විදේශ ගමන් බලපත්‍රය සහ පදිංචි ලියාපදිංචි සහතිකය.', context: 'Amt' },
      { id: 'a2c8_r10', de: 'Wann bekomme ich die neue PIN per Post?', en: 'When will I receive the new PIN by mail?', si: 'තැපෑලෙන් නව PIN අංකය මට ලැබෙන්නේ කවදාද?', context: 'Bank' },
    ],
    quizzes: [
      {
        id: 'a2c8_q1', type: 'article',
        promptDe: 'Welcher Artikel gehört zu „Konto“?',
        promptEn: 'Choose the article for "Konto".',
        promptSi: '"Konto" (බැංකු ගිණුම) සඳහා නිවැරදි Article එක තෝරන්න.',
        options: ['der', 'die', 'das'],
        correctAnswer: 'das',
        explanationEn: '"das Konto" (plural: die Konten) is neuter.',
        explanationSi: '"das Konto" නපුංසක ලිංග පදයකි.'
      },
      {
        id: 'a2c8_q2', type: 'choice',
        promptDe: 'Was macht man am Geldautomaten?',
        promptEn: 'What do you do at an ATM (Geldautomat)?',
        promptSi: 'ATM යන්ත්‍රයෙන් ඔබ කරන්නේ කුමක්ද?',
        options: ['Geld abheben', 'Briefmarken kaufen', 'Einen Reisepass abholen', 'Pakete wiegen'],
        correctAnswer: 'Geld abheben',
        explanationEn: '"Geld abheben" = to withdraw money.',
        explanationSi: 'ATM යන්ත්‍රයෙන් මුදල් ආපසු ගැනීම (Geld abheben) සිදු කරයි.'
      },
      {
        id: 'a2c8_q3', type: 'listening',
        promptDe: 'Hören Sie das Gespräch auf der Post. Was möchte der Kunde?',
        promptEn: 'Listen: What does the customer at the post office want?',
        promptSi: 'තැපැල් කාර්යාලයේ සංවාදයට සවන් දෙන්න. පාරිභෝගිකයාට අවශ්‍ය කුමක්ද?',
        dialogueLines: [
          { speaker: 'A', text: 'Guten Tag! Ich möchte dieses Päckchen nach Kandy schicken. Was kostet das?' },
          { speaker: 'B', text: 'Moment, ich wiege es... Es wiegt ein Kilo. Das kostet sechzehn Euro.' }
        ],
        options: ['Ein Päckchen verschicken', 'Ein Konto eröffnen', 'Seine Adresse anmelden', 'Bargeld abheben'],
        correctAnswer: 'Ein Päckchen verschicken',
        explanationEn: 'He wants to send a small parcel ("Päckchen") to Kandy for 16 euros.',
        explanationSi: 'ඔහුට මහනුවරට පාර්සලයක් යැවීමට අවශ්‍ය වේ.'
      },
      {
        id: 'a2c8_q4', type: 'fill',
        promptDe: 'Bitte füllen Sie das Formular ___ und unterschreiben Sie unten.',
        promptEn: 'Choose the missing separable prefix for "ausfüllen".',
        promptSi: '"පෝරමය පුරවන්න" යන අර්ථය සඳහා නිවැරදි කොටස තෝරන්න.',
        options: ['aus', 'ab', 'mit', 'zu'],
        correctAnswer: 'aus',
        explanationEn: '"ausfüllen" = to fill out a form ("Füllen Sie ... aus").',
        explanationSi: 'පෝරමයක් පිරවීමට "ausfüllen" යෙදේ.'
      },
      {
        id: 'a2c8_q5', type: 'article',
        promptDe: 'Welcher Artikel passt zu „Reisepass“?',
        promptEn: 'Select the article for "Reisepass".',
        promptSi: '"Reisepass" සඳහා Article එක කුමක්ද?',
        options: ['der', 'die', 'das'],
        correctAnswer: 'der',
        explanationEn: 'der Pass -> der Reisepass (masculine).',
        explanationSi: '"der Reisepass" පුරුෂ ලිංග නාම පදයකි.'
      },
      {
        id: 'a2c8_q6', type: 'choice',
        promptDe: 'Was braucht man auf einem Briefumschlag, damit der Brief ankommt?',
        promptEn: 'What do you put on an envelope to mail a letter?',
        promptSi: 'ලිපියක් තැපැල් කිරීමේදී ලියුම් කවරය මත ඇලවිය යුත්තේ කුමක්ද?',
        options: ['eine Briefmarke', 'eine Bankkarte', 'ein Formular', 'ein Gehalt'],
        correctAnswer: 'eine Briefmarke',
        explanationEn: '"die Briefmarke" = postage stamp.',
        explanationSi: 'ලියුම් කවරය මත ඇලවිය යුත්තේ මුද්දරයක් ("eine Briefmarke") ය.'
      },
      {
        id: 'a2c8_q7', type: 'sentence',
        promptDe: 'Welcher Satz ist richtig (Indirekte Frage mit „ob“)?',
        promptEn: 'Pick the correct indirect yes/no question with "ob".',
        promptSi: '"ob" (ද යන්න) භාවිතයෙන් සෑදූ නිවැරදි වාක්‍යය තෝරන්න.',
        options: [
          'Können Sie mir sagen, ob die Post geöffnet ist?',
          'Können Sie mir sagen, ob ist die Post geöffnet?',
          'Können Sie mir sagen, ob die Post ist geöffnet?',
          'Ob die Post geöffnet ist, können Sie sagen?'
        ],
        correctAnswer: 'Können Sie mir sagen, ob die Post geöffnet ist?',
        explanationEn: 'In indirect questions with "ob", the conjugated verb ("ist") goes to the end.',
        explanationSi: '"ob" අනු වාක්‍යයේ ක්‍රියා පදය (ist) අවසානයට යයි.'
      },
      {
        id: 'a2c8_q8', type: 'listening',
        promptDe: 'Hören Sie die Info am Bürgeramt. Was fehlt im Antrag?',
        promptEn: 'Listen: What is missing on the registration form?',
        promptSi: 'නිලධාරිනියගේ ප්‍රකාශයට සවන් දෙන්න. අයදුම්පතේ අඩු වී ඇත්තේ කුමක්ද?',
        audioText: 'Ihr Reisepass und die Wohnungsgeberbestätigung sind dabei. Aber hier unten auf Seite zwei fehlt noch Ihre Unterschrift.',
        options: ['Die Unterschrift', 'Der Reisepass', 'Die Briefmarke', 'Die Bankkarte'],
        correctAnswer: 'Die Unterschrift',
        explanationEn: 'The clerk says: "fehlt noch Ihre Unterschrift" (your signature is missing).',
        explanationSi: 'දෙවන පිටුවේ පහළින් අත්සන (Unterschrift) අඩු බව ඇය පවසයි.'
      },
      {
        id: 'a2c8_q9', type: 'fill',
        promptDe: 'Ich muss jeden Monat die Miete an meine Vermieterin ___.',
        promptEn: 'Choose the verb meaning "to transfer money".',
        promptSi: 'මුදල් බැංකුව හරහා යැවීම යන අර්ථය දෙන ක්‍රියා පදය තෝරන්න.',
        options: ['überweisen', 'abheben', 'wiegen', 'gratulieren'],
        correctAnswer: 'überweisen',
        explanationEn: '"überweisen" = to transfer money via bank.',
        explanationSi: 'බැංකු ගිණුමකින් මුදල් හුවමාරු කිරීම "überweisen" වේ.'
      },
      {
        id: 'a2c8_q10', type: 'article',
        promptDe: 'Welcher Artikel gehört zu „Paket“?',
        promptEn: 'Select the article for "Paket".',
        promptSi: '"Paket" (පාර්සලය) සඳහා Article එක කුමක්ද?',
        options: ['der', 'die', 'das'],
        correctAnswer: 'das',
        explanationEn: '"das Paket" (parcel) is neuter.',
        explanationSi: '"das Paket" නපුංසක ලිංග නාම පදයකි.'
      },
      {
        id: 'a2c8_q11', type: 'choice',
        promptDe: 'Sie ziehen in eine neue Wohnung in Berlin. Wohin müssen Sie gehen?',
        promptEn: 'After moving into a new apartment in Germany, where must you register?',
        promptSi: 'ඔබ නව නිවසක පදිංචියට ගිය පසු ලිපිනය ලියාපදිංචි කිරීමට යා යුත්තේ කොතැනටද?',
        options: ['Zum Bürgeramt', 'Zum Bahnhof', 'In den Supermarkt', 'Ins Restaurant'],
        correctAnswer: 'Zum Bürgeramt',
        explanationEn: 'In Germany, address registration (Anmeldung) is done at the Bürgeramt / Einwohnermeldeamt.',
        explanationSi: 'ලිපිනය ලියාපදිංචි කිරීම (Anmeldung) සිදු කරන්නේ "Bürgeramt" හිදීය.'
      },
      {
        id: 'a2c8_q12', type: 'sentence',
        promptDe: 'Ergänzen Sie höflich: „Darf ich fragen, ___ der Schalter 3 geöffnet ist?“',
        promptEn: 'Choose the right word for an indirect question ("whether").',
        promptSi: '"කවුළු අංක 3 විවෘතදැයි ඇසිය හැකිද?" යන්න සඳහා නිවැරදි වචනය තෝරන්න.',
        options: ['ob', 'weil', 'dass', 'und'],
        correctAnswer: 'ob',
        explanationEn: 'Use "ob" (whether/if) for indirect yes/no questions.',
        explanationSi: 'ඔව්/නැහැ ප්‍රශ්න වක්‍රාකාරයෙන් ඇසීමට "ob" යෙදේ.'
      }
    ]
  }
];
