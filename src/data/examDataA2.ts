import { GoetheExamSet } from '../types';

export const A2_EXAM_SETS: GoetheExamSet[] = [
  // ==================== A2 MODELLTEST 1 ====================
  {
    id: 'a2-modelltest-1',
    level: 'A2',
    modelltestNumber: 1,
    titel: 'Goethe-Zertifikat A2 — Modelltest 1',
    untertitel: 'Komplette A2-Prüfungssimulation: Hören, Lesen, Schreiben & Sprechen',
    hoerenMinutes: 30,
    lesenMinutes: 30,
    schreibenMinutes: 30,
    sprechenMinutes: 15,
    hoerenQuestions: [
      // TEIL 1 (1x hören, Radio/Ansagen)
      {
        id: 'a2m1_h1', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 1', maxPlays: 1,
        situation: 'Sie hören eine Nachricht auf der Mailbox:',
        frage: 'Wann kann Herr Klein sein Fahrrad abholen?',
        dialogue: [
          { speaker: 'B', text: 'Guten Tag, Herr Klein, hier ist die Fahrradwerkstatt Weber. Die Bremsen sind repariert, aber das neue Licht kommt erst morgen Vormittag. Sie können Ihr Fahrrad also am Donnerstag ab vierzehn Uhr abholen.' }
        ],
        options: ['a) Heute Nachmittag.', 'b) Am Donnerstagvormittag.', 'c) Am Donnerstag ab 14 Uhr.'],
        correctIndex: 2,
        erklaerung: 'Die Werkstatt sagt ausdrücklich: „am Donnerstag ab vierzehn Uhr abholen.“'
      },
      {
        id: 'a2m1_h2', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 2', maxPlays: 1,
        situation: 'Sie hören eine Radio-Wettervorhersage:',
        frage: 'Wie wird das Wetter am Wochenende?',
        dialogue: [
          { speaker: 'A', text: 'Hier ist der Wetterbericht für Süddeutschland: Heute bleibt es noch neblig bei acht Grad. Am Samstag und Sonntag scheint jedoch überall die Sonne bei angenehmen siebzehn Grad.' }
        ],
        options: ['a) Neblig und kalt.', 'b) Sonnig und mild.', 'c) Gewitter und Regen.'],
        correctIndex: 1,
        erklaerung: 'Am Wochenende scheint die Sonne bei angenehmen 17 Grad.'
      },
      {
        id: 'a2m1_h3', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 3', maxPlays: 1,
        situation: 'Sie hören eine Durchsage im Kaufhaus:',
        frage: 'Wo gibt es heute Rabatt auf Winterjacken?',
        dialogue: [
          { speaker: 'B', text: 'Liebe Kundinnen und Kunden! Entdecken Sie unsere Angebote im zweiten Stock: Alle Damen- und Herren-Wintermäntel sind heute dreißig Prozent günstiger. Sportgeräte finden Sie im vierten Stock.' }
        ],
        options: ['a) Im Erdgeschoss.', 'b) Im zweiten Stock.', 'c) Im vierten Stock.'],
        correctIndex: 1,
        erklaerung: 'Die reduzierten Wintermäntel befinden sich im zweiten Stock.'
      },
      {
        id: 'a2m1_h4', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 4', maxPlays: 1,
        situation: 'Sie hören eine Telefonansage Ihrer Zahnarztpraxis:',
        frage: 'Wohin sollen Patienten im Notfall am Wochenende gehen?',
        dialogue: [
          { speaker: 'A', text: 'Willkommen bei der Praxis Dr. Lange. Unsere Sprechstunden sind montags bis freitags von 8 bis 18 Uhr. Bei starken Schmerzen am Wochenende wenden Sie sich bitte an die Zahnklinik am Stadtpark.' }
        ],
        options: ['a) In die Zahnklinik am Stadtpark.', 'b) In die Apotheke.', 'c) Direkt in die Praxis Dr. Lange.'],
        correctIndex: 0,
        erklaerung: 'Am Wochenende sollen Schmerzpatienten zur Zahnklinik am Stadtpark gehen.'
      },
      {
        id: 'a2m1_h5', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 5', maxPlays: 1,
        situation: 'Sie hören eine Information im Museum:',
        frage: 'Was ist in der Ausstellung nicht erlaubt?',
        dialogue: [
          { speaker: 'B', text: 'Herzlich willkommen zur Fotoausstellung im Erdgeschoss. Sie dürfen hier gern Bilder für Ihre Familie machen, aber bitte ohne Blitz! Taschen und Schirme lassen Sie bitte an der Garderobe.' }
        ],
        options: ['a) Fotografieren ohne Blitz.', 'b) Mit Blitz fotografieren.', 'c) Jacken abgeben.'],
        correctIndex: 1,
        erklaerung: 'Man darf Fotos machen, aber ausdrücklich „ohne Blitz“.'
      },
      // TEIL 2 (1x hören, zusammenhängendes Gespräch)
      {
        id: 'a2m1_h6', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 6', maxPlays: 1,
        situation: 'Gespräch zwischen Nina und Jonas über ihre neue Wohnung:',
        frage: 'Nina hat ein Problem mit ihrem Schlafzimmer.',
        dialogue: [
          { speaker: 'A', text: 'Hallo Jonas! Wie findest du denn deine neue Wohnung in der Parkstraße?' },
          { speaker: 'B', text: 'Insgesamt super! Das Wohnzimmer ist groß und hell, und der Balkon gefällt mir sehr. Nur die Küche ist etwas klein für einen Esstisch.' }
        ],
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Jonas (nicht Nina) beschreibt die Wohnung, und nur die Küche ist etwas klein.'
      },
      {
        id: 'a2m1_h7', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 7', maxPlays: 1,
        situation: 'Fortsetzung des Gesprächs:',
        frage: 'Jonas hat am Samstag beim Umzug viel Hilfe von Freunden bekommen.',
        dialogue: [
          { speaker: 'A', text: 'Und wie war der Umzug am Samstag? Musstest du alle Kartons allein tragen?' },
          { speaker: 'B', text: 'Nein, zum Glück haben mir vier Freunde aus dem Sportverein geholfen. Danach haben wir zusammen Pizza bestellt.' }
        ],
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Vier Freunde aus seinem Sportverein haben beim Umzug geholfen.'
      },
      {
        id: 'a2m1_h8', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 8', maxPlays: 1,
        situation: 'Fortsetzung des Gesprächs:',
        frage: 'Jonas sucht noch einen neuen Schrank für das Wohnzimmer.',
        dialogue: [
          { speaker: 'A', text: 'Hast du denn schon alle Möbel?' },
          { speaker: 'B', text: 'Fast alles, nur ein Kleiderschrank fürs Schlafzimmer fehlt mir noch. Ich schaue morgen im Möbelhaus vorbei.' }
        ],
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Er sucht keinen Schrank fürs Wohnzimmer, sondern einen Kleiderschrank fürs Schlafzimmer.'
      },
      // TEIL 3 (2x hören, Gespräche)
      {
        id: 'a2m1_h9', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 9', maxPlays: 2,
        frage: 'Wie bezahlt die Kundin im Schuhgeschäft?',
        dialogue: [
          { speaker: 'A', text: 'Die Wanderschuhe kosten neunundachtzig Euro. Möchten Sie bar oder mit Karte zahlen?' },
          { speaker: 'B', text: 'Gern mit meiner Bankkarte. Oh, geht auch Kreditkarte?' },
          { speaker: 'A', text: 'Kreditkarten nehmen wir leider erst ab hundert Euro, aber Ihre normale Bankkarte funktioniert.' },
          { speaker: 'B', text: 'Alles klar, dann nehme ich die normale Bankkarte.' }
        ],
        options: ['a) Bar.', 'b) Mit Kreditkarte.', 'c) Mit normaler Bankkarte.'],
        correctIndex: 2,
        erklaerung: 'Kreditkarte ist erst ab 100 € möglich, deshalb zahlt sie mit ihrer normalen Bankkarte.'
      },
      {
        id: 'a2m1_h10', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 10', maxPlays: 2,
        frage: 'Warum möchte Herr Roth ein neues Konto eröffnen?',
        dialogue: [
          { speaker: 'A', text: 'Guten Tag, ich bin vor einer Woche beruflich nach Frankfurt gezogen und fange hier nächste Woche bei einer Bank als Berater an. Deshalb brauche ich hier ein neues Girokonto.' },
          { speaker: 'B', text: 'Herzlich willkommen in Frankfurt! Haben Sie Ihren Reisepass und die Meldebestätigung dabei?' }
        ],
        options: ['a) Er studiert jetzt in Frankfurt.', 'b) Er hat eine neue Arbeitsstelle in Frankfurt.', 'c) Er hat seine alte Karte verloren.'],
        correctIndex: 1,
        erklaerung: 'Er ist beruflich umgezogen und fängt nächste Woche bei einer Firma in Frankfurt an.'
      },
      {
        id: 'a2m1_h11', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 11', maxPlays: 2,
        frage: 'Welches Medium nutzt Julia am häufigsten für die Nachrichten?',
        dialogue: [
          { speaker: 'A', text: 'Liest du morgens noch eine gedruckte Zeitung, Julia?' },
          { speaker: 'B', text: 'Selten. Auf dem Weg zur Arbeit höre ich meistens Nachrichten im Radio oder lese Artikel auf meinem Smartphone.' }
        ],
        options: ['a) Eine gedruckte Zeitung.', 'b) Radio und Smartphone.', 'c) Fernsehen am Abend.'],
        correctIndex: 1,
        erklaerung: 'Julia hört Nachrichten im Radio oder liest sie auf dem Smartphone.'
      },
      {
        id: 'a2m1_h12', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 12', maxPlays: 2,
        frage: 'Wohin fahren Tobias und seine Familie im Sommer?',
        dialogue: [
          { speaker: 'A', text: 'Fahrt ihr im Juli wieder an die Nordsee?' },
          { speaker: 'B', text: 'Eigentlich wollten wir ans Meer, aber die Hotels waren zu teuer. Jetzt haben wir eine gemütliche Ferienwohnung in den Bergen gebucht.' }
        ],
        options: ['a) In die Berge.', 'b) An die Nordsee.', 'c) Auf eine Insel.'],
        correctIndex: 0,
        erklaerung: 'Da die Hotels am Meer zu teuer waren, haben sie eine Ferienwohnung in den Bergen gebucht.'
      }
    ],
    lesenQuestions: [
      {
        id: 'a2m1_l1', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 1',
        kontextTitel: 'Zeitungsbericht: Autofreie Innenstadt',
        textPassage: 'Seit Anfang Mai dürfen am Samstagvormittag keine privaten Autos mehr durch die Fußgängerzone im Zentrum von Freiburg fahren. Stattdessen gibt es mehr Platz für Fahrräder, Straßenbahnen und kleine Cafés. Viele Geschäfte melden seitdem sogar mehr Besucher als früher.',
        frage: 'Samstags am Vormittag fahren im Freiburger Zentrum nur Straßenbahnen und Fahrräder, keine Privatautos.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Private Autos dürfen samstagvormittags nicht mehr durch die Zone fahren.'
      },
      {
        id: 'a2m1_l2', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 2',
        kontextTitel: 'Zeitungsbericht: Autofreie Innenstadt',
        textPassage: 'Viele Geschäfte melden seitdem sogar mehr Besucher als früher, obwohl einige Autofahrer zuerst unzufrieden waren.',
        frage: 'Die Geschäfte im Zentrum haben jetzt weniger Kunden als früher.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Im Gegenteil: Viele Geschäfte melden sogar mehr Besucher als früher.'
      },
      {
        id: 'a2m1_l3', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 3',
        kontextTitel: 'Veranstaltungen im Kulturzentrum',
        textPassage: 'Programm A: Raum 104 · 16:00 Uhr — Bewerbungstraining für Berufseinsteiger: Wie schreibe ich einen guten Lebenslauf? Anmeldung im Sekretariat erforderlich.',
        textPassageB: 'Programm B: Großer Saal · 18:30 Uhr — Internationaler Kochabend: Gäste kochen Spezialitäten aus zehn Ländern. Eintritt frei, keine Anmeldung nötig.',
        frage: 'Sie möchten lernen, wie man eine professionelle Bewerbung auf Deutsch schreibt. Wohin gehen Sie?',
        options: ['Programm A (Raum 104 · 16:00 Uhr)', 'Programm B (Großer Saal · 18:30 Uhr)'],
        correctIndex: 0,
        erklaerung: 'In Raum 104 findet um 16:00 Uhr das Bewerbungstraining statt.'
      },
      {
        id: 'a2m1_l4', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 4',
        kontextTitel: 'Online-Shop Kundenservice',
        textPassage: 'Option A: Reklamationen & Rücksendung — Ist Ihre Kleidung zu groß oder zu klein? Drucken Sie hier kostenlos Ihren Rücksendeschein aus.',
        textPassageB: 'Option B: Lieferadresse ändern — Ist Ihr Paket noch nicht verschickt worden? Ändern Sie hier Ihre Straße oder Hausnummer.',
        frage: 'Sie haben online einen Mantel bestellt, aber er passt leider nicht und Sie möchten ihn zurückschicken.',
        options: ['Option A (Rücksendeschein)', 'Option B (Lieferadresse ändern)'],
        correctIndex: 0,
        erklaerung: 'Für eine Rücksendung wählt man Option A.'
      },
      {
        id: 'a2m1_l5', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 5',
        kontextTitel: 'E-Mail vom Vermieter',
        textPassage: 'Sehr geehrte Frau Kumari, am kommenden Mittwoch zwischen 8:30 und 11:00 Uhr wird die Heizung in Ihrer Wohnung kontrolliert. Falls Sie in dieser Zeit arbeiten, können Sie den Schlüssel bei Ihrer Nachbarin Frau Becker im Erdgeschoss lassen. Mit freundlichen Grüßen, Hausverwaltung Meyer.',
        frage: 'Frau Kumari muss am Mittwoch unbedingt selbst zu Hause bleiben.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Wenn sie arbeitet, kann sie den Schlüssel bei der Nachbarin Frau Becker lassen.'
      },
      {
        id: 'a2m1_l6', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 6',
        kontextTitel: 'E-Mail vom Vermieter',
        textPassage: 'Am kommenden Mittwoch zwischen 8:30 und 11:00 Uhr wird die Heizung in Ihrer Wohnung kontrolliert.',
        frage: 'Die Kontrolle der Heizung findet am Mittwochvormittag statt.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Die Uhrzeit 8:30 bis 11:00 Uhr liegt am Mittwochvormittag.'
      },
      {
        id: 'a2m1_l7', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 7',
        kontextTitel: 'Brief von der Bank',
        textPassage: 'Sehr geehrter Herr Silva, Ihre neue Bankkarte wurde heute per Post an Ihre Adresse verschickt. Aus Sicherheitsgründen erhalten Sie Ihre geheime PIN-Nummer in zwei bis drei Tagen in einem getrennten Brief.',
        frage: 'Bankkarte und PIN-Nummer kommen zusammen im gleichen Briefumschlag.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Die PIN kommt aus Sicherheitsgründen in einem getrennten Brief.'
      },
      {
        id: 'a2m1_l8', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 8',
        kontextTitel: 'Aushang im Betrieb',
        textPassage: 'Liebe Kolleginnen und Kollegen! Am Freitag um 15 Uhr feiern wir das zehnjährige Jubiläum unserer Firma im Hof. Alle Mitarbeiter sind eingeladen. Es gibt Kaffee, Kuchen und Musik. Deshalb endet die Arbeit am Freitag bereits um 14:30 Uhr.',
        frage: 'Die Mitarbeiter müssen am Freitag bis 17 Uhr arbeiten.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Die Arbeit endet am Freitag wegen der Feier schon um 14:30 Uhr.'
      }
    ],
    schreiben: {
      teil1Titel: 'Teil 1 · SMS an eine Freundin schreiben (20–30 Wörter)',
      teil1Kontext: 'Sie stehen am Bahnhof, aber Ihr Zug hat 35 Minuten Verspätung. Schreiben Sie Ihrer Freundin Jana eine SMS.',
      formFields: [
        { id: 's1', label: 'Empfänger (An)', placeholder: 'Jana', sampleValue: 'Jana' },
        { id: 's2', label: 'Ihre SMS-Nachricht (Grund + neue Ankunftszeit + Treffpunkt)', placeholder: 'Schreiben Sie hier Ihre SMS...', sampleValue: 'Hallo Jana, tut mir leid! Mein Zug hat 35 Minuten Verspätung. Ich komme erst um 18:15 Uhr an. Warte bitte im Café neben Gleis 2 auf mich!' }
      ],
      teil2Titel: 'Teil 2 · Formelle E-Mail schreiben (30–40 Wörter)',
      teil2Aufgabe: 'Sie haben nächste Woche eine wichtige Besprechung bei Ihrem Chef Herrn Dr. Weber, aber Sie haben genau an diesem Tag einen Arzttermin.',
      teil2Punkte: [
        'Erklären Sie höflich, warum Sie nicht zur Besprechung kommen können.',
        'Entschuldigen Sie sich.',
        'Schlagen Sie einen neuen Termin (Tag und Uhrzeit) vor.'
      ],
      minWords: 32,
      musterloesung: 'Sehr geehrter Herr Dr. Weber,\nleider kann ich am Dienstagvormittag nicht an unserer Besprechung teilnehmen, weil ich einen wichtigen Termin beim Zahnarzt habe. Ich bitte um Entschuldigung. Hätten Sie am Mittwoch um 10:00 Uhr Zeit für das Gespräch?\nMit freundlichen Grüßen\nSanjeewa Bandara'
    },
    sprechenCards: [
      {
        id: 'a2m1_sp1', teil: 1,
        titel: 'Teil 1 · Fragen zur Person stellen & beantworten',
        anweisung: 'Wählen Sie vier Themenkarten und führen Sie mit Ihrem Partner einen kurzen Dialog über persönliche Erfahrungen.',
        stichpunkte: ['Kindheit / Schule', 'Beruf / Ausbildung', 'Wohnort / Wohnung', 'Wochenende / Freizeit'],
        beispielAntwort: '„Wo bist du aufgewachsen und wie war deine Schulzeit?“ — „Ich bin in einem Dorf bei Matara aufgewachsen. Meine Schulzeit hat mir gut gefallen, besonders Sport und Musik.“',
        visualTag: 'chat'
      },
      {
        id: 'a2m1_sp2', teil: 2,
        titel: 'Teil 2 · Über ein Thema berichten (Medien & Internet)',
        anweisung: 'Berichten Sie zwei Minuten lang zusammenhängend über Ihre eigenen Gewohnheiten zu allen vier Punkten.',
        thema: 'Wie nutze ich Handy und Internet?',
        stichpunkte: ['Wie oft am Tag?', 'Wofür (Nachrichten / Lernen / Freunde)?', 'Vorteile im Alltag', 'Was machen Sie offline?'],
        beispielAntwort: 'Ich nutze mein Smartphone täglich etwa zwei Stunden lang. Morgens lese ich Nachrichten und abends lerne ich mit einer Deutsch-App. Das Internet ist praktisch, weil man schnell Informationen findet. Am Wochenende lege ich das Handy aber oft weg und treffe Freunde im Park.',
        visualTag: 'laptop'
      },
      {
        id: 'a2m1_sp3', teil: 3,
        titel: 'Teil 3 · Gemeinsam etwas planen (Abschiedsgeschenk kaufen)',
        anweisung: 'Ihre Deutschlehrerin geht in Pension. Planen Sie gemeinsam mit Ihrem Partner ein Abschiedsgeschenk und eine kleine Feier.',
        thema: 'Planung: Geschenk & Feier',
        stichpunkte: ['Wann treffen wir uns zum Einkaufen?', 'Was kaufen wir (Blumen / Buch / Gutschein)?', 'Wie viel Geld gibt jeder?', 'Wer organisiert die Getränke?'],
        beispielAntwort: '„Wann hast du Zeit, das Geschenk zu kaufen? Passt es dir am Freitag nach dem Kurs?“ — „Freitag ist super! Ich finde, wir sollten einen Blumenstrauß und einen Buchgutschein schenken. Wenn jeder fünf Euro gibt, reicht das gut.“',
        visualTag: 'gift'
      }
    ]
  },

  // ==================== A2 MODELLTEST 2 ====================
  {
    id: 'a2-modelltest-2',
    level: 'A2',
    modelltestNumber: 2,
    titel: 'Goethe-Zertifikat A2 — Modelltest 2',
    untertitel: 'Praxisnahe Simulation: Arbeit, Umwelt, Gesundheit & Behörden',
    hoerenMinutes: 30,
    lesenMinutes: 30,
    schreibenMinutes: 30,
    sprechenMinutes: 15,
    hoerenQuestions: [
      {
        id: 'a2m2_h1', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 1', maxPlays: 1,
        situation: 'Sie hören eine Ansage im Bürgeramt:',
        frage: 'Welchen Schalter soll Nummer B-42 aufsuchen?',
        dialogue: [{ speaker: 'A', text: 'Nächste Nummer bitte: B-vier-zwei, B-42, für Passangelegenheiten und Anmeldung. Bitte gehen Sie zu Schalter neun im ersten Stock.' }],
        options: ['a) Schalter 4 im Erdgeschoss.', 'b) Schalter 9 im 1. Stock.', 'c) Schalter 2 im 2. Stock.'],
        correctIndex: 1,
        erklaerung: 'Nummer B-42 wird zu Schalter neun im ersten Stock gebeten.'
      },
      {
        id: 'a2m2_h2', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 2', maxPlays: 1,
        situation: 'Sie hören eine Radiomeldung zum Verkehr:',
        frage: 'Wo gibt es aktuell einen langen Stau?',
        dialogue: [{ speaker: 'B', text: 'Verkehrsmeldung: Auf der Autobahn A8 Richtung Stuttgart gibt es wegen einer Baustelle acht Kilometer Stau. Die Umleitung über die Bundesstraße ist frei.' }],
        options: ['a) Auf der Autobahn A8.', 'b) Auf der Bundesstraße.', 'c) Im Stadtzentrum von Stuttgart.'],
        correctIndex: 0,
        erklaerung: 'Auf der A8 Richtung Stuttgart gibt es acht Kilometer Stau.'
      },
      {
        id: 'a2m2_h3', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 3', maxPlays: 1,
        situation: 'Sie hören eine Nachricht auf Ihrem Anrufbeantworter:',
        frage: 'Was muss Frau Mendes zur Wohnungsbesichtigung mitbringen?',
        dialogue: [{ speaker: 'A', text: 'Guten Tag Frau Mendes, hier ist Immobilien Krüger. Wir sehen uns am Montag die Dreizimmerwohnung an. Bitte bringen Sie eine Kopie Ihres Ausweises und Ihren Arbeitsvertrag mit.' }],
        options: ['a) Nur ihren Reisepass.', 'b) Ausweiskopie und Arbeitsvertrag.', 'c) Geld in bar.'],
        correctIndex: 1,
        erklaerung: 'Der Makler bittet um eine Ausweiskopie und den Arbeitsvertrag.'
      },
      {
        id: 'a2m2_h4', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 4', maxPlays: 1,
        situation: 'Sie hören eine Durchsage am Flughafen:',
        frage: 'Was passiert mit Flug LH 402 nach Rom?',
        dialogue: [{ speaker: 'B', text: 'Achtung Passagiere des Fluges LH 402 nach Rom! Der Abflug verspätet sich um fünfundvierzig Minuten und startet jetzt von Gate B14 statt B08.' }],
        options: ['a) Er fällt aus.', 'b) Er fliegt 45 Minuten später ab Gate B14.', 'c) Er fliegt pünktlich ab Gate B08.'],
        correctIndex: 1,
        erklaerung: 'Der Flug startet 45 Minuten später von Gate B14.'
      },
      {
        id: 'a2m2_h5', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 5', maxPlays: 1,
        situation: 'Sie hören eine Information über Mülltrennung im Rathaus:',
        frage: 'Wohin kommen alte Zeitungen und Kartons?',
        dialogue: [{ speaker: 'A', text: 'Liebe Bürgerinnen und Bürger, denken Sie bitte an die richtige Mülltrennung: Altpapier und Kartons gehören in die blaue Tonne, Plastik in den gelben Sack.' }],
        options: ['a) In die blaue Tonne.', 'b) In den gelben Sack.', 'c) In den Glascontainer.'],
        correctIndex: 0,
        erklaerung: 'Altpapier und Kartons gehören in die blaue Tonne.'
      },
      // TEIL 2
      {
        id: 'a2m2_h6', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 6', maxPlays: 1,
        situation: 'Interview mit der Köchin Lara über ihren Beruf:',
        frage: 'Lara arbeitet schon seit ihrer Jugend in einem großen Hotel.',
        dialogue: [
          { speaker: 'A', text: 'Lara, du arbeitest jetzt als Köchin in einem großen Hotel. Wolltest du das schon immer werden?' },
          { speaker: 'B', text: 'Eigentlich nicht! Nach der Schule habe ich zuerst zwei Jahre im Büro gearbeitet. Erst mit einundzwanzig habe ich meine Ausbildung zur Köchin begonnen.' }
        ],
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Nach der Schule arbeitete sie erst im Büro und begann mit 21 Jahren die Kochausbildung.'
      },
      {
        id: 'a2m2_h7', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 7', maxPlays: 1,
        situation: 'Fortsetzung des Interviews:',
        frage: 'Lara kocht besonders gern vegetarische Gerichte.',
        dialogue: [
          { speaker: 'A', text: 'Was kochst du im Hotel am liebsten?' },
          { speaker: 'B', text: 'Am meisten Spaß machen mir frische, vegetarische Menüs mit Kräutern aus unserem eigenen Garten.' }
        ],
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Sie kocht am liebsten frische, vegetarische Menüs.'
      },
      {
        id: 'a2m2_h8', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 8', maxPlays: 1,
        situation: 'Fortsetzung des Interviews:',
        frage: 'Am Wochenende hat Lara immer frei.',
        dialogue: [
          { speaker: 'A', text: 'Hast du am Wochenende frei?' },
          { speaker: 'B', text: 'Leider nein, am Samstag und Sonntag haben wir die meisten Gäste. Meine freien Tage sind Montag und Dienstag.' }
        ],
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Ihre freien Tage sind Montag und Dienstag, weil am Wochenende die meisten Gäste kommen.'
      },
      // TEIL 3
      {
        id: 'a2m2_h9', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 9', maxPlays: 2,
        frage: 'Warum geht Herr Sato zur Post?',
        dialogue: [
          { speaker: 'A', text: 'Guten Tag! Ich möchte dieses Paket nach Tokio schicken. Wie viel kostet der Versand?' },
          { speaker: 'B', text: 'Legen Sie es bitte kurz auf die Waage ... Es wiegt vier Kilo. Das kostet mit Sendungsverfolgung zweiundvierzig Euro.' }
        ],
        options: ['a) Er möchte ein Paket ins Ausland schicken.', 'b) Er möchte ein Girokonto eröffnen.', 'c) Er kauft eine Monatskarte.'],
        correctIndex: 0,
        erklaerung: 'Herr Sato möchte ein vier Kilogramm schweres Paket nach Tokio schicken.'
      },
      {
        id: 'a2m2_h10', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 10', maxPlays: 2,
        frage: 'Was empfiehlt die Ärztin dem Patienten?',
        dialogue: [
          { speaker: 'A', text: 'Frau Doktor, mein Rücken tut seit einer Woche weh.' },
          { speaker: 'B', text: 'Sie sitzen im Büro zu viel vor dem Computer. Machen Sie dreimal pro Woche Rückengymnastik und gehen Sie jeden Abend spazieren.' }
        ],
        options: ['a) Weniger schlafen.', 'b) Rückengymnastik und Spaziergänge.', 'c) Eine Woche nicht mehr essen.'],
        correctIndex: 1,
        erklaerung: 'Die Ärztin rät zu Rückengymnastik und täglichen Spaziergängen.'
      },
      {
        id: 'a2m2_h11', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 11', maxPlays: 2,
        frage: 'Wann findet die Firmenfeier statt?',
        dialogue: [
          { speaker: 'A', text: 'Feiern wir Weihnachten eigentlich am 18. Dezember?' },
          { speaker: 'B', text: 'Nein, das Restaurant war am 18. schon ausgebucht. Unser Chef hat jetzt den 20. Dezember ab 19 Uhr reserviert.' }
        ],
        options: ['a) Am 18. Dezember.', 'b) Am 20. Dezember.', 'c) Am 24. Dezember.'],
        correctIndex: 1,
        erklaerung: 'Das Restaurant wurde für den 20. Dezember ab 19 Uhr reserviert.'
      },
      {
        id: 'a2m2_h12', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 12', maxPlays: 2,
        frage: 'Wie war die Kindheit von Herrn Bergmann?',
        dialogue: [
          { speaker: 'A', text: 'Herr Bergmann, sind Sie eigentlich in der Stadt aufgewachsen?' },
          { speaker: 'B', text: 'Überhaupt nicht! Ich bin in einem winzigen Bergdorf groß geworden. Wir hatten Kühe, Hühner und einen großen Garten, aber keinen Bus zur Schule – ich musste immer mit dem Fahrrad fahren.' }
        ],
        options: ['a) Er wohnte in einer Großstadt.', 'b) Er wuchs auf dem Land in einem Dorf auf.', 'c) Er ging nicht zur Schule.'],
        correctIndex: 1,
        erklaerung: 'Herr Bergmann ist in einem kleinen Bergdorf mit Tieren und Garten aufgewachsen.'
      }
    ],
    lesenQuestions: [
      {
        id: 'a2m2_l1', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 1',
        kontextTitel: 'Umwelttipps für den Haushalt',
        textPassage: 'Viele Familien können im Winter viel Energie sparen, wenn sie richtig lüften. Statt das Fenster stundenlang gekippt zu lassen, sollte man zweimal täglich für fünf Minuten alle Fenster weit öffnen und dabei die Heizung ausschalten.',
        frage: 'Beim kurzen Lüften soll man die Heizung ausmachen.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Beim Öffnen der Fenster sollte man die Heizung ausschalten.'
      },
      {
        id: 'a2m2_l2', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 2',
        kontextTitel: 'Umwelttipps für den Haushalt',
        textPassage: 'Statt das Fenster stundenlang gekippt zu lassen, sollte man zweimal täglich für fünf Minuten alle Fenster weit öffnen.',
        frage: 'Es ist energiesparend, das Fenster den ganzen Tag offen zu lassen.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Im Text wird ausdrücklich empfohlen, die Fenster nur zweimal täglich für fünf Minuten weit zu öffnen.'
      },
      {
        id: 'a2m2_l3', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 3',
        kontextTitel: 'Stellenanzeigen im Internet',
        textPassage: 'Anzeige A: Bäckerei Sonnenschein sucht Verkäuferin in Teilzeit (20 Std./Woche, Vormittags). Freundlichkeit und Grundkenntnisse in Deutsch erwünscht.',
        textPassageB: 'Anzeige B: Logistik-Zentrum Nord sucht LKW-Fahrer in Vollzeit für Nachtfahrten. Führerschein Klasse CE und 3 Jahre Erfahrung notwendig.',
        frage: 'Sie können vormittags 20 Stunden pro Woche arbeiten und sprechen gern mit Kunden. Welche Stelle passt?',
        options: ['Anzeige A (Bäckerei Sonnenschein)', 'Anzeige B (Logistik-Zentrum)'],
        correctIndex: 0,
        erklaerung: 'Anzeige A bietet genau eine Teilzeitstelle vormittags mit 20 Stunden im Verkauf an.'
      },
      {
        id: 'a2m2_l4', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 4',
        kontextTitel: 'Bürgerportal der Stadt',
        textPassage: 'Bereich A: Online-Terminvergabe Bürgeramt — Buchen Sie Ihren Termin für Reisepass, Personalausweis und Wohnsitz-Anmeldung bequem von zu Hause.',
        textPassageB: 'Bereich B: Fundbüro — Haben Sie im Bus oder Park Ihren Schlüssel oder Ihre Tasche verloren? Suchen Sie in unserer täglichen Fundliste.',
        frage: 'Sie sind neu umgezogen und müssen innerhalb von zwei Wochen Ihre Adresse anmelden.',
        options: ['Bereich A (Bürgeramt)', 'Bereich B (Fundbüro)'],
        correctIndex: 0,
        erklaerung: 'Für die Wohnsitz-Anmeldung bucht man online einen Termin beim Bürgeramt.'
      },
      {
        id: 'a2m2_l5', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 5',
        kontextTitel: 'E-Mail vom Sportverein',
        textPassage: 'Liebe Vereinsmitglieder! Unser Schwimmkurs am Montagabend fällt wegen einer Reparatur am Becken leider aus. Als Ersatz bieten wir allen Teilnehmern am Mittwoch um 19 Uhr kostenloses Lauftraining im Stadtpark an.',
        frage: 'Am Montagabend findet ein Lauftraining im Schwimmbad statt.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Das Ersatz-Lauftraining findet am Mittwoch im Stadtpark statt.'
      },
      {
        id: 'a2m2_l6', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 6',
        kontextTitel: 'E-Mail vom Sportverein',
        textPassage: 'Als Ersatz bieten wir allen Teilnehmern am Mittwoch um 19 Uhr kostenloses Lauftraining im Stadtpark an.',
        frage: 'Für das Lauftraining am Mittwoch müssen die Mitglieder nichts extra bezahlen.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Das Training ist ausdrücklich „kostenlos“.'
      },
      {
        id: 'a2m2_l7', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 7',
        kontextTitel: 'Brief von der Krankenkasse',
        textPassage: 'Sehr geehrter Herr Wickramasinghe, vielen Dank für Ihren Antrag. Da wir auch Ihre Gesundheit im Ausland schützen wollen, senden wir Ihnen anbei Ihre neue Europäische Krankenversicherungskarte kostenlos zu.',
        frage: 'Herr Wickramasinghe muss für die neue Karte 25 Euro bezahlen.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Die neue Karte wird ausdrücklich kostenlos zugesandt.'
      },
      {
        id: 'a2m2_l8', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 8',
        kontextTitel: 'Nachricht der Schulleitung',
        textPassage: 'Liebe Eltern! Am 15. Juni findet unser großes Sommerfest auf dem Schulhof statt. Jede Familie wird gebeten, ein kleines Gericht oder Obst für das gemeinsame Buffet mitzubringen. Getränke verkauft die Klasse 4b.',
        frage: 'Eltern sollen etwas zu essen für das Buffet mitbringen.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Jede Familie soll ein Gericht oder Obst mitbringen.'
      }
    ],
    schreiben: {
      teil1Titel: 'Teil 1 · Kurze Nachricht an den Nachbarn (20–30 Wörter)',
      teil1Kontext: 'Sie fahren für fünf Tage in den Urlaub und bitten Ihren Nachbarn Herrn Keller, Ihre Pflanzen zu gießen.',
      formFields: [
        { id: 's1', label: 'Anrede', placeholder: 'Lieber Herr Keller,', sampleValue: 'Lieber Herr Keller,' },
        { id: 's2', label: 'Nachricht (Grund + Zeitraum + Bitte + Dank)', placeholder: 'Schreiben Sie Ihre Nachricht...', sampleValue: 'ich fahre von Montag bis Freitag in den Urlaub. Könnten Sie bitte meine Pflanzen auf dem Balkon gießen? Den Schlüssel werfe ich heute Abend in Ihren Briefkasten. Vielen Dank! Viele Grüße, Kasun' }
      ],
      teil2Titel: 'Teil 2 · Bewerbungs-E-Mail schreiben (30–40 Wörter)',
      teil2Aufgabe: 'Sie haben in der Zeitung eine Anzeige für eine Stelle als Kellner/in im Café „Stadtgarten“ gelesen und möchten sich bewerben.',
      teil2Punkte: [
        'Warum schreiben Sie? (Interesse an der Stelle)',
        'Was haben Sie schon gemacht? (Erfahrung)',
        'Wann können Sie arbeiten und wann haben Sie Zeit für ein Gespräch?'
      ],
      minWords: 32,
      musterloesung: 'Sehr geehrte Damen und Herren,\nich habe Ihre Anzeige gelesen und bewerbe mich um die Stelle als Kellner im Café Stadtgarten. Ich habe schon zwei Jahre Erfahrung in einem Restaurant gesammelt und arbeite gern am Wochenende. Über eine Einladung zu einem Gespräch freue ich mich sehr.\nMit freundlichen Grüßen\nNadeesha Perera'
    },
    sprechenCards: [
      {
        id: 'a2m2_sp1', teil: 1,
        titel: 'Teil 1 · Fragen stellen & beantworten',
        anweisung: 'Stellen Sie Ihrem Partner Fragen zu den Stichpunkten und beantworten Sie seine Fragen ausführlich.',
        stichpunkte: ['Verkehrsmittel / Arbeitsweg', 'Urlaubsreisen', 'Lieblingsjahreszeit', 'Einkaufen / Kleidung'],
        beispielAntwort: '„Wie fährst du jeden Morgen zur Arbeit oder zum Deutschkurs?“ — „Ich fahre meistens mit der S-Bahn, weil das schneller und umweltfreundlicher als das Auto ist.“',
        visualTag: 'train'
      },
      {
        id: 'a2m2_sp2', teil: 2,
        titel: 'Teil 2 · Monolog (Umweltschutz im Alltag)',
        anweisung: 'Sprechen Sie etwa 2 Minuten über dieses Thema und nennen Sie konkrete Beispiele aus Ihrem Alltag.',
        thema: 'Was tue ich für die Umwelt?',
        stichpunkte: ['Müll trennen', 'Wasser und Strom sparen', 'Verkehrsmittel', 'Plastik vermeiden'],
        beispielAntwort: 'Umweltschutz ist mir sehr wichtig. Zu Hause trenne ich Papier, Glas und Plastik genau. Beim Einkaufen nehme ich immer eine Stofftasche mit, damit ich keine Plastiktüten brauche. Außerdem schalte ich das Licht immer aus, wenn ich das Zimmer verlasse.',
        visualTag: 'recycle'
      },
      {
        id: 'a2m2_sp3', teil: 3,
        titel: 'Teil 3 · Gemeinsam einen Ausflug planen',
        anweisung: 'Sie möchten am Sonntag mit Ihrer Lerngruppe einen Ausflug in die Natur machen. Einigen Sie sich auf einen genauen Plan.',
        thema: 'Sonntagsausflug ins Grüne',
        stichpunkte: ['Wohin fahren wir (See / Berge / Wald)?', 'Wie kommen wir dorthin (Zug / Rad)?', 'Was nehmen wir zum Picknick mit?', 'Treffpunkt und Uhrzeit'],
        beispielAntwort: '„Wollen wir am Sonntag zum Starnberger See fahren?“ — „Super Idee! Wenn das Wetter schön ist, können wir um 9:30 Uhr die S-Bahn nehmen. Ich bringe belegte Brötchen mit und du kaufst das Obst, einverstanden?“',
        visualTag: 'nature'
      }
    ]
  },

  // ==================== A2 MODELLTEST 3 ====================
  {
    id: 'a2-modelltest-3',
    level: 'A2',
    modelltestNumber: 3,
    titel: 'Goethe-Zertifikat A2 — Modelltest 3',
    untertitel: 'Vertiefungstest: Wohnungssuche, Verkehr, Gesundheit & Kultur',
    hoerenMinutes: 30,
    lesenMinutes: 30,
    schreibenMinutes: 30,
    sprechenMinutes: 15,
    hoerenQuestions: [
      {
        id: 'a2m3_h1', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 1', maxPlays: 1,
        situation: 'Sie hören eine Nachricht auf der Mailbox:',
        frage: 'Wann kommt der Handwerker für die Heizung?',
        dialogue: [{ speaker: 'A', text: 'Guten Tag Familie Fernando, hier ist Sanitär Wagner. Heute schaffen wir es leider nicht, aber morgen zwischen neun und elf Uhr reparieren wir Ihre Heizung.' }],
        options: ['a) Heute Nachmittag.', 'b) Morgen zwischen 9 und 11 Uhr.', 'c) Erst nächste Woche.'],
        correctIndex: 1,
        erklaerung: 'Der Handwerker kommt morgen zwischen 9 und 11 Uhr.'
      },
      {
        id: 'a2m3_h2', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 2', maxPlays: 1,
        situation: 'Sie hören eine Verkehrsdurchsage im Radio:',
        frage: 'Warum sollen Autofahrer heute früher losfahren?',
        dialogue: [{ speaker: 'B', text: 'Achtung im Berufsverkehr: Auf der B10 gibt es wegen Bauarbeiten nur eine Spur. Planen Sie mindestens zwanzig Minuten mehr Fahrzeit ein.' }],
        options: ['a) Wegen Schnee auf der Straße.', 'b) Wegen einer Baustelle auf der B10.', 'c) Wegen eines Festes im Zentrum.'],
        correctIndex: 1,
        erklaerung: 'Wegen Bauarbeiten auf der B10 ist nur eine Spur frei.'
      },
      {
        id: 'a2m3_h3', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 3', maxPlays: 1,
        situation: 'Sie hören eine Durchsage im Zug:',
        frage: 'Was müssen Fahrgäste Richtung Stuttgart tun?',
        dialogue: [{ speaker: 'A', text: 'Sehr geehrte Fahrgäste, dieser Zug endet heute in Mannheim. Reisende nach Stuttgart steigen bitte in den Anschlusszug auf Gleis drei um.' }],
        options: ['a) Im Zug sitzen bleiben.', 'b) Auf Gleis 3 umsteigen.', 'c) Einen Bus vor dem Bahnhof nehmen.'],
        correctIndex: 1,
        erklaerung: 'Fahrgäste nach Stuttgart müssen in Mannheim auf Gleis 3 umsteigen.'
      },
      {
        id: 'a2m3_h4', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 4', maxPlays: 1,
        situation: 'Sie hören eine Information beim Bürgeramt:',
        frage: 'Was kostet ein neuer Personalausweis für Erwachsene?',
        dialogue: [{ speaker: 'B', text: 'Für einen neuen Personalausweis zahlen Personen über vierundzwanzig Jahre eine Gebühr von siebenunddreißig Euro. Sie können direkt mit Karte zahlen.' }],
        options: ['a) 22 Euro.', 'b) 37 Euro.', 'c) 47 Euro.'],
        correctIndex: 1,
        erklaerung: 'Die Gebühr beträgt siebenunddreißig Euro (37 €).'
      },
      {
        id: 'a2m3_h5', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 5', maxPlays: 1,
        situation: 'Gespräch über die neue Wohnung von Sofia:',
        frage: 'Sofias neue Wohnung hat einen großen Balkon.',
        dialogue: [
          { speaker: 'A', text: 'Sofia, wie gefällt dir deine neue Wohnung?' },
          { speaker: 'B', text: 'Sie ist schön hell und hat einen großen Balkon nach Süden. Nur die Treppen in den vierten Stock sind etwas anstrengend.' }
        ],
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Sofia sagt ausdrücklich, die Wohnung hat einen großen Balkon nach Süden.'
      },
      {
        id: 'a2m3_h6', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 6', maxPlays: 1,
        situation: 'Fortsetzung des Gesprächs:',
        frage: 'Im Wohnhaus gibt es einen modernen Aufzug.',
        dialogue: [
          { speaker: 'A', text: 'Habt ihr keinen Aufzug im Haus?' },
          { speaker: 'B', text: 'Nein, in diesem Altbau gibt es leider keinen Aufzug. Aber als Sporttraining ist das ganz gut!' }
        ],
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'In dem Altbau gibt es leider keinen Aufzug.'
      },
      {
        id: 'a2m3_h7', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 7', maxPlays: 2,
        frage: 'Welches Geburtstagsgeschenk kaufen die Freunde für Paul?',
        dialogue: [
          { speaker: 'A', text: 'Paul liebt Kochen, sollen wir ihm ein Kochbuch kaufen?' },
          { speaker: 'B', text: 'Er hat schon zehn Kochbücher! Wie wäre es mit einem Gutschein für ein gutes Restaurant?' },
          { speaker: 'A', text: 'Stimmt, das ist viel besser!' }
        ],
        options: ['a) Ein Kochbuch.', 'b) Einen Restaurant-Gutschein.', 'c) Eine neue Jacke.'],
        correctIndex: 1,
        erklaerung: 'Sie entscheiden sich für einen Restaurant-Gutschein.'
      },
      {
        id: 'a2m3_h8', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 8', maxPlays: 2,
        frage: 'Warum möchte Herr Bandara sein Konto wechseln?',
        dialogue: [
          { speaker: 'A', text: 'Guten Tag, warum möchten Sie denn ein Konto bei uns eröffnen?' },
          { speaker: 'B', text: 'Bei meiner alten Bank zahle ich jeden Monat acht Euro Gebühren. Hier ist das Girokonto für Gehaltsempfänger kostenlos.' }
        ],
        options: ['a) Seine alte Bank war zu teuer.', 'b) Er hat seine Geheimzahl vergessen.', 'c) Seine Bank hat geschlossen.'],
        correctIndex: 0,
        erklaerung: 'Bei der alten Bank musste er 8 Euro Gebühren pro Monat bezahlen.'
      }
    ],
    lesenQuestions: [
      {
        id: 'a2m3_l1', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 1',
        kontextTitel: 'Wohnungsanzeige in München',
        textPassage: 'Schöne 2-Zimmer-Wohnung in ruhiger Lage, 58 qm, Einbauküche vorhanden, 5 Minuten zur U-Bahn. Kaltmiete: 780 Euro + 170 Euro Nebenkosten. Haustiere nach Absprache. Frei ab 1. September.',
        frage: 'Die Wohnung hat schon eine Küche eingebaut.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'In der Anzeige steht: „Einbauküche vorhanden“.'
      },
      {
        id: 'a2m3_l2', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 2',
        kontextTitel: 'Wohnungsanzeige in München',
        textPassage: 'Kaltmiete: 780 Euro + 170 Euro Nebenkosten. Haustiere nach Absprache.',
        frage: 'Die Nebenkosten sind in den 780 Euro schon enthalten.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: '780 € ist nur die Kaltmiete; dazu kommen noch 170 € Nebenkosten.'
      },
      {
        id: 'a2m3_l3', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 3',
        kontextTitel: 'Kurse & Workshops',
        textPassage: 'Angebot A: Erste-Hilfe-Kurs für Führerschein-Bewerber — Jeden Samstag von 9 bis 16 Uhr mit offiziellem Zertifikat.',
        textPassageB: 'Angebot B: Kochkurs „Gesunde Küche im Büro“ — Dienstagabend von 18 bis 21 Uhr inklusive Getränke.',
        frage: 'Sie möchten nächsten Monat Ihren Führerschein machen und brauchen noch den Erste-Hilfe-Nachweis.',
        options: ['Angebot A (Erste-Hilfe-Kurs)', 'Angebot B (Kochkurs)'],
        correctIndex: 0,
        erklaerung: 'Angebot A liefert den offiziellen Erste-Hilfe-Kurs für den Führerschein.'
      },
      {
        id: 'a2m3_l4', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 4',
        kontextTitel: 'Service auf der Website',
        textPassage: 'Link A: Paketverfolgung — Geben Sie Ihre 12-stellige Sendungsnummer ein und sehen Sie, wo Ihr Paket gerade ist.',
        textPassageB: 'Link B: Porto-Rechner — Berechnen Sie hier vorab, wie viel ein Brief oder Paket ins Ausland kostet.',
        frage: 'Sie wollen wissen, wie viel der Versand eines Pakets nach Colombo kostet.',
        options: ['Link A (Paketverfolgung)', 'Link B (Porto-Rechner)'],
        correctIndex: 1,
        erklaerung: 'Der Porto-Rechner berechnet die Versandkosten vorab.'
      },
      {
        id: 'a2m3_l5', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 5',
        kontextTitel: 'E-Mail vom Reisebüro',
        textPassage: 'Sehr geehrte Frau Rodrigo, leider hat sich die Abflugzeit Ihres Fluges nach Frankfurt um zwei Stunden nach hinten verschoben. Sie fliegen jetzt erst um 13:40 Uhr ab. Ihre Sitzplätze bleiben unverändert.',
        frage: 'Frau Rodrigo fliegt jetzt früher ab als geplant.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Der Flug verschiebt sich um zwei Stunden nach hinten (später).'
      },
      {
        id: 'a2m3_l6', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 6',
        kontextTitel: 'Hinweis in der Werkstatt',
        textPassage: 'Während Ihr Auto in unserer Werkstatt repariert wird, können Sie kostenlos ein Fahrrad oder für 15 Euro pro Tag einen Leihwagen nutzen.',
        frage: 'Kunden bekommen während der Reparatur kostenlos ein Fahrrad.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Ein Fahrrad kann kostenlos genutzt werden.'
      }
    ],
    schreiben: {
      teil1Titel: 'Teil 1 · SMS an eine Kollegin (20–30 Wörter)',
      teil1Kontext: 'Sie stehen auf der Autobahn im Stau und schaffen es nicht pünktlich zur Besprechung um 10 Uhr. Schreiben Sie Ihrer Kollegin Hannah.',
      formFields: [
        { id: 's1', label: 'Empfängerin', placeholder: 'Hannah', sampleValue: 'Hannah' },
        { id: 's2', label: 'Ihre SMS-Nachricht (Grund + wann Sie da sind + Bitte)', placeholder: 'Schreiben Sie hier...', sampleValue: 'Hallo Hannah, tut mir leid, ich stehe wegen einer Baustelle auf der A8 im Stau! Ich bin erst um 10:30 Uhr im Büro. Kannst du dem Chef bitte Bescheid sagen? Danke, bis gleich!' }
      ],
      teil2Titel: 'Teil 2 · Anfrage an eine Wohnungsverwaltung (30–40 Wörter)',
      teil2Aufgabe: 'Sie haben eine Dreizimmerwohnung im Internet gesehen und möchten an die Hausverwaltung schreiben.',
      teil2Punkte: [
        'Stellen Sie sich kurz vor (Beruf / Familie).',
        'Fragen Sie nach einem Besichtigungstermin.',
        'Fragen Sie, ob die Nebenkosten die Heizung enthalten.'
      ],
      minWords: 32,
      musterloesung: 'Sehr geehrte Damen und Herren,\nich interessiere mich für die Dreizimmerwohnung in der Parkstraße. Ich arbeite als Ingenieur und suche eine ruhige Wohnung für meine Frau und mich. Wann könnten wir die Wohnung besichtigen? Sind die Heizkosten schon in den Nebenkosten enthalten?\nMit freundlichen Grüßen\nMalith Silva'
    },
    sprechenCards: [
      {
        id: 'a2m3_sp1', teil: 1,
        titel: 'Teil 1 · Fragen zur Person',
        anweisung: 'Führen Sie ein lockeres Gespräch anhand von vier Stichpunkten.',
        stichpunkte: ['Wohnung / Stadtteil', 'Erste Arbeitserfahrung', 'Lieblingsfest', 'Verkehrsmittel'],
        beispielAntwort: '„Wie gefällt dir dein Stadtteil und wie kommst du zur Arbeit?“ — „Ich wohne in einer ruhigen Straße, aber in fünf Minuten bin ich an der U-Bahn. Zur Arbeit brauche ich nur zwanzig Minuten.“',
        visualTag: 'home'
      },
      {
        id: 'a2m3_sp2', teil: 2,
        titel: 'Teil 2 · Über eigene Erfahrungen berichten (Gesundheit & Sport)',
        anweisung: 'Berichten Sie zwei Minuten lang über Ihre tägliche Routine für Gesundheit und Fitness.',
        thema: 'Wie bleibe ich gesund und fit?',
        stichpunkte: ['Ernährung (Obst / Gemüse / Wasser)', 'Sport oder Bewegung', 'Schlaf & Pausen', 'Was vermeide ich?'],
        beispielAntwort: 'Um gesund zu bleiben, trinke ich täglich zwei Liter Wasser und esse viel frisches Gemüse. Dreimal pro Woche gehe ich eine Stunde spazieren oder spiele Badminton. Außerdem versuche ich, vor 23 Uhr zu schlafen.',
        visualTag: 'health'
      },
      {
        id: 'a2m3_sp3', teil: 3,
        titel: 'Teil 3 · Gemeinsam ein Wohnungsfest planen',
        anweisung: 'Sie sind mit Ihrem Mitbewohner in eine neue Wohnung eingezogen. Planen Sie gemeinsam eine Einzugsparty.',
        thema: 'Einzugsparty organisieren',
        stichpunkte: ['Welcher Tag passt am besten?', 'Wen laden wir ein (Nachbarn / Freunde)?', 'Essen und Getränke', 'Musik und Dekoration'],
        beispielAntwort: '„Sollen wir unsere Einzugsparty am nächsten Samstag um 18 Uhr feiern?“ — „Gute Idee! Ich finde, wir sollten auch unsere neuen Nachbarn einladen. Ich koche ein großes Curry und du besorgst die Getränke.“',
        visualTag: 'gift'
      }
    ]
  },

  // ==================== A2 MODELLTEST 4 ====================
  {
    id: 'a2-modelltest-4',
    level: 'A2',
    modelltestNumber: 4,
    titel: 'Goethe-Zertifikat A2 — Modelltest 4',
    untertitel: 'Komplettes Prüfungstraining: Arbeitsleben, Medien, Behörden & Freizeit',
    hoerenMinutes: 30,
    lesenMinutes: 30,
    schreibenMinutes: 30,
    sprechenMinutes: 15,
    hoerenQuestions: [
      {
        id: 'a2m4_h1', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 1', maxPlays: 1,
        situation: 'Sie hören eine Nachricht auf dem Anrufbeantworter der Autowerkstatt:',
        frage: 'Wann kann Herr Silva sein Auto heute abholen?',
        dialogue: [{ speaker: 'A', text: 'Guten Tag Herr Silva, hier ist die Autowerkstatt Richter. Die Reparatur hat etwas länger gedauert, weil ein Ersatzteil fehlte. Ab 17 Uhr 30 steht Ihr Wagen zur Abholung bereit.' }],
        options: ['a) Sofort am Mittag.', 'b) Ab 17:30 Uhr.', 'c) Erst morgen Vormittag.'],
        correctIndex: 1,
        erklaerung: 'Der Wagen ist ab 17:30 Uhr abholbereit.'
      },
      {
        id: 'a2m4_h2', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 2', maxPlays: 1,
        situation: 'Sie hören im Radio den Wetterbericht fürs Wochenende:',
        frage: 'Wie wird das Wetter am Sonntag in Süddeutschland?',
        dialogue: [{ speaker: 'B', text: 'Am Samstag bleibt es noch wolkig und windig. Am Sonntag setzt sich jedoch in ganz Süddeutschland die Sonne durch und die Temperaturen steigen auf freundliche vierundzwanzig Grad.' }],
        options: ['a) Regnerisch und kalt.', 'b) Sonnig und warm (24 °C).', 'c) Sehr stürmisch.'],
        correctIndex: 1,
        erklaerung: 'Am Sonntag scheint in Süddeutschland die Sonne bei 24 Grad.'
      },
      {
        id: 'a2m4_h3', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 3', maxPlays: 1,
        situation: 'Sie hören eine Durchsage im Zug:',
        frage: 'Wo sollen Reisende mit Ziel „Köln Messe/Deutz“ aussteigen?',
        dialogue: [{ speaker: 'A', text: 'Meine Damen und Herren, wegen Bauarbeiten endet dieser Regionalexpress heute bereits in Köln Hauptbahnhof. Bitte nutzen Sie für die Weiterfahrt nach Köln Messe/Deutz die S-Bahn ab Gleis zehn.' }],
        options: ['a) Am Köln Hauptbahnhof umsteigen.', 'b) Im Zug sitzen bleiben.', 'c) Einen Bus vor dem Bahnhof nehmen.'],
        correctIndex: 0,
        erklaerung: 'Der Zug endet am Hauptbahnhof; dort steigt man in die S-Bahn auf Gleis 10 um.'
      },
      {
        id: 'a2m4_h4', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 4', maxPlays: 1,
        situation: 'Sie hören eine Information beim Sportverein:',
        frage: 'Was muss man für den neuen Schwimmkurs zuerst tun?',
        dialogue: [{ speaker: 'B', text: 'Wenn Sie sich für unseren Fitness- oder Schwimmkurs anmelden möchten, laden Sie bitte das Formular auf unserer Website herunter und bringen Sie es unterschrieben ins Büro.' }],
        options: ['a) Eine Postkarte schreiben.', 'b) Das Formular online herunterladen.', 'c) Bar im Schwimmbad bezahlen.'],
        correctIndex: 1,
        erklaerung: 'Man lädt zuerst das Anmeldeformular von der Website herunter.'
      },
      {
        id: 'a2m4_h5', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 5', maxPlays: 1,
        situation: 'Ein Gespräch über den neuen Job im Homeoffice:',
        frage: 'Miriam findet es gut, dass sie im Homeoffice keine Fahrzeit zur Arbeit hat.',
        dialogue: [
          { speaker: 'A', text: 'Wie gefällt dir deine neue Arbeit von zu Hause, Miriam?' },
          { speaker: 'B', text: 'Super! Ich spare jeden Tag über eine Stunde Fahrtzeit in der U-Bahn. Nur das gemeinsame Mittagessen mit den Kollegen vermisse ich manchmal.' }
        ],
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Sie freut sich, täglich über eine Stunde Fahrtzeit zu sparen.'
      },
      {
        id: 'a2m4_h6', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 6', maxPlays: 1,
        situation: 'Fortsetzung des Gesprächs:',
        frage: 'Miriam muss fünf Tage pro Woche ins Büro fahren.',
        dialogue: [
          { speaker: 'A', text: 'Musst du denn überhaupt nicht mehr in die Firma?' },
          { speaker: 'B', text: 'Doch, dienstags und donnerstags treffe ich mich mit meinem Team direkt im Büro.' }
        ],
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Sie fährt nur zweimal pro Woche (dienstags und donnerstags) ins Büro.'
      },
      {
        id: 'a2m4_h7', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 7', maxPlays: 2,
        frage: 'Warum möchte Jonas ein neues Konto eröffnen?',
        dialogue: [
          { speaker: 'A', text: 'Brauchst du wirklich ein zweites Bankkonto, Jonas?' },
          { speaker: 'B', text: 'Ja, ich möchte meine Miete und mein Gehalt sauber von meinem Sparkonto für den Urlaub trennen.' }
        ],
        options: ['a) Für seine Urlaubsersparnisse.', 'b) Weil er seine Karte verloren hat.', 'c) Er möchte einen Kredit.'],
        correctIndex: 0,
        erklaerung: 'Er will ein separates Sparkonto für seinen Urlaub führen.'
      },
      {
        id: 'a2m4_h8', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 8', maxPlays: 2,
        frage: 'Was macht Frau De Silva am liebsten mit ihrem Smartphone?',
        dialogue: [
          { speaker: 'A', text: 'Nutzen Sie Ihr Handy viel für soziale Medien?' },
          { speaker: 'B', text: 'Eigentlich kaum. Am liebsten höre ich auf dem Weg zur Arbeit deutsche Podcasts und schlage neue Wörter nach.' }
        ],
        options: ['a) Videos hochladen.', 'b) Podcasts hören und Wörter nachschlagen.', 'c) Computerspiele spielen.'],
        correctIndex: 1,
        erklaerung: 'Sie hört am liebsten deutsche Podcasts und schlägt neue Wörter nach.'
      }
    ],
    lesenQuestions: [
      {
        id: 'a2m4_l1', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 1',
        kontextTitel: 'Mitteilung vom Personalbüro',
        textPassage: 'Liebe Kolleginnen und Kollegen, ab nächsten Monat bieten wir allen Mitarbeitern das „Deutschlandticket“ für Bus und Bahn zum halben Preis an. Wenn Sie Interesse haben, tragen Sie sich bis zum 20. Mai in die Liste im Intranet ein.',
        frage: 'Die Mitarbeiter bekommen das Ticket kostenlos von der Firma.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Sie bekommen es zum halben Preis (50 % Rabatt), nicht kostenlos.'
      },
      {
        id: 'a2m4_l2', teil: 1, nummerLabel: 'Teil 1 · Aufgabe 2',
        kontextTitel: 'Artikel über Flohmärkte in Deutschland',
        textPassage: 'Immer mehr junge Leute in Großstädten kaufen Kleidung, Bücher und Möbel gebraucht auf dem Flohmarkt oder über Kleinanzeigen im Internet. So spart man nicht nur viel Geld, sondern schützt auch die Umwelt, weil weniger Müll entsteht.',
        frage: 'Gebrauchte Sachen zu kaufen ist gut für den Geldbeutel und die Umwelt.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Laut Text spart man Geld und produziert weniger Müll.'
      },
      {
        id: 'a2m4_l3', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 3',
        kontextTitel: 'Portal für Weiterbildung',
        textPassage: 'Kurs A: Bewerbungstraining für Pflegekräfte & Techniker — Lebenslauf schreiben und Vorstellungsgespräche üben (jeden Dienstagabend online).',
        textPassageB: 'Kurs B: Fotografie-Workshop am Bodensee — Drei Tage Naturfotos im Freien machen (inklusive Übernachtung).',
        frage: 'Sie suchen eine neue Arbeitsstelle in Deutschland und möchten lernen, wie man einen guten Lebenslauf schreibt.',
        options: ['Kurs A (Bewerbungstraining)', 'Kurs B (Fotografie-Workshop)'],
        correctIndex: 0,
        erklaerung: 'Kurs A trainiert Lebenslauf und Vorstellungsgespräche.'
      },
      {
        id: 'a2m4_l4', teil: 2, nummerLabel: 'Teil 2 · Aufgabe 4',
        kontextTitel: 'Online-Bank',
        textPassage: 'Bereich A: Dauerauftrag einrichten — Überweisen Sie Ihre monatliche Miete automatisch immer am 1. des Monats.',
        textPassageB: 'Bereich B: Karte sperren — Melden Sie hier sofort den Verlust oder Diebstahl Ihrer Bankkarte rund um die Uhr.',
        frage: 'Sie haben Ihre Geldkarte in der Straßenbahn verloren und müssen sie sofort blockieren lassen.',
        options: ['Bereich A (Dauerauftrag)', 'Bereich B (Karte sperren)'],
        correctIndex: 1,
        erklaerung: 'In Bereich B kann man verlorene Karten sofort sperren lassen.'
      },
      {
        id: 'a2m4_l5', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 5',
        kontextTitel: 'E-Mail von einer Freundin',
        textPassage: 'Liebe Amaya, danke für deine Glückwünsche zur bestandenen Fahrprüfung! Jetzt darf ich endlich Auto fahren. Am Wochenende möchte ich meine Eltern auf dem Land besuchen und dich nächste Woche zum Essen einladen.',
        frage: 'Amaya hat gerade ihre Fahrprüfung bestanden.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 1,
        erklaerung: 'Die Schreiberin der E-Mail hat bestanden und dankt Amaya für die Glückwünsche.'
      },
      {
        id: 'a2m4_l6', teil: 3, nummerLabel: 'Teil 3 · Aufgabe 6',
        kontextTitel: 'Hinweis zur Mülltrennung (Pfand)',
        textPassage: 'Bitte werfen Sie Plastikflaschen mit dem deutschen Pfandzeichen nicht in den Hausmüll! Bringen Sie die leeren Flaschen in den Supermarkt zurück und erhalten Sie 25 Cent pro Flasche am Pfandautomaten.',
        frage: 'Für eine leere Pfandflasche bekommt man im Supermarkt 25 Cent zurück.',
        options: ['Richtig', 'Falsch'],
        correctIndex: 0,
        erklaerung: 'Am Pfandautomaten erhält man 25 Cent pro Pfandflasche zurück.'
      }
    ],
    schreiben: {
      teil1Titel: 'Teil 1 · Kurze Nachricht an den Vermieter (20–30 Wörter)',
      teil1Kontext: 'Seit gestern funktioniert das warme Wasser in Ihrem Badezimmer nicht mehr. Schreiben Sie Ihrem Vermieter Herrn Krause eine kurze SMS.',
      formFields: [
        { id: 's1', label: 'Empfänger', placeholder: 'Herr Krause', sampleValue: 'Herr Krause' },
        { id: 's2', label: 'Ihre Nachricht (Problem + wann Handwerker kommen können + Dank)', placeholder: 'Schreiben Sie hier...', sampleValue: 'Sehr geehrter Herr Krause, seit gestern haben wir leider kein warmes Wasser im Bad. Wann kann ein Handwerker vorbeikommen? Ich bin morgen ab 15 Uhr zu Hause. Vielen Dank! M. Perera' }
      ],
      teil2Titel: 'Teil 2 · Formelle E-Mail an eine Sprachschule (30–40 Wörter)',
      teil2Aufgabe: 'Sie haben sich für das Goethe-Zertifikat A2 angemeldet, müssen den Prüfungstermin aber wegen einer Dienstreise verschieben. Schreiben Sie an das Prüfungsbüro.',
      teil2Punkte: [
        'Nennen Sie Ihr Prüfungsdatum und den Grund für die Verschiebung.',
        'Fragen Sie nach einem neuen Termin im nächsten Monat.',
        'Fragen Sie, ob dadurch zusätzliche Kosten entstehen.'
      ],
      minWords: 32,
      musterloesung: 'Sehr geehrte Damen und Herren,\nich habe mich für die A2-Prüfung am 12. Mai angemeldet. Leider muss ich an diesem Tag eine wichtige Dienstreise machen. Kann ich meine Prüfung bitte auf den Juni verschieben? Entstehen dafür zusätzliche Gebühren?\nMit freundlichen Grüßen\nSanduni Perera'
    },
    sprechenCards: [
      {
        id: 'a2m4_sp1', teil: 1,
        titel: 'Teil 1 · Im Gespräch über Alltag & Medien',
        anweisung: 'Stellen Sie sich gegenseitig Fragen zu mindestens vier Stichpunkten.',
        stichpunkte: ['Handy & Internet', 'Arbeitsweg', 'Lieblingsessen', 'Wochenende'],
        beispielAntwort: '„Wie oft nutzt du dein Smartphone zum Deutschlernen?“ — „Fast jeden Tag im Bus höre ich zehn Minuten lang deutsche Dialoge und lerne zehn neue Karteikarten.“',
        visualTag: 'laptop'
      },
      {
        id: 'a2m4_sp2', teil: 2,
        titel: 'Teil 2 · Über eigene Erfahrungen erzählen (Mein Beruf oder Traumjob)',
        anweisung: 'Sprechen Sie frei über Ihre aktuelle Arbeit oder Ihren Traumberuf in Deutschland.',
        thema: 'Arbeit, Kollegen & Arbeitszeiten',
        stichpunkte: ['Welchen Beruf haben Sie?', 'Wie lange arbeiten Sie pro Tag?', 'Was macht Spaß?', 'Was ist schwierig?'],
        beispielAntwort: 'Ich arbeite seit drei Jahren als Mechatroniker. Meine Schicht beginnt um 7 Uhr morgens und endet um 15:30 Uhr. Mir gefällt die Arbeit im Team sehr gut, weil alle Kollegen hilfsbereit sind. Manchmal muss man allerdings auch am Samstag arbeiten.',
        visualTag: 'work'
      },
      {
        id: 'a2m4_sp3', teil: 3,
        titel: 'Teil 3 · Gemeinsam einen Ausflug nach Berlin planen',
        anweisung: 'Sie möchten am Wochenende mit einem Freund einen Tagesausflug nach Berlin machen. Planen Sie gemeinsam!',
        thema: 'Tagesausflug mit dem Zug',
        stichpunkte: ['Wann fahren wir ab (Zug)?', 'Welche Sehenswürdigkeiten besuchen wir?', 'Wo essen wir zu Mittag?', 'Wer bucht die Tickets?'],
        beispielAntwort: '„Wollen wir am Samstag schon um 8 Uhr mit dem ICE nach Berlin fahren?“ — „Ja gern! Am Vormittag besichtigen wir das Brandenburger Tor und mittags essen wir eine echte Berliner Currywurst. Ich buche heute Abend die Sparpreis-Tickets online!“',
        visualTag: 'train'
      }
    ]
  }
];
