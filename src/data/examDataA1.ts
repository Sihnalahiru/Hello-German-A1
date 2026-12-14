import { GoetheExamSet } from '../types';

export const A1_EXAM_SETS: GoetheExamSet[] = [
  // ==================== A1 MODELLTEST 1 (OFFIZIELLER GOETHE-MODELLSATZ) ====================
  {
    id: 'a1-modelltest-1',
    level: 'A1',
    modelltestNumber: 1,
    titel: 'Goethe-Zertifikat A1 · Start Deutsch 1 — Modelltest 1',
    untertitel: 'Offizieller Modellsatz mit Original-Audioaufnahmen & Bildaufgaben',
    hoerenMinutes: 20,
    lesenMinutes: 25,
    schreibenMinutes: 20,
    sprechenMinutes: 15,
    hoerenQuestions: [
      // TEIL 1 (6 Aufgaben, 2x hören, mit Original-Audio & Bildern)
      {
        id: 'a1m1_h1', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 1', maxPlays: 2,
        frage: 'Was kostet der Pullover?',
        audioFile: 'audio1_1.mp4',
        dialogue: [
          { speaker: 'A', text: 'Entschuldigen Sie, was kostet dieser Pullover jetzt? Da steht dreißig Prozent billiger.' },
          { speaker: 'B', text: 'Einen Moment bitte ... Neunzehn Euro fünfundneunzig.' },
          { speaker: 'A', text: 'Neunzehn Euro fünfundneunzig? Gut, den nehme ich.' }
        ],
        optionImages: ['SD1_Mod_HV1_1a.gif', 'SD1_Mod_HV1_1b.gif', 'SD1_Mod_HV1_1c.gif'],
        options: ['a) Dreißig Euro (30,00 €)', 'b) Fünfundneunzig Euro (95,00 €)', 'c) Neunzehn Euro fünfundneunzig Cent (19,95 €)'],
        correctIndex: 2,
        erklaerung: 'Im Gespräch bestätigt die Verkäuferin den reduzierten Preis: „Neunzehn Euro fünfundneunzig“ (19,95 €).'
      },
      {
        id: 'a1m1_h2', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 2', maxPlays: 2,
        frage: 'Wie spät ist es?',
        audioFile: 'audio1_2.mp4',
        dialogue: [
          { speaker: 'A', text: 'Ach, entschuldigen Sie bitte. Haben Sie eine Uhr? Wie spät ist es bitte?' },
          { speaker: 'B', text: 'Ja – jetzt ist es gleich fünf Uhr.' },
          { speaker: 'A', text: 'Was, schon fünf? Vielen Dank!' }
        ],
        optionImages: ['SD1_Mod_HV1_2a.gif', 'SD1_Mod_HV1_2b.gif', 'SD1_Mod_HV1_2c.gif'],
        options: ['a) 15 Uhr.', 'b) Gleich 5 Uhr.', 'c) Halb 5 Uhr.'],
        correctIndex: 1,
        erklaerung: 'Der Mann antwortet: „Jetzt ist es gleich fünf Uhr.“ Die Uhr b zeigt kurz vor 5 Uhr.'
      },
      {
        id: 'a1m1_h3', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 3', maxPlays: 2,
        frage: 'Was isst die Frau im Restaurant?',
        audioFile: 'audio1_3.mp4',
        dialogue: [
          { speaker: 'A', text: 'Was möchten Sie essen? Ich kann Ihnen die Bratwurst empfehlen.' },
          { speaker: 'B', text: 'Nein, danke. Ich esse kein Fleisch.' },
          { speaker: 'A', text: 'Dann vielleicht Fisch?' },
          { speaker: 'B', text: 'Fisch? Nein ...' },
          { speaker: 'A', text: 'Oder Pommes?' },
          { speaker: 'B', text: 'Tja, dann wohl die Pommes.' }
        ],
        optionImages: ['SD1_Mod_HV1_3a.gif', 'SD1_Mod_HV1_3b.gif', 'SD1_Mod_HV1_3c.gif'],
        options: ['a) Pommes.', 'b) Fisch.', 'c) Wurst.'],
        correctIndex: 0,
        erklaerung: 'Die Frau isst kein Fleisch und möchte keinen Fisch. Sie entscheidet sich für Pommes.'
      },
      {
        id: 'a1m1_h4', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 4', maxPlays: 2,
        frage: 'In welche Klasse geht Frau Hegers Sohn?',
        audioFile: 'audio1_4.mp4',
        dialogue: [
          { speaker: 'A', text: 'Haben Sie Kinder, Frau Heger?' },
          { speaker: 'B', text: 'Ja, einen Sohn.' },
          { speaker: 'A', text: 'Und wie alt ist er?' },
          { speaker: 'B', text: 'Neun Jahre ... seit gestern.' },
          { speaker: 'A', text: 'Ah, dann geht er ja schon zur Schule?' },
          { speaker: 'B', text: 'Ja klar, schon in die dritte Klasse.' }
        ],
        optionImages: ['SD1_Mod_HV1_4a.gif', 'SD1_Mod_HV1_4b.gif', 'SD1_Mod_HV1_4c.gif'],
        options: ['a) In die neunte Klasse.', 'b) In die dritte Klasse.', 'c) In die vierte Klasse.'],
        correctIndex: 1,
        erklaerung: 'Der Sohn ist neun Jahre alt und geht in die dritte Klasse.'
      },
      {
        id: 'a1m1_h5', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 5', maxPlays: 2,
        frage: 'Wie kommt die Frau in den 2. Stock?',
        audioFile: 'audio1_5.mp4',
        dialogue: [
          { speaker: 'A', text: 'Ach, entschuldigen Sie, wie komme ich denn hier in den zweiten Stock? Die Rolltreppe da vorn ist kaputt.' },
          { speaker: 'B', text: 'Da gehen Sie hier rechts um die Ecke und nehmen den Aufzug.' },
          { speaker: 'A', text: 'Um die Ecke rechts. Danke.' }
        ],
        optionImages: ['SD1_Mod_HV1_5a.gif', 'SD1_Mod_HV1_5b.gif', 'SD1_Mod_HV1_5c.gif'],
        options: ['a) Mit dem Aufzug.', 'b) Auf der Treppe um die Ecke.', 'c) Mit der Rolltreppe.'],
        correctIndex: 0,
        erklaerung: 'Die Rolltreppe ist kaputt, deshalb soll sie rechts um die Ecke gehen und den Aufzug nehmen.'
      },
      {
        id: 'a1m1_h6', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 6', maxPlays: 2,
        frage: 'Wohin fährt Herr Albers?',
        audioFile: 'audio1_6.mp4',
        dialogue: [
          { speaker: 'A', text: 'Guten Morgen, Herr Albers. So früh schon bei der Arbeit?' },
          { speaker: 'B', text: 'Ja, ich habe noch viel zu tun. Morgen fahre ich doch für drei Wochen weg.' },
          { speaker: 'A', text: 'Wohin fahren Sie denn?' },
          { speaker: 'B', text: 'Zu meinen Verwandten nach Polen.' }
        ],
        optionImages: ['SD1_Mod_HV1_6a.gif', 'SD1_Mod_HV1_6b.gif', 'SD1_Mod_HV1_6c.gif'],
        options: ['a) In Urlaub ans Meer.', 'b) Zur Arbeit.', 'c) Zur Familie.'],
        correctIndex: 2,
        erklaerung: 'Herr Albers fährt drei Wochen zu seinen Verwandten nach Polen (= zur Familie).'
      },
      // TEIL 2 (4 Aufgaben, 1x hören)
      {
        id: 'a1m1_h7', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 7', maxPlays: 1,
        situation: 'Sie sind im Kaufhaus und hören folgende Durchsage:',
        frage: 'Die Kunden sollen die Weihnachtsfeier besuchen.',
        audioFile: 'audio2_1.mp4',
        dialogue: [
          { speaker: 'A', text: 'Liebe Kunden, zu Weihnachten bieten wir Ihnen Superpreise an: erstklassiger italienischer Weißwein für 12 Euro 78 oder argentinischer Rotwein für 9 Euro 68. Besuchen Sie uns im dritten Stock. Frohe Weihnachten.' }
        ],
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Falsch: Die Durchsage informiert über Weinpreise im 3. Stock, nicht über eine Weihnachtsfeier.'
      },
      {
        id: 'a1m1_h8', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 8', maxPlays: 1,
        situation: 'Sie fahren in einem Reisebus und hören folgende Information:',
        frage: 'Die Fahrgäste sollen sich im Restaurant treffen.',
        audioFile: 'audio2_2.mp4',
        dialogue: [
          { speaker: 'A', text: 'Liebe Fahrgäste, wir machen jetzt eine Pause von zwanzig Minuten. Sie können im Restaurant nebenan etwas essen oder trinken. Danach treffen wir uns alle wieder hier am Bus.' }
        ],
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Falsch: Nach der Pause treffen sich die Fahrgäste wieder am Bus, nicht im Restaurant.'
      },
      {
        id: 'a1m1_h9', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 9', maxPlays: 1,
        situation: 'Sie sind im Zug und hören folgende Information:',
        frage: 'Die Fahrgäste sollen im Zug bleiben.',
        audioFile: 'audio2_3.mp4',
        dialogue: [
          { speaker: 'A', text: 'Meine Damen und Herren, wir müssen hier außerplanmäßig halten. Bitte steigen Sie nicht aus und bleiben Sie im Zug. Wir fahren in wenigen Minuten weiter.' }
        ],
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Richtig: Der Zug hält nur kurz; die Ansage bittet ausdrücklich: „Bleiben Sie im Zug.“'
      },
      {
        id: 'a1m1_h10', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 10', maxPlays: 1,
        situation: 'Sie sind am Flughafen und hören folgende Durchsage:',
        frage: 'Der Herr soll sofort zum Schalter kommen.',
        audioFile: 'audio2_4.mp4',
        dialogue: [
          { speaker: 'A', text: 'Achtung, eine Durchsage für Fluggast Herrn Müller: Bitte kommen Sie sofort zum Lufthansa-Schalter!' }
        ],
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Richtig: Der Fluggast wird gebeten, sofort zum Lufthansa-Schalter zu kommen.'
      },
      // TEIL 3 (5 Aufgaben, 2x hören)
      {
        id: 'a1m1_h11', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 11', maxPlays: 2,
        frage: 'Die Nummer ist:',
        audioFile: 'audio3_1.mp4',
        dialogue: [
          { speaker: 'B', text: 'Die gewünschte Nummer finden Sie unter der Auskunft elf acht dreiunddreißig. Ich wiederhole: elf, acht, dreiunddreißig.' }
        ],
        options: ['a) 11833', 'b) 11883', 'c) 12833'],
        correctIndex: 0,
        erklaerung: 'Die angesagte Auskunftsnummer lautet 11-8-33 (11833).'
      },
      {
        id: 'a1m1_h12', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 12', maxPlays: 2,
        frage: 'Wo genau treffen sich die Männer?',
        audioFile: 'audio3_2.mp4',
        dialogue: [
          { speaker: 'A', text: 'Hallo Jan, hier ist Boris. Ich bin jetzt am Bahnhof. Wir treffen uns aber besser nicht am Zug, ich warte direkt an der Information auf dich.' }
        ],
        options: ['a) Am Zug.', 'b) Am Bahnhof.', 'c) An der Information.'],
        correctIndex: 2,
        erklaerung: 'Boris wartet direkt an der Information im Bahnhof.'
      },
      {
        id: 'a1m1_h13', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 13', maxPlays: 2,
        frage: 'Wie lange will der Mann noch warten?',
        audioFile: 'audio3_3.mp4',
        dialogue: [
          { speaker: 'A', text: 'Mensch Jan, hier noch mal Boris. Wo bist du denn? Ich warte schon über zwanzig Minuten auf dich. Zehn Minuten Zeit hast du noch, bis zwei, dann nehme ich ein Taxi.' }
        ],
        options: ['a) 20 Minuten.', 'b) 2 Minuten.', 'c) 10 Minuten.'],
        correctIndex: 2,
        erklaerung: 'Er wartet bereits 20 Minuten, gibt seinem Freund aber noch zehn Minuten Zeit.'
      },
      {
        id: 'a1m1_h14', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 14', maxPlays: 2,
        frage: 'An welchem Tag will die Frau kommen?',
        audioFile: 'audio3_4.mp4',
        dialogue: [
          { speaker: 'B', text: 'Guten Tag, hier Rogalla. Wir können am Samstag leider nicht zu Ihnen kommen. Am Sonntag haben wir aber Zeit. Rufen Sie uns doch bitte zurück.' }
        ],
        options: ['a) Am Montag.', 'b) Am Sonntag.', 'c) Am Samstag.'],
        correctIndex: 1,
        erklaerung: 'Am Samstag hat Frau Rogalla keine Zeit, deshalb möchte sie am Sonntag kommen.'
      },
      {
        id: 'a1m1_h15', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 15', maxPlays: 2,
        frage: 'Was ist kaputt?',
        audioFile: 'audio3_5.mp4',
        dialogue: [
          { speaker: 'A', text: 'Hallo Alex, Walter hier. Kannst du schnell mal rüberkommen? Mein Computer hat einen Fehler. Ich kann nichts drucken. Melde dich doch bitte gleich.' }
        ],
        options: ['a) Der Fernseher.', 'b) Der Computer.', 'c) Das Handy.'],
        correctIndex: 1,
        erklaerung: 'Walter sagt: „Mein Computer hat einen Fehler.“'
      }
    ],
    lesenQuestions: [
      {
        id: 'a1m1_l1', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 1',
        kontextTitel: 'Brief von Karin an Ralf',
        textPassage: 'Lieber Ralf, vielen Dank für deine E-Mail! Wie geht es dir? Am Wochenende habe ich Geburtstag und mache am Samstag eine kleine Party bei mir in der Schillerstraße 14. Wir beginnen um 19 Uhr. Kannst du kommen? Du brauchst nichts mitzubringen, ich koche für alle eine Suppe. Liebe Grüße, Karin.',
        frage: 'Karin kocht am Samstag für ihre Gäste.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Im Text steht: „ich koche für alle eine Suppe.“ Daher ist die Aussage richtig.'
      },
      {
        id: 'a1m1_l2', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 2',
        kontextTitel: 'Brief von Karin an Ralf',
        textPassage: 'Lieber Ralf, vielen Dank für deine E-Mail! Am Wochenende habe ich Geburtstag und mache am Samstag eine kleine Party. Du brauchst nichts mitzubringen.',
        frage: 'Die Gäste sollen einen Salat oder Kuchen mitbringen.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Karin schreibt ausdrücklich: „Du brauchst nichts mitzubringen.“'
      },
      {
        id: 'a1m1_l3', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 3',
        kontextTitel: 'E-Mail vom Sprachkurs',
        textPassage: 'Liebe Teilnehmer, unsere Deutschlehrerin Frau Sommer ist diese Woche leider krank. Deshalb fällt der Unterricht am Dienstagmorgen aus. Am Donnerstag findet der Kurs aber wieder ganz normal von 9:00 bis 12:15 Uhr statt. Ihr Büroteam.',
        frage: 'Am Dienstag gibt es keinen Deutschunterricht.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Der Unterricht am Dienstagmorgen fällt aus, weil Frau Sommer krank ist.'
      },
      {
        id: 'a1m1_l4', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 4',
        kontextTitel: 'Kleinanzeigen & Webseiten',
        textPassage: 'Anzeige A: www.billigfliegen-nord.de — Günstige Flugtickets nach Spanien, Italien und Griechenland. Nur im Internet buchbar!',
        textPassageB: 'Anzeige B: www.deutschebahn-service.de — Zugfahrpläne, Sitzplatzreservierungen und Wochenend-Tickets innerhalb Deutschlands.',
        frage: 'Sie möchten am Wochenende günstig mit dem Zug nach Hamburg fahren. Welche Website passt?',
        options: ['Anzeige A (billigfliegen-nord.de)', 'Anzeige B (deutschebahn-service.de)'],
        correctIndex: 1,
        erklaerung: 'Für Zugfahrpläne und Wochenend-Tickets innerhalb Deutschlands passt Anzeige B.'
      },
      {
        id: 'a1m1_l5', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 5',
        kontextTitel: 'Wohnungssuche & Freizeit',
        textPassage: 'Anzeige A: www.zimmer-frankfurt.de — Möblierte Zimmer für Studenten im Zentrum, 380 Euro warm. Sofort frei.',
        textPassageB: 'Anzeige B: www.moebel-kaufhaus.de — Neue Schreibtische, Stühle und Lampen für Ihr Büro. Lieferung frei Haus.',
        frage: 'Ihr Bruder sucht ein möbliertes Zimmer in Frankfurt. Welche Website hilft?',
        options: ['Anzeige A (zimmer-frankfurt.de)', 'Anzeige B (moebel-kaufhaus.de)'],
        correctIndex: 0,
        erklaerung: 'Anzeige A bietet möblierte Zimmer in Frankfurt an.'
      },
      {
        id: 'a1m1_l6', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 6',
        kontextTitel: 'Einkaufen & Kochen',
        textPassage: 'Anzeige A: www.frische-kueche.de — Über 500 leichte Rezepte für jeden Tag mit Bildern und Schritt-für-Schritt-Anleitung.',
        textPassageB: 'Anzeige B: www.hotel-alpenblick.de — Gemütliche Einzel- und Doppelzimmer direkt am See mit Frühstücksbuffet.',
        frage: 'Sie möchten heute Abend etwas Neues kochen und suchen Rezepte. Welche Website passt?',
        options: ['Anzeige A (frische-kueche.de)', 'Anzeige B (hotel-alpenblick.de)'],
        correctIndex: 0,
        erklaerung: 'Auf frische-kueche.de findet man über 500 Rezepte mit Anleitung.'
      },
      {
        id: 'a1m1_l7', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 7',
        kontextTitel: 'Schild an der Postfiliale',
        textPassage: 'Liebe Kunden! Wegen einer technischen Störung ist diese Postfiliale heute ab 14:00 Uhr geschlossen. Briefe können Sie weiterhin in den gelben Briefkasten vor der Tür einwerfen. Morgen öffnen wir wieder um 8:30 Uhr.',
        frage: 'Man kann heute Nachmittag ab 14 Uhr noch Pakete am Schalter abholen.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Die Postfiliale ist ab 14 Uhr geschlossen; nur der Briefkasten vor der Tür ist nutzbar.'
      },
      {
        id: 'a1m1_l8', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 8',
        kontextTitel: 'Hausordnung im Wohnhaus',
        textPassage: 'Liebe Mieter! Bitte denken Sie an die Mittagsruhe von 13:00 bis 15:00 Uhr und an die Nachtruhe ab 22:00 Uhr. In dieser Zeit bitten wir Sie, keine laute Musik zu hören und nicht staubzusaugen.',
        frage: 'Um 14:00 Uhr darf man im Haus nicht staubsaugen.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Zwischen 13:00 und 15:00 Uhr ist Mittagsruhe; in dieser Zeit soll man nicht staubsaugen.'
      },
      {
        id: 'a1m1_l9', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 9',
        kontextTitel: 'Aushang im Museum',
        textPassage: 'Eintrittspreise Stadtmuseum: Erwachsene 6,00 Euro · Kinder und Jugendliche unter 18 Jahren Eintritt frei · Studenten 3,50 Euro. Dienstags ist für alle Besucher der Eintritt kostenlos!',
        frage: 'Am Dienstag kostet der Besuch im Stadtmuseum nichts.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Laut Aushang ist der Eintritt dienstags für alle Besucher kostenlos.'
      }
    ],
    schreiben: {
      teil1Titel: 'Teil 1 · Formular ausfüllen',
      teil1Kontext: 'Ihre Freundin Eva Becker (32 Jahre, verheiratet, wohnt in Köln, Postleitzahl 50667, Hauptstraße 28) möchte im Sommer eine Busreise nach Wien machen. Sie zahlt per Überweisung und bucht ein Einzelzimmer. Ergänzen Sie die 5 fehlenden Angaben im Reiseformular.',
      formFields: [
        { id: 'f1', label: 'Vorname, Nachname', placeholder: 'z. B. Max Mustermann', sampleValue: 'Eva Becker' },
        { id: 'f2', label: 'Straße, Hausnummer', placeholder: 'Straße und Nummer eingeben', sampleValue: 'Hauptstraße 28' },
        { id: 'f3', label: 'PLZ / Wohnort', placeholder: 'Postleitzahl und Stadt', sampleValue: '50667 Köln' },
        { id: 'f4', label: 'Zimmerwunsch (Einzel- / Doppelzimmer)', placeholder: 'Einzelzimmer oder Doppelzimmer', sampleValue: 'Einzelzimmer' },
        { id: 'f5', label: 'Zahlungsart (Bar / Überweisung)', placeholder: 'Zahlungsart angeben', sampleValue: 'Überweisung' },
      ],
      teil2Titel: 'Teil 2 · Kurze E-Mail schreiben (ca. 30 Wörter)',
      teil2Aufgabe: 'Sie möchten im August nach München fahren und schreiben an das Hotel „Alpenhof“.',
      teil2Punkte: [
        'Warum schreiben Sie? (Zimmer reservieren)',
        'Wann und wie lange bleiben Sie? (Datum / Nächte)',
        'Fragen Sie nach dem Preis inklusive Frühstück.'
      ],
      minWords: 25,
      musterloesung: 'Sehr geehrte Damen und Herren,\nich möchte vom 10. bis 14. August nach München fahren und ein Einzelzimmer für vier Nächte reservieren. Was kostet das Zimmer pro Nacht inklusive Frühstück?\nMit freundlichen Grüßen\nKasun Perera'
    },
    sprechenCards: [
      {
        id: 'a1m1_sp1', teil: 1,
        titel: 'Teil 1 · Sich vorstellen',
        anweisung: 'Stellen Sie sich bitte kurz vor. Sprechen Sie zu allen sieben Stichpunkten. Danach buchstabieren Sie Ihren Nachnamen und nennen Ihre Telefonnummer.',
        stichpunkte: ['Name', 'Alter', 'Land', 'Wohnort', 'Sprachen', 'Beruf', 'Hobbys'],
        beispielAntwort: 'Hallo! Ich heiße Nimali Fernando. Ich bin 26 Jahre alt und komme aus Sri Lanka. Jetzt wohne ich in Kandy. Ich spreche Singhalesisch, Englisch und ein bisschen Deutsch. Von Beruf bin ich Krankenschwester. Meine Hobbys sind Lesen und Kochen.',
        visualTag: 'greeting'
      },
      {
        id: 'a1m1_sp2', teil: 2,
        titel: 'Teil 2 · Um Informationen bitten (Thema: Wochenende & Urlaub)',
        anweisung: 'Ziehen Sie eine Wortkarte, stellen Sie Ihrem Partner eine W-Frage oder Ja/Nein-Frage und antworten Sie danach selbst.',
        thema: 'Wochenende / Freizeit',
        stichpunkte: ['Samstag', 'Sport', 'Freunde treffen', 'Kino'],
        beispielAntwort: 'Frage: „Was machst du am Samstag? Gehst du ins Kino?“ — Antwort: „Am Samstag treffe ich zuerst meine Freunde im Café und abends gehen wir zusammen ins Kino.“',
        visualTag: 'calendar'
      },
      {
        id: 'a1m1_sp3', teil: 3,
        titel: 'Teil 3 · Bitten formulieren und darauf reagieren',
        anweisung: 'Schauen Sie sich das Bildsymbol an. Formulieren Sie eine höfliche Bitte und reagieren Sie auf die Bitte Ihres Partners.',
        thema: 'Alltagssituation: Kaffee / Fenster / Stift',
        stichpunkte: ['Bitte: „Könnten Sie mir bitte einen Stift leihen?“', 'Antwort: „Ja, gern! Hier bitte schön.“'],
        beispielAntwort: '„Entschuldigung, es ist hier ziemlich warm. Könnten Sie bitte das Fenster aufmachen?“ — „Ja natürlich, mache ich sofort!“',
        visualTag: 'coffee'
      }
    ]
  },

  // ==================== A1 MODELLTEST 2 ====================
  {
    id: 'a1-modelltest-2',
    level: 'A1',
    modelltestNumber: 2,
    titel: 'Goethe-Zertifikat A1 · Start Deutsch 1 — Modelltest 2',
    untertitel: 'Zweiter vollständiger Übungstest mit Alltagssituationen',
    hoerenMinutes: 20,
    lesenMinutes: 25,
    schreibenMinutes: 20,
    sprechenMinutes: 15,
    hoerenQuestions: [
      {
        id: 'a1m2_h1', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 1', maxPlays: 2,
        frage: 'Wann fährt der Zug nach Hamburg ab?',
        dialogue: [
          { speaker: 'A', text: 'Entschuldigung, wann fährt der nächste ICE nach Hamburg?' },
          { speaker: 'B', text: 'Normalerweise um elf Uhr zwanzig, aber heute hat er zehn Minuten Verspätung. Er fährt erst um elf Uhr dreißig auf Gleis vier.' }
        ],
        options: ['a) Um 11:10 Uhr.', 'b) Um 11:20 Uhr.', 'c) Um 11:30 Uhr.'],
        correctIndex: 2,
        erklaerung: 'Der Zug hat zehn Minuten Verspätung und fährt heute um 11:30 Uhr.'
      },
      {
        id: 'a1m2_h2', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 2', maxPlays: 2,
        frage: 'Was möchte der Mann trinken?',
        dialogue: [
          { speaker: 'A', text: 'Guten Tag, was darf es sein? Einen Kaffee oder einen grünen Tee?' },
          { speaker: 'B', text: 'Kaffee trinke ich heute nicht. Haben Sie Apfelschorle?' },
          { speaker: 'A', text: 'Tut mir leid, Apfelschorle ist aus. Aber Orangensaft haben wir frisch gepresst.' },
          { speaker: 'B', text: 'Gut, dann nehme ich ein Glas Orangensaft.' }
        ],
        options: ['a) Eine Tasse Kaffee.', 'b) Ein Glas Orangensaft.', 'c) Eine Apfelschorle.'],
        correctIndex: 1,
        erklaerung: 'Apfelschorle gibt es nicht mehr, deshalb bestellt der Mann ein Glas Orangensaft.'
      },
      {
        id: 'a1m2_h3', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 3', maxPlays: 2,
        frage: 'Welches Zimmer bucht die Dame?',
        dialogue: [
          { speaker: 'A', text: 'Hotel Stadtmitte, guten Tag!' },
          { speaker: 'B', text: 'Guten Tag! Ich brauche für das Wochenende ein Doppelzimmer mit Balkon.' },
          { speaker: 'A', text: 'Ein Zimmer mit Balkon kostet 95 Euro, ohne Balkon nur 80 Euro.' },
          { speaker: 'B', text: 'Kein Problem, ich nehme das Zimmer mit Balkon.' }
        ],
        options: ['a) Ein Einzelzimmer für 80 Euro.', 'b) Ein Doppelzimmer ohne Balkon.', 'c) Ein Doppelzimmer mit Balkon.'],
        correctIndex: 2,
        erklaerung: 'Die Dame entscheidet sich für das Doppelzimmer mit Balkon für 95 Euro.'
      },
      {
        id: 'a1m2_h4', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 4', maxPlays: 2,
        frage: 'Was macht Lukas am Sonntagnachmittag?',
        dialogue: [
          { speaker: 'A', text: 'Lukas, wollen wir am Sonntag zusammen Tennis spielen?' },
          { speaker: 'B', text: 'Am Vormittag gern! Aber um 15 Uhr besuche ich meine Großeltern zum Kaffeetrinken.' }
        ],
        options: ['a) Er besucht seine Großeltern.', 'b) Er spielt Tennis.', 'c) Er arbeitet im Büro.'],
        correctIndex: 0,
        erklaerung: 'Am Nachmittag um 15 Uhr besucht Lukas seine Großeltern.'
      },
      {
        id: 'a1m2_h5', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 5', maxPlays: 2,
        frage: 'Wo ist die Apotheke?',
        dialogue: [
          { speaker: 'A', text: 'Entschuldigen Sie, gibt es hier in der Nähe eine Apotheke?' },
          { speaker: 'B', text: 'Ja, gehen Sie geradeaus über die Ampel, direkt neben der Bäckerei.' }
        ],
        options: ['a) Links hinter dem Bahnhof.', 'b) Neben der Bäckerei.', 'c) Gegenüber vom Hotel.'],
        correctIndex: 1,
        erklaerung: 'Die Apotheke liegt direkt neben der Bäckerei nach der Ampel.'
      },
      {
        id: 'a1m2_h6', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 6', maxPlays: 2,
        frage: 'Was hat die Frau vergessen?',
        dialogue: [
          { speaker: 'A', text: 'Hast du deinen Reisepass und das Flugticket eingepackt?' },
          { speaker: 'B', text: 'Ja, beides ist in meiner Tasche. Oh nein, mein Handy liegt noch auf dem Küchentisch!' }
        ],
        options: ['a) Den Reisepass.', 'b) Das Flugticket.', 'c) Das Handy.'],
        correctIndex: 2,
        erklaerung: 'Reisepass und Ticket hat sie eingepackt, aber ihr Handy liegt noch in der Küche.'
      },
      // TEIL 2
      {
        id: 'a1m2_h7', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 7', maxPlays: 1,
        situation: 'Sie sind im Supermarkt und hören diese Durchsage:',
        frage: 'Heute sind frische Bananen besonders günstig.',
        dialogue: [{ speaker: 'A', text: 'Liebe Kunden, achten Sie heute auf unser Obstangebot: Frische Äpfel kosten nur 1 Euro 49 pro Kilo! Bananen und Orangen sind leider schon ausverkauft.' }],
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Falsch: Äpfel sind im Angebot; Bananen sind bereits ausverkauft.'
      },
      {
        id: 'a1m2_h8', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 8', maxPlays: 1,
        situation: 'Sie sind im Schwimmbad und hören diese Ansage:',
        frage: 'Das Schwimmbad schließt in 15 Minuten.',
        dialogue: [{ speaker: 'A', text: 'Liebe Badegäste, es ist jetzt 20 Uhr 45. In fünfzehn Minuten schließen wir das Bad. Bitte verlassen Sie langsam das Wasser.' }],
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Richtig: In fünfzehn Minuten wird das Schwimmbad geschlossen.'
      },
      {
        id: 'a1m2_h9', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 9', maxPlays: 1,
        situation: 'Sie warten am Bahnhof:',
        frage: 'Der Zug nach Köln fährt heute von Gleis 9.',
        dialogue: [{ speaker: 'A', text: 'Gleisänderung für den Regionalexpress nach Köln: Der Zug fährt heute nicht von Gleis neun, sondern von Gleis sieben.' }],
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Falsch: Der Zug fährt heute von Gleis 7, nicht von Gleis 9.'
      },
      {
        id: 'a1m2_h10', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 10', maxPlays: 1,
        situation: 'Sie hören eine Durchsage im Flugzeug:',
        frage: 'Nach der Landung sollen alle sitzen bleiben.',
        dialogue: [{ speaker: 'A', text: 'Meine Damen und Herren, wir landen in wenigen Minuten in Frankfurt. Bitte schnallen Sie sich an und bleiben Sie nach der Landung sitzen, bis das Flugzeug steht.' }],
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Richtig: Alle Passagiere sollen bis zum Stillstand sitzen bleiben.'
      },
      // TEIL 3
      {
        id: 'a1m2_h11', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 11', maxPlays: 2,
        frage: 'Wie lautet die neue Telefonnummer von Dr. Braun?',
        dialogue: [{ speaker: 'B', text: 'Praxis Dr. Braun. Wir haben eine neue Nummer: null drei null, vier fünf neun, sieben acht null. Ich wiederhole: 030 459 780.' }],
        options: ['a) 030 459 780', 'b) 030 495 780', 'c) 040 459 780'],
        correctIndex: 0,
        erklaerung: 'Die Praxis nennt die Nummer 030 459 780.'
      },
      {
        id: 'a1m2_h12', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 12', maxPlays: 2,
        frage: 'Wann ist die Brille von Frau Weber fertig?',
        dialogue: [{ speaker: 'A', text: 'Guten Tag Frau Weber, hier ist Optik Lehmann. Ihre neue Brille ist ab Freitagmittag ab zwölf Uhr abholbereit.' }],
        options: ['a) Am Donnerstagmorgen.', 'b) Am Freitag ab 12 Uhr.', 'c) Am Samstagabend.'],
        correctIndex: 1,
        erklaerung: 'Frau Weber kann die Brille ab Freitag um 12 Uhr abholen.'
      },
      {
        id: 'a1m2_h13', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 13', maxPlays: 2,
        frage: 'Was soll Thomas im Supermarkt noch kaufen?',
        dialogue: [{ speaker: 'B', text: 'Hallo Thomas, hier ist Mia. Milch und Brot habe ich schon gekauft. Bitte bring noch sechs Eier und Käse mit.' }],
        options: ['a) Brot und Milch.', 'b) Eier und Käse.', 'c) Fleisch und Tomaten.'],
        correctIndex: 1,
        erklaerung: 'Mia bittet Thomas, noch Eier und Käse zu kaufen.'
      },
      {
        id: 'a1m2_h14', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 14', maxPlays: 2,
        frage: 'Wie kommt man zum Kursraum 204?',
        dialogue: [{ speaker: 'A', text: 'Willkommen in der Volkshochschule. Der Deutschkurs A1 findet im zweiten Stock in Raum 204 statt. Die Treppe ist links neben dem Eingang.' }],
        options: ['a) Im Erdgeschoss.', 'b) Im ersten Stock.', 'c) Im zweiten Stock.'],
        correctIndex: 2,
        erklaerung: 'Raum 204 liegt im zweiten Stock.'
      },
      {
        id: 'a1m2_h15', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 15', maxPlays: 2,
        frage: 'Warum kommt Stefan heute später?',
        dialogue: [{ speaker: 'B', text: 'Hallo Chef, hier ist Stefan. Mein Auto springt heute Morgen nicht an. Ich nehme jetzt den Bus und bin um 9:30 Uhr im Büro.' }],
        options: ['a) Sein Auto ist kaputt.', 'b) Er hat einen Arzttermin.', 'c) Der Bus hat Verspätung.'],
        correctIndex: 0,
        erklaerung: 'Stefans Auto springt nicht an, deshalb nimmt er den Bus.'
      }
    ],
    lesenQuestions: [
      {
        id: 'a1m2_l1', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 1',
        kontextTitel: 'SMS von Paul an Lisa',
        textPassage: 'Hi Lisa, mein Deutschkurs endet heute schon um 17 Uhr. Wollen wir um 17:30 Uhr zusammen im Park spazieren gehen? Wenn es regnet, treffen wir uns einfach im Café Central. Schreib mir kurz! Paul.',
        frage: 'Paul schlägt vor, bei Regen ins Café zu gehen.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Paul schreibt: „Wenn es regnet, treffen wir uns einfach im Café Central.“'
      },
      {
        id: 'a1m2_l2', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 2',
        kontextTitel: 'Einladung zum Abendessen',
        textPassage: 'Liebe Nachbarn, wir wohnen seit Montag hier im 3. Stock und möchten Sie am Freitag um 19 Uhr zu einem kleinen Abendessen einladen. Kinder sind auch herzlich willkommen! Familie Novak.',
        frage: 'Familie Novak wohnt schon viele Jahre in dem Haus.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Sie wohnen erst seit Montag in der Wohnung.'
      },
      {
        id: 'a1m2_l3', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 3',
        kontextTitel: 'Einladung zum Abendessen',
        textPassage: 'Liebe Nachbarn, wir möchten Sie am Freitag um 19 Uhr zu einem kleinen Abendessen einladen. Kinder sind auch herzlich willkommen!',
        frage: 'Nachbarn können ihre Kinder zur Einladung mitbringen.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Im Text steht: „Kinder sind auch herzlich willkommen!“'
      },
      {
        id: 'a1m2_l4', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 4',
        kontextTitel: 'Sprachschule oder Fahrradladen?',
        textPassage: 'Anzeige A: www.radprofi-berlin.de — Neue und gebrauchte Fahrräder ab 120 Euro. Reparaturen innerhalb von 24 Stunden!',
        textPassageB: 'Anzeige B: www.deutsch-lernen-jetzt.de — Intensive Abendkurse A1 bis B2, kleine Gruppen, erfahrene Lehrer.',
        frage: 'Ihr Fahrrad ist kaputt und muss schnell repariert werden. Wohin klicken Sie?',
        options: ['Anzeige A (radprofi-berlin.de)', 'Anzeige B (deutsch-lernen-jetzt.de)'],
        correctIndex: 0,
        erklaerung: 'Radprofi Berlin bietet Fahrradreparaturen innerhalb von 24 Stunden an.'
      },
      {
        id: 'a1m2_l5', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 5',
        kontextTitel: 'Arztpraxis oder Restaurant?',
        textPassage: 'Anzeige A: www.zahnarzt-mitte.de — Moderne Zahnarztpraxis. Termine online buchen. Auch samstags geöffnet.',
        textPassageB: 'Anzeige B: www.pizza-bella-roma.de — Frische Pizza und Pasta direkt nach Hause geliefert. Ab 15 Euro kostenlose Lieferung.',
        frage: 'Sie haben Zahnschmerzen und brauchen am Samstag einen Termin. Welche Seite passt?',
        options: ['Anzeige A (zahnarzt-mitte.de)', 'Anzeige B (pizza-bella-roma.de)'],
        correctIndex: 0,
        erklaerung: 'Anzeige A ist eine Zahnarztpraxis, die auch samstags geöffnet hat.'
      },
      {
        id: 'a1m2_l6', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 6',
        kontextTitel: 'Kino oder Bibliothek?',
        textPassage: 'Anzeige A: www.stadtbibliothek-koeln.de — Über 80.000 Bücher, Filme und Sprachlern-CDs zum Ausleihen. Für Schüler kostenlos.',
        textPassageB: 'Anzeige B: www.kino-stern.de — Alle aktuellen Kinofilme am Abend. Jeden Dienstag Kinotag für nur 6,50 Euro.',
        frage: 'Sie möchten kostenlos deutsche Bücher für die Prüfung ausleihen. Welche Seite wählen Sie?',
        options: ['Anzeige A (stadtbibliothek-koeln.de)', 'Anzeige B (kino-stern.de)'],
        correctIndex: 0,
        erklaerung: 'Die Stadtbibliothek bietet Bücher und Lernmaterialien zum Ausleihen.'
      },
      {
        id: 'a1m2_l7', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 7',
        kontextTitel: 'Schild am Parkplatz',
        textPassage: 'Parkplatz nur für Hotelgäste! Unberechtigt geparkte Fahrzeuge werden kostenpflichtig abgeschleppt.',
        frage: 'Jeder darf hier kostenlos sein Auto parken.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Der Parkplatz ist ausschließlich für Hotelgäste reserviert.'
      },
      {
        id: 'a1m2_l8', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 8',
        kontextTitel: 'Hinweis im Zug',
        textPassage: 'Fahrradmitnahme nur im ersten Wagen mit gültigem Fahrrad-Ticket erlaubt.',
        frage: 'Man darf sein Fahrrad im ersten Wagen mitnehmen, wenn man ein Ticket dafür hat.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Mit gültigem Fahrrad-Ticket ist die Mitnahme im ersten Wagen erlaubt.'
      },
      {
        id: 'a1m2_l9', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 9',
        kontextTitel: 'Aushang in der Arztpraxis',
        textPassage: 'Bitte bringen Sie bei jedem Besuch Ihre Versichertenkarte mit. Ohne Karte müssen wir eine Gebühr erheben.',
        frage: 'Patienten sollen ihre Versichertenkarte zu Hause lassen.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Man muss die Versichertenkarte bei jedem Besuch mitbringen.'
      }
    ],
    schreiben: {
      teil1Titel: 'Teil 1 · Formular ausfüllen',
      teil1Kontext: 'Ihr Freund Dilshan Perera (geboren am 14.05.1997 in Galle) meldet sich für einen A1-Intensivkurs (Montag bis Freitag, 9:00 Uhr) an der Sprachschule „Dialog“ an. Er möchte das Lehrbuch mitbestellen und bar bezahlen.',
      formFields: [
        { id: 'f1', label: 'Vor- und Familienname', placeholder: 'Name eingeben', sampleValue: 'Dilshan Perera' },
        { id: 'f2', label: 'Geburtsdatum', placeholder: 'TT.MM.JJJJ', sampleValue: '14.05.1997' },
        { id: 'f3', label: 'Kursniveau / Kursart', placeholder: 'z. B. A1 Intensivkurs', sampleValue: 'A1 Intensivkurs' },
        { id: 'f4', label: 'Kursbuch bestellen? (Ja / Nein)', placeholder: 'Ja oder Nein', sampleValue: 'Ja' },
        { id: 'f5', label: 'Zahlungsweise', placeholder: 'Bar oder Überweisung', sampleValue: 'Bar' },
      ],
      teil2Titel: 'Teil 2 · Einladung beantworten (ca. 30 Wörter)',
      teil2Aufgabe: 'Ihr Kollege Tobias lädt Sie am Samstagabend zu seiner Abschiedsfeier ein. Schreiben Sie ihm eine kurze E-Mail.',
      teil2Punkte: [
        'Bedanken Sie sich für die Einladung.',
        'Sagen Sie, ob Sie kommen können.',
        'Fragen Sie, was Sie mitbringen können.'
      ],
      minWords: 25,
      musterloesung: 'Lieber Tobias,\nvielen Dank für deine nette Einladung zur Abschiedsfeier! Am Samstagabend komme ich sehr gern vorbei. Soll ich einen Salat oder ein paar Getränke mitbringen?\nViele Grüße\nAmaya'
    },
    sprechenCards: [
      {
        id: 'a1m2_sp1', teil: 1,
        titel: 'Teil 1 · Sich vorstellen',
        anweisung: 'Stellen Sie sich Ihrem Prüfer und den anderen Teilnehmern vor.',
        stichpunkte: ['Name', 'Alter', 'Herkunftsland', 'Wohnort', 'Sprachen', 'Beruf / Studium', 'Hobbys'],
        beispielAntwort: 'Guten Tag! Ich heiße Ravindu Silva, bin 24 Jahre alt und komme aus Sri Lanka. Ich wohne in Negombo und lerne seit vier Monaten Deutsch. Ich spreche Singhalesisch, Englisch und Deutsch. Ich bin Elektriker von Beruf. In meiner Freizeit spiele ich gern Fußball.',
        visualTag: 'greeting'
      },
      {
        id: 'a1m2_sp2', teil: 2,
        titel: 'Teil 2 · Um Informationen bitten (Thema: Einkaufen & Essen)',
        anweisung: 'Formulieren Sie anhand eines Stichworts eine Frage an Ihren Gesprächspartner.',
        thema: 'Einkaufen & Essen',
        stichpunkte: ['Supermarkt', 'Obst', 'Lieblingsessen', 'Kochen'],
        beispielAntwort: 'Frage: „Kaufst du oft im Supermarkt ein und was ist dein Lieblingsessen?“ — Antwort: „Ja, ich kaufe dreimal pro Woche frisches Obst ein. Am liebsten esse ich Reis mit Curry.“',
        visualTag: 'food'
      },
      {
        id: 'a1m2_sp3', teil: 3,
        titel: 'Teil 3 · Bitten formulieren (Alltag)',
        anweisung: 'Bitten Sie Ihren Partner um etwas und reagieren Sie passend auf seine Bitte.',
        thema: 'Alltagssituation: Stadtplan / Geld / Wasser',
        stichpunkte: ['Bitte: „Haben Sie bitte ein Glas Wasser für mich?“', 'Antwort: „Natürlich, einen Moment bitte!“'],
        beispielAntwort: '„Entschuldigung, können Sie mir bitte sagen, wo der Hauptbahnhof ist?“ — „Gern! Gehen Sie hier links und dann immer geradeaus.“',
        visualTag: 'train'
      }
    ]
  },

  // ==================== A1 MODELLTEST 3 ====================
  {
    id: 'a1-modelltest-3',
    level: 'A1',
    modelltestNumber: 3,
    titel: 'Goethe-Zertifikat A1 · Start Deutsch 1 — Modelltest 3',
    untertitel: 'Zusätzlicher Intensiv-Test: Freizeit, Arzt, Wohnen & Reisen',
    hoerenMinutes: 20,
    lesenMinutes: 25,
    schreibenMinutes: 20,
    sprechenMinutes: 15,
    hoerenQuestions: [
      {
        id: 'a1m3_h1', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 1', maxPlays: 2,
        frage: 'Wann hat die Arztpraxis am Mittwoch geöffnet?',
        dialogue: [
          { speaker: 'A', text: 'Praxis Dr. Hoffmann, guten Tag. Kann ich am Mittwochnachmittag kommen?' },
          { speaker: 'B', text: 'Am Mittwochnachmittag haben wir geschlossen. Wir sind nur vormittags von 8 bis 12 Uhr für Sie da.' }
        ],
        options: ['a) Von 8 bis 12 Uhr.', 'b) Von 14 bis 18 Uhr.', 'c) Den ganzen Tag.'],
        correctIndex: 0,
        erklaerung: 'Am Mittwoch ist die Praxis nur vormittags von 8 bis 12 Uhr geöffnet.'
      },
      {
        id: 'a1m3_h2', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 2', maxPlays: 2,
        frage: 'Welche Farbe hat die neue Jacke?',
        dialogue: [
          { speaker: 'A', text: 'Schau mal, ich habe eine neue Winterjacke gekauft!' },
          { speaker: 'B', text: 'Oh, schön! Ist sie schwarz wie deine alte?' },
          { speaker: 'A', text: 'Nein, heute wollte ich einmal Grün nehmen.' }
        ],
        options: ['a) Schwarz.', 'b) Blau.', 'c) Grün.'],
        correctIndex: 2,
        erklaerung: 'Sie hat diesmal eine grüne Jacke gekauft.'
      },
      {
        id: 'a1m3_h3', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 3', maxPlays: 2,
        frage: 'Wie fährt Familie Becker in den Urlaub?',
        dialogue: [
          { speaker: 'A', text: 'Fliegt ihr im August nach Österreich?' },
          { speaker: 'B', text: 'Nein, das Flugzeug ist zu teuer. Mit dem Auto fahren wir auch nicht gern – wir nehmen den Nachtzug.' }
        ],
        options: ['a) Mit dem Flugzeug.', 'b) Mit dem Zug.', 'c) Mit dem Auto.'],
        correctIndex: 1,
        erklaerung: 'Familie Becker fährt mit dem Nachtzug nach Österreich.'
      },
      {
        id: 'a1m3_h4', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 4', maxPlays: 2,
        frage: 'Was kauft der Mann in der Bäckerei?',
        dialogue: [
          { speaker: 'A', text: 'Guten Morgen! Ein Weißbrot und zwei Käsebrötchen bitte.' },
          { speaker: 'B', text: 'Weißbrot ist heute leider aus, aber wir haben noch frisches Vollkornbrot.' },
          { speaker: 'A', text: 'Okay, dann nehme ich das Vollkornbrot und zwei Käsebrötchen.' }
        ],
        options: ['a) Weißbrot und Kuchen.', 'b) Vollkornbrot und Käsebrötchen.', 'c) Nur Kaffee.'],
        correctIndex: 1,
        erklaerung: 'Er kauft Vollkornbrot und zwei Käsebrötchen.'
      },
      {
        id: 'a1m3_h5', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 5', maxPlays: 2,
        frage: 'Wie viel kostet das Wörterbuch?',
        dialogue: [
          { speaker: 'A', text: 'Entschuldigung, wie teuer ist dieses Deutsch-Wörterbuch?' },
          { speaker: 'B', text: 'Das kleine kostet zwölf Euro fünfzig, das große zwanzig Euro.' },
          { speaker: 'A', text: 'Ich nehme das kleine für unterwegs.' }
        ],
        options: ['a) 12,50 €.', 'b) 20,00 €.', 'c) 22,50 €.'],
        correctIndex: 0,
        erklaerung: 'Er kauft das kleine Wörterbuch für 12,50 Euro.'
      },
      {
        id: 'a1m3_h6', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 6', maxPlays: 2,
        frage: 'Wann fängt das Konzert an?',
        dialogue: [
          { speaker: 'A', text: 'Der Einlass ins Konzert ist schon um 19:00 Uhr.' },
          { speaker: 'B', text: 'Und wann spielt die Band?' },
          { speaker: 'A', text: 'Das Konzert beginnt genau um 20:15 Uhr.' }
        ],
        options: ['a) Um 19:00 Uhr.', 'b) Um 20:00 Uhr.', 'c) Um 20:15 Uhr.'],
        correctIndex: 2,
        erklaerung: 'Einlass ist um 19:00 Uhr, aber das Konzert beginnt um 20:15 Uhr.'
      },
      {
        id: 'a1m3_h7', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 7', maxPlays: 1,
        situation: 'Sie sind auf dem Bahnhof und hören diese Durchsage:',
        frage: 'Der Speisewagen befindet sich in der Mitte des Zuges.',
        dialogue: [{ speaker: 'A', text: 'Willkommen im ICE nach München. Kalte Getränke und warme Speisen erhalten Sie in unserem Bordrestaurant im Wagen sechs in der Zugmitte.' }],
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Richtig: Das Bordrestaurant liegt in Wagen 6 in der Zugmitte.'
      },
      {
        id: 'a1m3_h8', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 8', maxPlays: 1,
        situation: 'Sie sind im Einkaufszentrum:',
        frage: 'Ein kleines Kind sucht seine Eltern an der Kasse 4.',
        dialogue: [{ speaker: 'A', text: 'Eine Durchsage für Frau Sommer: Ihr kleiner Sohn Tim wartet an der Information im Erdgeschoss auf Sie. Bitte kommen Sie zur Information.' }],
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Falsch: Tim wartet an der Information im Erdgeschoss, nicht an Kasse 4.'
      },
      {
        id: 'a1m3_h9', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 9', maxPlays: 1,
        situation: 'Sie hören eine Ansage im Möbelhaus:',
        frage: 'Das Restaurant schließt um 19:30 Uhr.',
        dialogue: [{ speaker: 'A', text: 'Liebe Gäste, unser Möbelhaus schließt um 20 Uhr. Unser Kundenrestaurant beendet seinen Service bereits um 19 Uhr 30.' }],
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Richtig: Das Restaurant schließt um 19:30 Uhr.'
      },
      {
        id: 'a1m3_h10', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 10', maxPlays: 1,
        situation: 'Sie sind am Flughafen:',
        frage: 'Die Passagiere nach Zürich sollen zum Ausgang A12 gehen.',
        dialogue: [{ speaker: 'A', text: 'Letzter Aufruf für alle Fluggäste nach Zürich! Bitte gehen Sie sofort zu Ausgang B12, Ihre Maschine ist abflugbereit.' }],
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Falsch: Der richtige Ausgang ist B12, nicht A12.'
      },
      {
        id: 'a1m3_h11', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 11', maxPlays: 2,
        frage: 'Wie heißt das Hotel?',
        dialogue: [{ speaker: 'B', text: 'Hallo Maria, wir haben dein Zimmer im Hotel „Sonnenblick“ gebucht, direkt am See.' }],
        options: ['a) Hotel Seeblick', 'b) Hotel Sonnenblick', 'c) Hotel Bergblick'],
        correctIndex: 1,
        erklaerung: 'Das gebuchte Hotel heißt „Sonnenblick“.'
      },
      {
        id: 'a1m3_h12', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 12', maxPlays: 2,
        frage: 'Was muss Lisa mitbringen?',
        dialogue: [{ speaker: 'A', text: 'Hallo Lisa, hier ist Tim. Für unseren Deutschkurs am Montag musst du deinen Reisepass zur Anmeldung mitbringen. Geld brauchst du noch nicht.' }],
        options: ['a) Ihren Reisepass.', 'b) Viel Bargeld.', 'c) Ein Notebook.'],
        correctIndex: 0,
        erklaerung: 'Tim sagt, Lisa muss ihren Reisepass mitbringen.'
      },
      {
        id: 'a1m3_h13', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 13', maxPlays: 2,
        frage: 'Wo hat Peter seinen Schlüssel gefunden?',
        dialogue: [{ speaker: 'B', text: 'Entwarnung, Mama! Mein Haustürschlüssel war nicht im Auto, sondern in meiner Jackentasche!' }],
        options: ['a) Im Auto.', 'b) Auf dem Tisch.', 'c) In der Jackentasche.'],
        correctIndex: 2,
        erklaerung: 'Der Schlüssel war in seiner Jackentasche.'
      },
      {
        id: 'a1m3_h14', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 14', maxPlays: 2,
        frage: 'Wie alt wird Oma heute?',
        dialogue: [{ speaker: 'A', text: 'Alles Gute zum achtzigsten Geburtstag, liebe Oma! Achtzig Jahre, das feiern wir groß!' }],
        options: ['a) 70 Jahre.', 'b) 80 Jahre.', 'c) 88 Jahre.'],
        correctIndex: 1,
        erklaerung: 'Die Oma feiert heute ihren 80. Geburtstag.'
      },
      {
        id: 'a1m3_h15', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 15', maxPlays: 2,
        frage: 'Was macht Sandra am Samstagvormittag?',
        dialogue: [{ speaker: 'B', text: 'Am Samstagvormittag muss ich leider meine Wohnung putzen. Aber ab 14 Uhr habe ich frei für einen Kaffee!' }],
        options: ['a) Sie geht einkaufen.', 'b) Sie putzt ihre Wohnung.', 'c) Sie besucht ein Museum.'],
        correctIndex: 1,
        erklaerung: 'Am Samstagvormittag putzt Sandra ihre Wohnung.'
      }
    ],
    lesenQuestions: [
      {
        id: 'a1m3_l1', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 1',
        kontextTitel: 'E-Mail von Leon',
        textPassage: 'Liebe Katrin, am Sonntag scheint endlich die Sonne! Ich möchte mit meinem Hund im Stadtpark spazieren gehen. Kommst du um 11 Uhr mit? Danach können wir zusammen ein Eis essen. Viele Grüße, Leon.',
        frage: 'Leon möchte am Sonntag mit Katrin ins Schwimmbad gehen.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Leon möchte im Stadtpark spazieren gehen und anschließend ein Eis essen.'
      },
      {
        id: 'a1m3_l2', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 2',
        kontextTitel: 'Nachricht von der Chefin',
        textPassage: 'Liebe Mitarbeiter, nächste Woche bekommen wir neue Computer fürs Büro. Deshalb arbeiten wir am Montagvormittag alle von zu Hause (Homeoffice). Ab Dienstag läuft im Büro alles wieder normal.',
        frage: 'Am Montagmorgen müssen alle Mitarbeiter ins Büro kommen.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Am Montagvormittag arbeiten alle von zu Hause.'
      },
      {
        id: 'a1m3_l3', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 3',
        kontextTitel: 'Einladung zum Sommerfest',
        textPassage: 'Hallo zusammen, am 20. Juli ab 16 Uhr feiern wir im Garten unserer Sprachschule unser Sommerfest. Es gibt Musik, Getränke und Kuchen. Eintritt frei!',
        frage: 'Der Besuch des Sommerfests kostet kein Geld.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Im Text steht: „Eintritt frei!“'
      },
      {
        id: 'a1m3_l4', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 4',
        kontextTitel: 'Wohnung oder Hotel?',
        textPassage: 'Anzeige A: www.pension-waldruh.de — Ruhige Doppelzimmer mit Frühstück für Urlauber, nur 55 Euro pro Nacht.',
        textPassageB: 'Anzeige B: www.moebel-gebraucht.de — Günstige gebrauchte Sofas, Tische und Schränke zum Selbstabholen.',
        frage: 'Sie besuchen eine Freundin in einer anderen Stadt und suchen ein günstiges Zimmer mit Frühstück.',
        options: ['Anzeige A (pension-waldruh.de)', 'Anzeige B (moebel-gebraucht.de)'],
        correctIndex: 0,
        erklaerung: 'Anzeige A vermietet ruhige Zimmer inklusive Frühstück.'
      },
      {
        id: 'a1m3_l5', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 5',
        kontextTitel: 'Sport oder Musik?',
        textPassage: 'Anzeige A: www.gitarrenstudio-bonn.de — Gitarrenunterricht für Anfänger jeden Mittwochabend.',
        textPassageB: 'Anzeige B: www.schwimmclub-rhein.de — Schwimmtraining für Kinder und Erwachsene im Hallenbad.',
        frage: 'Sie möchten abends ein Musikinstrument lernen.',
        options: ['Anzeige A (gitarrenstudio-bonn.de)', 'Anzeige B (schwimmclub-rhein.de)'],
        correctIndex: 0,
        erklaerung: 'Das Gitarrenstudio bietet Musikunterricht für Anfänger an.'
      },
      {
        id: 'a1m3_l6', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 6',
        kontextTitel: 'Schild an der Bibliothek',
        textPassage: 'Liebe Leserinnen und Leser! Essen und Trinken ist in den Lesesälen verboten. Bitte schalten Sie Ihre Mobiltelefone lautlos.',
        frage: 'Im Lesesaal darf man keinen Kuchen essen.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Essen und Trinken ist in den Lesesälen verboten.'
      },
      {
        id: 'a1m3_l7', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 7',
        kontextTitel: 'Hinweis im Bus',
        textPassage: 'Fahrscheine erhalten Sie direkt beim Fahrer oder bequem über unsere Handy-App.',
        frage: 'Man kann beim Busfahrer kein Ticket kaufen.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Man bekommt Fahrscheine direkt beim Fahrer oder per App.'
      }
    ],
    schreiben: {
      teil1Titel: 'Teil 1 · Formular ausfüllen',
      teil1Kontext: 'Ihr Kollege Ruwan Jayasinghe (Postleitzahl 80331, Sendlinger Straße 12 in München) bestellt einen neuen Internetanschluss. Er möchte den Vertrag ab dem 01.07. mit monatlicher Abbuchung vom Konto starten.',
      formFields: [
        { id: 'f1', label: 'Vorname, Familienname', placeholder: 'Name eingeben', sampleValue: 'Ruwan Jayasinghe' },
        { id: 'f2', label: 'Straße und Hausnummer', placeholder: 'Adresse', sampleValue: 'Sendlinger Straße 12' },
        { id: 'f3', label: 'PLZ / Stadt', placeholder: 'PLZ und Ort', sampleValue: '80331 München' },
        { id: 'f4', label: 'Vertragsbeginn (Datum)', placeholder: 'TT.MM.JJJJ', sampleValue: '01.07.' },
        { id: 'f5', label: 'Zahlungsart', placeholder: 'z. B. Überweisung / Abbuchung', sampleValue: 'Abbuchung vom Konto' },
      ],
      teil2Titel: 'Teil 2 · Kurze E-Mail an einen Freund (ca. 30 Wörter)',
      teil2Aufgabe: 'Sie haben gestern ein neues Handy gekauft. Schreiben Sie Ihrem Freund Lukas.',
      teil2Punkte: [
        'Welches Handy haben Sie gekauft und was hat es gekostet?',
        'Wie gefällt Ihnen die Kamera?',
        'Wann treffen wir uns diese Woche zum Kaffeetrinken?'
      ],
      minWords: 25,
      musterloesung: 'Lieber Lukas,\nich habe mir gestern ein neues Smartphone gekauft. Es war im Angebot und hat nur 240 Euro gekostet. Die Kamera macht super Fotos! Wollen wir uns am Freitag um 17 Uhr im Café treffen?\nViele Grüße\nRuwan'
    },
    sprechenCards: [
      {
        id: 'a1m3_sp1', teil: 1,
        titel: 'Teil 1 · Sich vorstellen',
        anweisung: 'Sprechen Sie zu allen sieben Stichpunkten und buchstabieren Sie Ihren Vornamen.',
        stichpunkte: ['Name', 'Alter', 'Land', 'Wohnort', 'Sprachen', 'Beruf', 'Hobbys'],
        beispielAntwort: 'Hallo! Mein Name ist Tharindu Perera. Ich bin 29 Jahre alt und komme aus Sri Lanka. Ich wohne in Kandy und spreche Singhalesisch, Englisch und Deutsch. Von Beruf bin ich Koch. In meiner Freizeit spiele ich gern Cricket.',
        visualTag: 'greeting'
      },
      {
        id: 'a1m3_sp2', teil: 2,
        titel: 'Teil 2 · Um Informationen bitten (Thema: Kleidung & Farben)',
        anweisung: 'Ziehen Sie eine Wortkarte und stellen Sie Ihrem Partner eine passende Frage.',
        thema: 'Kleidung & Einkaufen',
        stichpunkte: ['Winterjacke', 'Lieblingsfarbe', 'Schuhgröße', 'Kaufhaus'],
        beispielAntwort: '„Welche Farbe hat deine Winterjacke und wo kaufst du gern Kleidung?“ — „Meine Jacke ist dunkelblau. Ich kaufe meine Kleidung meistens im Zentrum.“',
        visualTag: 'clothing'
      },
      {
        id: 'a1m3_sp3', teil: 3,
        titel: 'Teil 3 · Bitten formulieren (Reisen & Wetter)',
        anweisung: 'Formulieren Sie eine höfliche Bitte zum Thema Wetter/Reisen.',
        thema: 'Regenschirm / Fahrkarte / Uhrzeit',
        stichpunkte: ['Bitte: „Könnten Sie mir bitte Ihren Regenschirm leihen?“', 'Reaktion: „Ja klar, hier bitte!“'],
        beispielAntwort: '„Entschuldigung, es regnet draußen stark. Kann ich bitte kurz Ihren Schirm nehmen?“ — „Ja natürlich, kein Problem!“',
        visualTag: 'rain'
      }
    ]
  },

  // ==================== A1 MODELLTEST 4 ====================
  {
    id: 'a1-modelltest-4',
    level: 'A1',
    modelltestNumber: 4,
    titel: 'Goethe-Zertifikat A1 · Start Deutsch 1 — Modelltest 4',
    untertitel: 'Prüfungstraining Spezial: Wohnen, Gesundheit, Einkaufen & Öffentliche Verkehrsmittel',
    hoerenMinutes: 20,
    lesenMinutes: 25,
    schreibenMinutes: 20,
    sprechenMinutes: 15,
    hoerenQuestions: [
      {
        id: 'a1m4_h1', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 1', maxPlays: 2,
        frage: 'Wann kommt der Zug aus Hamburg in Berlin an?',
        dialogue: [
          { speaker: 'A', text: 'Entschuldigung, hat der ICE aus Hamburg Verspätung?' },
          { speaker: 'B', text: 'Ja, leider zehn Minuten. Planmäßig wäre es 14:20 Uhr, er kommt aber erst um 14:30 Uhr auf Gleis 5 an.' }
        ],
        options: ['a) Um 14:10 Uhr.', 'b) Um 14:20 Uhr.', 'c) Um 14:30 Uhr.'],
        correctIndex: 2,
        erklaerung: 'Der ICE hat 10 Minuten Verspätung und kommt um 14:30 Uhr an.'
      },
      {
        id: 'a1m4_h2', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 2', maxPlays: 2,
        frage: 'Was soll der Patient in der Apotheke abholen?',
        dialogue: [
          { speaker: 'A', text: 'Dr. Weber sagt, ich soll heute noch etwas für meinen Husten kaufen.' },
          { speaker: 'B', text: 'Hier ist das Rezept für den Hustensaft. Tabletten brauchen Sie nicht.' }
        ],
        options: ['a) Hustensaft.', 'b) Kopfschmerztabletten.', 'c) Eine Salbe.'],
        correctIndex: 0,
        erklaerung: 'Er bekommt ein Rezept für Hustensaft, nicht für Tabletten.'
      },
      {
        id: 'a1m4_h3', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 3', maxPlays: 2,
        frage: 'Wie viel kostet die Fahrkarte mit Ermäßigung?',
        dialogue: [
          { speaker: 'A', text: 'Eine Tageskarte bitte. Ich bin Student.' },
          { speaker: 'B', text: 'Normal kostet sie acht Euro, aber mit Studentenausweis zahlen Sie nur fünf Euro fünfzig.' }
        ],
        options: ['a) 5,50 €.', 'b) 8,00 €.', 'c) 10,50 €.'],
        correctIndex: 0,
        erklaerung: 'Mit Ermäßigung für Studenten kostet die Tageskarte 5,50 Euro.'
      },
      {
        id: 'a1m4_h4', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 4', maxPlays: 2,
        frage: 'Wo treffen sich Anna und Jonas?',
        dialogue: [
          { speaker: 'A', text: 'Warten wir vor dem Kino auf dich?' },
          { speaker: 'B', text: 'Nein, es regnet draußen. Geht schon in die Bäckerei nebenan, dort trinken wir einen Tee.' }
        ],
        options: ['a) Vor dem Kino.', 'b) In der Bäckerei.', 'c) Am Bahnhof.'],
        correctIndex: 1,
        erklaerung: 'Wegen des Regens treffen sie sich in der Bäckerei neben dem Kino.'
      },
      {
        id: 'a1m4_h5', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 5', maxPlays: 2,
        frage: 'Welches Zimmer mietet Herr Perera?',
        dialogue: [
          { speaker: 'A', text: 'Möchten Sie das Zimmer zur Straße oder das ruhige Zimmer zum Garten?' },
          { speaker: 'B', text: 'Ich schlafe gern ruhig, also nehme ich das Zimmer zum Garten, auch wenn es etwas kleiner ist.' }
        ],
        options: ['a) Das große Zimmer zur Straße.', 'b) Das ruhige Zimmer zum Garten.', 'c) Eine ganze Wohnung.'],
        correctIndex: 1,
        erklaerung: 'Herr Perera wählt das ruhige Zimmer zum Garten.'
      },
      {
        id: 'a1m4_h6', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 6', maxPlays: 2,
        frage: 'Welchen Tag hat Nadia frei?',
        dialogue: [
          { speaker: 'A', text: 'Nadia, arbeiten wir am Samstag zusammen?' },
          { speaker: 'B', text: 'Am Samstag habe ich leider Dienst bis 18 Uhr, aber am Montag ist mein freier Tag!' }
        ],
        options: ['a) Am Samstag.', 'b) Am Sonntag.', 'c) Am Montag.'],
        correctIndex: 2,
        erklaerung: 'Am Samstag arbeitet Nadia, aber am Montag hat sie frei.'
      },
      {
        id: 'a1m4_h7', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 7', maxPlays: 1,
        situation: 'Sie hören eine Durchsage am Hauptbahnhof:',
        frage: 'Die S-Bahn nach Potsdam fährt heute nicht von Gleis 2, sondern von Gleis 8.',
        dialogue: [{ speaker: 'A', text: 'Achtung, eine Information für die Fahrgäste der S-Bahn Linie sieben nach Potsdam: Dieser Zug fährt heute abweichend von Gleis acht ab, nicht von Gleis zwei.' }],
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Richtig: Abweichende Abfahrt von Gleis 8 statt Gleis 2.'
      },
      {
        id: 'a1m4_h8', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 8', maxPlays: 1,
        situation: 'Sie sind im Supermarkt:',
        frage: 'Frisches Obst kostet heute nach 18 Uhr 50 Prozent weniger.',
        dialogue: [{ speaker: 'A', text: 'Liebe Kundinnen und Kunden, heute zwischen achtzehn und zwanzig Uhr erhalten Sie auf alle Backwaren fünfzig Prozent Rabatt. Obst bleibt zum Normalpreis.' }],
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Falsch: Der Rabatt gilt für Backwaren, nicht für Obst.'
      },
      {
        id: 'a1m4_h9', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 9', maxPlays: 1,
        situation: 'Sie hören eine Ansage im Museum:',
        frage: 'Im Museums-Café darf man fotografieren.',
        dialogue: [{ speaker: 'A', text: 'Bitte beachten Sie: In den Ausstellungsräumen ist das Fotografieren streng verboten. Im Café im Erdgeschoss können Sie gern Fotos machen.' }],
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Richtig: In den Ausstellungsräumen ist es verboten, im Café erlaubt.'
      },
      {
        id: 'a1m4_h10', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 10', maxPlays: 1,
        situation: 'Sie hören eine Information am Telefon:',
        frage: 'Das Bürgeramt ist auch am Samstagnachmittag geöffnet.',
        dialogue: [{ speaker: 'A', text: 'Willkommen beim Bürgeramt Mitte. Unsere Öffnungszeiten sind Montag bis Freitag von 8 bis 16 Uhr. Am Wochenende bleibt das Amt geschlossen.' }],
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Falsch: Am Wochenende bleibt das Bürgeramt geschlossen.'
      },
      {
        id: 'a1m4_h11', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 11', maxPlays: 2,
        frage: 'Wann soll Tom Frau Müller zurückrufen?',
        dialogue: [{ speaker: 'B', text: 'Hallo Tom, hier ist Sabine Müller. Ich bin noch bis 17 Uhr im Büro. Ruf mich bitte kurz vor 16:30 Uhr zurück!' }],
        options: ['a) Nach 17:00 Uhr.', 'b) Kurz vor 16:30 Uhr.', 'c) Erst morgen früh.'],
        correctIndex: 1,
        erklaerung: 'Frau Müller bittet um einen Rückruf kurz vor 16:30 Uhr.'
      },
      {
        id: 'a1m4_h12', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 12', maxPlays: 2,
        frage: 'Warum fällt der Deutschkurs heute aus?',
        dialogue: [{ speaker: 'A', text: 'Liebe Kursteilnehmer, leider ist unsere Lehrerin Frau Klein heute krank. Der Unterricht fällt aus und wird am Freitag nachgeholt.' }],
        options: ['a) Der Raum ist kaputt.', 'b) Die Lehrerin ist krank.', 'c) Es ist ein Feiertag.'],
        correctIndex: 1,
        erklaerung: 'Der Unterricht fällt aus, weil Frau Klein krank ist.'
      },
      {
        id: 'a1m4_h13', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 13', maxPlays: 2,
        frage: 'Wie soll Kasun zur neuen Wohnung fahren?',
        dialogue: [{ speaker: 'B', text: 'Kasun, nimm bitte die Straßenbahn Linie 4 bis zur Haltestelle Rathaus, dann gehst du drei Minuten zu Fuß.' }],
        options: ['a) Mit der Straßenbahn Linie 4.', 'b) Mit dem Taxi.', 'c) Mit dem Nachtbus.'],
        correctIndex: 0,
        erklaerung: 'Er soll die Straßenbahn Linie 4 bis Rathaus nehmen.'
      },
      {
        id: 'a1m4_h14', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 14', maxPlays: 2,
        frage: 'Was hat Laura im Café vergessen?',
        dialogue: [{ speaker: 'A', text: 'Hallo Laura, du hast vorhin deinen schwarzen Regenschirm hier am Tisch liegen lassen. Dein Portemonnaie hast du ja dabei.' }],
        options: ['a) Ihr Portemonnaie.', 'b) Ihren Hausschlüssel.', 'c) Ihren Regenschirm.'],
        correctIndex: 2,
        erklaerung: 'Laura hat ihren schwarzen Regenschirm im Café vergessen.'
      },
      {
        id: 'a1m4_h15', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 15', maxPlays: 2,
        frage: 'Was möchten Max und Lena am Sonntag kochen?',
        dialogue: [{ speaker: 'B', text: 'Sollen wir Pizza bestellen? Nein, ich habe frische Tomaten und Nudeln gekauft – ich koche heute Spaghetti für uns!' }],
        options: ['a) Pizza.', 'b) Spaghetti.', 'c) Suppe.'],
        correctIndex: 1,
        erklaerung: 'Sie kochen zu Hause Spaghetti mit frischen Tomaten.'
      }
    ],
    lesenQuestions: [
      {
        id: 'a1m4_l1', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 1',
        kontextTitel: 'SMS von Markus',
        textPassage: 'Hallo Nimal, unser Zug hat heute dreißig Minuten Verspätung! Wir kommen nicht um 15 Uhr, sondern erst um 15:30 Uhr am Hauptbahnhof an. Warte bitte im Café neben Gleis 1 auf uns.',
        frage: 'Markus kommt heute früher als 15 Uhr am Bahnhof an.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Wegen 30 Minuten Verspätung kommt der Zug später (um 15:30 Uhr) an.'
      },
      {
        id: 'a1m4_l2', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 2',
        kontextTitel: 'E-Mail vom Vermieter',
        textPassage: 'Sehr geehrte Mieter, am Donnerstag zwischen 9 und 12 Uhr wird die Heizung im Haus geprüft. Bitte lassen Sie unsere Techniker in Ihre Wohnung, damit sie kurz alle Heizkörper kontrollieren können.',
        frage: 'Am Donnerstagvormittag kommt ein Techniker für die Heizung.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Die Heizungsprüfung findet am Donnerstag von 9 bis 12 Uhr statt.'
      },
      {
        id: 'a1m4_l3', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 3',
        kontextTitel: 'Einladung zum Deutsch-Café',
        textPassage: 'Jeden Freitag von 17 bis 19 Uhr treffen wir uns im Stadtteilzentrum zum Deutsch-Café. Hier können Sie kostenlos Kaffee trinken und mit netten Leuten Deutsch sprechen. Keine Anmeldung nötig!',
        frage: 'Für das Deutsch-Café muss man sich vorher schriftlich anmelden.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Im Text steht: „Keine Anmeldung nötig!“'
      },
      {
        id: 'a1m4_l4', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 4',
        kontextTitel: 'Einkaufen & Service',
        textPassage: 'Website A: www.fahrrad-fit.de — Reparatur für Fahrräder in 24 Stunden, auch samstags geöffnet.',
        textPassageB: 'Website B: www.buecher-ecke.de — Deutsche Lernbücher für A1 und A2 online bestellen mit kostenloser Lieferung.',
        frage: 'Ihr Fahrrad ist kaputt und Sie brauchen schnell eine Werkstatt.',
        options: ['Website A (fahrrad-fit.de)', 'Website B (buecher-ecke.de)'],
        correctIndex: 0,
        erklaerung: 'Website A bietet schnelle Fahrradreparatur innerhalb von 24 Stunden.'
      },
      {
        id: 'a1m4_l5', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 5',
        kontextTitel: 'Wohnen & Nachbarschaft',
        textPassage: 'Website A: www.nachhilfe-plus.de — Privater Deutschunterricht für Kinder am Nachmittag.',
        textPassageB: 'Website B: www.wg-gesucht-stadt.de — Möblierte Zimmer in Wohngemeinschaften für Auszubildende und Studenten.',
        frage: 'Sie suchen ein möbliertes Zimmer in einer Wohngemeinschaft.',
        options: ['Website A (nachhilfe-plus.de)', 'Website B (wg-gesucht-stadt.de)'],
        correctIndex: 1,
        erklaerung: 'Website B vermittelt möblierte WG-Zimmer.'
      },
      {
        id: 'a1m4_l6', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 6',
        kontextTitel: 'Schild am Parkplatz',
        textPassage: 'Kundenparkplatz Supermarkt: Parken nur während des Einkaufs maximal 90 Minuten mit Parkscheibe erlaubt.',
        frage: 'Kunden dürfen hier ihr Auto den ganzen Tag parken.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Das Parken ist auf maximal 90 Minuten mit Parkscheibe begrenzt.'
      },
      {
        id: 'a1m4_l7', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 7',
        kontextTitel: 'Hinweis im Schwimmbad',
        textPassage: 'Eintritt für Kinder unter sechs Jahren frei. Schließfächer funktionieren mit einer 1-Euro-Münze (Pfand).',
        frage: 'Für ein Schließfach braucht man eine 1-Euro-Münze.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Die Schließfächer benötigen eine 1-Euro-Münze als Pfand.'
      }
    ],
    schreiben: {
      teil1Titel: 'Teil 1 · Formular ausfüllen',
      teil1Kontext: 'Ihre Bekannte Kavindi Fernando (geboren am 08.11.1999, wohnhaft in der Bahnhofstraße 24, 50667 Köln) möchte eine Monatskarte für Bus und Bahn ab dem 01.08. bestellen. Sie zahlt per Banküberweisung.',
      formFields: [
        { id: 'f1', label: 'Familienname, Vorname', placeholder: 'Name eingeben', sampleValue: 'Fernando, Kavindi' },
        { id: 'f2', label: 'Geburtsdatum', placeholder: 'TT.MM.JJJJ', sampleValue: '08.11.1999' },
        { id: 'f3', label: 'Adresse (Straße, Hausnummer)', placeholder: 'Adresse', sampleValue: 'Bahnhofstraße 24' },
        { id: 'f4', label: 'Postleitzahl / Ort', placeholder: 'PLZ / Ort', sampleValue: '50667 Köln' },
        { id: 'f5', label: 'Beginn ab / Zahlungsart', placeholder: 'Datum & Zahlung', sampleValue: '01.08. / Überweisung' },
      ],
      teil2Titel: 'Teil 2 · Kurze E-Mail schreiben (ca. 30 Wörter)',
      teil2Aufgabe: 'Sie sind leider krank und können morgen nicht in den Deutschkurs kommen. Schreiben Sie Ihrer Lehrerin Frau Becker.',
      teil2Punkte: [
        'Warum können Sie morgen nicht kommen?',
        'Wann kommen Sie wieder in den Unterricht?',
        'Fragen Sie nach den Hausaufgaben.'
      ],
      minWords: 25,
      musterloesung: 'Sehr geehrte Frau Becker,\nleider habe ich heute Fieber und Halsschmerzen und muss zum Arzt gehen. Deshalb kann ich morgen nicht in den Deutschkurs kommen. Am Donnerstag bin ich wieder gesund. Können Sie mir bitte die Hausaufgaben per E-Mail schicken?\nMit freundlichen Grüßen\nKavindi Fernando'
    },
    sprechenCards: [
      {
        id: 'a1m4_sp1', teil: 1,
        titel: 'Teil 1 · Sich vorstellen',
        anweisung: 'Stellen Sie sich kurz vor und nennen Sie auf Nachfrage Ihre Telefonnummer.',
        stichpunkte: ['Name', 'Alter', 'Land', 'Wohnort', 'Sprachen', 'Beruf', 'Hobbys'],
        beispielAntwort: 'Guten Tag! Ich heiße Kavindi Fernando, bin 26 Jahre alt und komme aus Sri Lanka. Jetzt wohne ich in Köln und spreche Singhalesisch, Englisch und ein bisschen Deutsch. Ich arbeite als Krankenschwester. In meiner Freizeit koche und lese ich gern.',
        visualTag: 'greeting'
      },
      {
        id: 'a1m4_sp2', teil: 2,
        titel: 'Teil 2 · Um Informationen bitten (Thema: Wohnen & Familie)',
        anweisung: 'Bilden Sie aus dem Stichwort eine passende Frage an Ihre Partnerin / Ihren Partner.',
        thema: 'Wohnen & Alltag',
        stichpunkte: ['Wohnung', 'Zimmer', 'Wochenende', 'Frühstück'],
        beispielAntwort: '„Wie viele Zimmer hat deine Wohnung und was isst du gern zum Frühstück?“ — „Meine Wohnung hat zwei Zimmer und einen Balkon. Zum Frühstück esse ich Brot mit Käse und trinke Tee.“',
        visualTag: 'home'
      },
      {
        id: 'a1m4_sp3', teil: 3,
        titel: 'Teil 3 · Bitten formulieren (Gesundheit & Büro)',
        anweisung: 'Bitten Sie höflich um Hilfe und antworten Sie auf die Bitte Ihres Partners.',
        thema: 'Termin / Stift / Tür öffnen',
        stichpunkte: ['Bitte: „Könnten Sie mir bitte einen Stift geben?“', 'Reaktion: „Ja gern, hier bitte!“'],
        beispielAntwort: '„Entschuldigung, können Sie bitte das Fenster aufmachen? Es ist hier sehr warm.“ — „Ja natürlich, mache ich sofort!“',
        visualTag: 'health'
      }
    ]
  }
];
