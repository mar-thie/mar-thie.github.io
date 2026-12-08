/* WBL-Übungsraum · Inhalte 1. Lehrjahr
   Hinweis für Autorinnen: Bei "sc" ist die ERSTE Antwort die richtige. Die Reihenfolge wird beim Spielen gemischt.
   Bei "luecke" stehen die Lösungen in {geschweiften Klammern}, "extra" sind zusätzliche falsche Wörter für die Auswahl. */
window.WBL_THEMEN = window.WBL_THEMEN || [];

window.WBL_THEMEN.push({
  id: 'ausbildung',
  titel: 'Berufsausbildung und lebenslanges Lernen',
  jahre: [1],
  intro: 'Duales System, Ausbildungsvertrag, Rechte und Pflichten in der Ausbildung, Fortbildung und Umschulung.',
  stationen: [
    { typ: 'sc', titel: 'Aufwärmen', fragen: [
      { f: 'Welche beiden Lernorte gehören zum dualen Ausbildungssystem?', a: ['Ausbildungsbetrieb und Berufsschule', 'Berufsschule und Kammer', 'Ausbildungsbetrieb und Kammer', 'Berufsschule und Agentur für Arbeit', 'Überbetriebliche Werkstatt und Kammer'], e: '„Dual“ heißt zweigleisig: Gelernt wird im Betrieb und in der Berufsschule. Die Kammer überwacht, ist aber kein Lernort.' },
      { f: 'Welches Gesetz ist die wichtigste rechtliche Grundlage der Berufsausbildung?', a: ['Berufsbildungsgesetz (BBiG)', 'Bürgerliches Gesetzbuch (BGB)', 'Betriebsverfassungsgesetz (BetrVG)', 'Handelsgesetzbuch (HGB)', 'Arbeitszeitgesetz (ArbZG)'], e: 'Das BBiG regelt die Berufsausbildung, z. B. Ausbildungsvertrag, Probezeit und Pflichten.' },
      { f: 'Wie lange darf die Probezeit in der Berufsausbildung dauern?', a: ['1 bis 4 Monate', 'Höchstens 4 Wochen', '2 bis 6 Monate', 'Genau 3 Monate', 'Höchstens 6 Monate'], e: 'Laut BBiG mindestens 1 Monat und höchstens 4 Monate. 6 Monate ist die übliche Höchstgrenze bei Arbeitsverträgen.' },
      { f: 'Wer überwacht, ob die Ausbildung im Betrieb korrekt durchgeführt wird?', a: ['Die zuständige Kammer (z. B. IHK, HWK)', 'Die Berufsschule', 'Die Agentur für Arbeit', 'Der Betriebsrat', 'Das Gewerbeaufsichtsamt'], e: 'Die Kammern genehmigen Ausbildungsverhältnisse, tragen sie ein und überwachen die Ausbildung.' },
      { f: 'Eine Auszubildende muss im 1. Lehrjahr fast nur den Hof fegen. Gegen welche Pflicht verstößt der Betrieb?', a: ['Ausbildungspflicht', 'Vergütungspflicht', 'Freistellungspflicht', 'Schweigepflicht', 'Gehorsamspflicht'], e: 'Der Ausbildende muss alles vermitteln, was für das Ausbildungsziel nötig ist, und darf nur ausbildungsbezogene Aufgaben übertragen.' },
      { f: 'Was gehört NICHT in den Berufsausbildungsvertrag?', a: ['Die Länge der Berufsschulblöcke', 'Die Dauer der Probezeit', 'Die Zahl der Urlaubstage', 'Die Höhe der Ausbildungsvergütung', 'Die tägliche Ausbildungszeit'], e: 'Die Mindestinhalte stehen im BBiG. Wie die Schule ihren Unterricht organisiert, steht nicht im Vertrag.' },
      { f: 'Wie heißt das Bildungsprogramm der EU, das z. B. Auslandspraktika fördert?', a: ['Erasmus+', 'Europass', 'EU-Lernpass', 'Interrail', 'BAföG'], e: 'Erasmus+ fördert Lernen im Ausland. Der Europass ist eine Sammlung von Dokumenten (z. B. Lebenslauf), kein Förderprogramm.' },
      { f: 'Wozu dient der Europass?', a: ['Bewerbungsunterlagen in der EU vergleichbar machen', 'Kostenlose Bahnfahrten für Azubis in allen EU-Ländern ermöglichen', 'Auslandspraktika finanzieren', 'Die Arbeitserlaubnis außerhalb der EU ersetzen', 'Den Gesellenbrief automatisch anerkennen'], e: 'Mit Europass-Dokumenten (Lebenslauf, Zeugniserläuterungen …) werden Qualifikationen EU-weit verständlich.' },
      { f: 'Wann endet die Ausbildung, wenn die Abschlussprüfung vor dem Vertragsende bestanden wird?', a: ['Mit der Bekanntgabe des Prüfungsergebnisses', 'Erst am vertraglich vereinbarten Enddatum, auch wenn die Prüfung bestanden ist', 'Am Ende des Kalenderjahres', 'Nach einer Kündigungsfrist von 4 Wochen', 'Mit der Übergabe des Berufsschulzeugnisses'], e: 'Bei bestandener Prüfung endet das Ausbildungsverhältnis mit der Bekanntgabe des Ergebnisses durch den Prüfungsausschuss.' }
    ]},
    { typ: 'zuordnen', titel: 'Wessen Pflicht?', auftrag: 'Ordne jede Pflicht richtig zu.', kategorien: ['Ausbildender (Betrieb)', 'Auszubildende/r'], items: [
      ['Ausbildungsmittel kostenlos bereitstellen', 0], ['Für die Berufsschule freistellen', 0], ['Ausbildungsvergütung zahlen', 0], ['Ein Zeugnis ausstellen', 0], ['Fürsorge, z. B. Schutz vor Gefahren', 0],
      ['Ausbildungsnachweis (Berichtsheft) führen', 1], ['Betriebsgeheimnisse wahren', 1], ['Die Berufsschule besuchen', 1], ['Mit Werkzeug und Maschinen sorgfältig umgehen', 1], ['Weisungen des Ausbilders befolgen', 1]
    ]},
    { typ: 'luecke', titel: 'Lückentext', texte: [
      { t: 'Der {Ausbildende} ist der Betrieb, der ausbildet. Der {Ausbilder} ist die fachlich geeignete Person, die die Ausbildung tatsächlich durchführt, z. B. ein Meister. Wer den Beruf erlernt, ist der {Auszubildende}.', extra: ['Ausbildungsberater', 'Prüfer'] },
      { t: 'Bei einer {Fortbildung} bildet man sich im erlernten Beruf weiter, z. B. zum Meister oder Techniker. Bei einer {Umschulung} lernt man einen neuen Beruf, weil der alte nicht mehr ausgeübt werden kann. Bedürftige können für eine Ausbildung an Schulen Geld nach dem {BAföG} bekommen.', extra: ['Weiterleitung', 'Probezeit', 'Erasmus+'] }
    ]},
    { typ: 'wf', titel: 'Wahr oder falsch?', aussagen: [
      ['Wer unter 18 ist, braucht für den Ausbildungsvertrag auch die Unterschrift der Eltern bzw. des gesetzlichen Vertreters.', true, 'Richtig. Minderjährige sind nur beschränkt geschäftsfähig.'],
      ['In der Probezeit können beide Seiten jederzeit ohne Kündigungsfrist kündigen, schriftlich.', true, 'Richtig. In der Probezeit ist eine Kündigung ohne Frist möglich, sie muss aber schriftlich sein.'],
      ['Nach der Probezeit darf der Betrieb einer Azubi mit 4 Wochen Frist ordentlich kündigen.', false, 'Falsch. Nach der Probezeit kann der Betrieb nur noch aus wichtigem Grund (fristlos) kündigen. Die 4-Wochen-Frist gilt nur für die Azubi, wenn sie den Beruf aufgibt oder wechselt.'],
      ['Eine Kündigung des Ausbildungsvertrags per WhatsApp ist gültig, wenn der Empfänger sie liest.', false, 'Falsch. Die Kündigung muss schriftlich mit eigenhändiger Unterschrift erfolgen.'],
      ['Die Rechte der einen Vertragsseite sind gleichzeitig die Pflichten der anderen Seite.', true, 'Richtig. Beispiel: Recht auf Vergütung (Azubi) = Vergütungspflicht (Betrieb).'],
      ['Die Berufsschule vermittelt nur Allgemeinbildung, die Fachtheorie lernt man ausschließlich im Betrieb.', false, 'Falsch. Die Berufsschule vermittelt vor allem Fachtheorie und Allgemeinbildung, der Betrieb vor allem Fachpraxis.'],
      ['Mit einer Potenzialanalyse sollen Stärken und Schwächen einer Person herausgefunden werden.', true, 'Richtig, z. B. bei der Berufsorientierung oder im Assessment-Center.']
    ]},
    { typ: 'reihe', titel: 'Der Weg durch die Ausbildung', auftrag: 'Bringe die Schritte in die richtige Reihenfolge.', schritte: [
      'Bewerbung beim Ausbildungsbetrieb', 'Ausbildungsvertrag unterschreiben (vor Beginn der Ausbildung)', 'Eintragung des Vertrags bei der Kammer', 'Probezeit (1 bis 4 Monate)', 'Zwischenprüfung bzw. Teil 1 der Abschlussprüfung', 'Abschlussprüfung und Bekanntgabe des Ergebnisses'
    ]},
    { typ: 'rechnen', titel: 'Rechnen und Fristen', fall: 'Rechne die Fragen rund um Ausbildungsfristen aus. Gib nur Zahlen ein.', schritte: [
      { f: 'Wie viele Monate darf die Probezeit in der Ausbildung höchstens dauern?', l: 4, einheit: 'Monate' },
      { f: 'Eine Azubi möchte den Beruf wechseln. Wie viele Wochen Kündigungsfrist muss sie einhalten?', l: 4, einheit: 'Wochen' },
      { f: 'Nach der Ausbildung wird ein neuer Arbeitsvertrag mit Probezeit geschlossen. Wie viele Monate darf diese höchstens dauern?', l: 6, einheit: 'Monate' },
      { f: 'Eine Ausbildung dauert 3,5 Jahre. Wie viele Monate sind das?', l: 42, einheit: 'Monate' }
    ]},
    { typ: 'fehler', titel: 'Fehler-Detektiv', auftrag: 'Ein Mitschüler hat einen Spickzettel geschrieben. Klicke alle Sätze an, die FALSCH sind.', saetze: [
      ['Im dualen System lernen Azubis im Betrieb und in der Berufsschule.', false, ''],
      ['Die Probezeit in der Ausbildung dauert immer genau 6 Monate.', true, 'Sie dauert 1 bis 4 Monate.'],
      ['Der Betrieb muss die Azubi für die Berufsschule freistellen.', false, ''],
      ['Ausbildungsmittel wie Werkzeug muss die Azubi selbst bezahlen.', true, 'Der Betrieb muss Ausbildungsmittel kostenlos bereitstellen.'],
      ['Die Kammer überwacht die Ausbildung im Betrieb.', false, ''],
      ['Über Betriebsgeheimnisse darf man nach Feierabend frei sprechen.', true, 'Die Schweigepflicht gilt auch außerhalb der Arbeitszeit.']
    ]},
    { typ: 'offen', titel: 'Offene Aufgaben', aufgaben: [
      { f: 'Nennen Sie je zwei Vorteile und zwei Nachteile des dualen Ausbildungssystems.', punkte: ['Vorteil: enge Verbindung von Theorie und Praxis', 'Vorteil: abwechslungsreich / Azubi verdient Geld / Steuerzahler sparen', 'Nachteil: Angebot und Nachfrage an Ausbildungsplätzen passen nicht zusammen', 'Nachteil: Qualität der Betriebe ist unterschiedlich / Abstimmung Schule–Betrieb schwierig'] },
      { f: 'Warum ist lebenslanges Lernen heute wichtig? Nennen Sie zwei Gründe.', punkte: ['Technischer Wandel, neue Maschinen und Verfahren', 'Beruflicher Aufstieg, mehr Lohn', 'Sicherheit vor Arbeitslosigkeit bzw. bessere Chancen bei einem Berufswechsel'] }
    ]}
  ]
});

window.WBL_THEMEN.push({
  id: 'lohn',
  titel: 'Lohnabrechnung und Sozialversicherungen',
  jahre: [1],
  intro: 'Vom Brutto zum Netto, die fünf Sozialversicherungen, Solidaritätsprinzip und Generationenvertrag.',
  stationen: [
    { typ: 'sc', titel: 'Aufwärmen', fragen: [
      { f: 'Welche Versicherung gehört NICHT zu den gesetzlichen Sozialversicherungen?', a: ['Haftpflichtversicherung', 'Pflegeversicherung', 'Unfallversicherung', 'Arbeitslosenversicherung', 'Rentenversicherung'], e: 'Die Haftpflichtversicherung ist eine freiwillige Individualversicherung.' },
      { f: 'Welche Sozialversicherung bezahlt der Arbeitgeber allein?', a: ['Unfallversicherung', 'Krankenversicherung', 'Pflegeversicherung', 'Rentenversicherung', 'Arbeitslosenversicherung'], e: 'Die Beiträge zur gesetzlichen Unfallversicherung (Berufsgenossenschaft) zahlt zu 100 % der Arbeitgeber.' },
      { f: 'Wer ist Träger der gesetzlichen Unfallversicherung?', a: ['Berufsgenossenschaften und Unfallkassen', 'Die Krankenkassen', 'Die Bundesagentur für Arbeit', 'Die Deutsche Rentenversicherung', 'Private Versicherungsgesellschaften, die der Arbeitgeber auswählt'], e: 'In der Steine- und Erdenindustrie ist das z. B. die BG RCI, im Bauhandwerk die BG BAU.' },
      { f: 'Wonach richtet sich die Höhe der Sozialversicherungsbeiträge?', a: ['Nach dem Bruttolohn', 'Nach dem Nettolohn', 'Nach dem Alter der Versicherten', 'Nach dem persönlichen Krankheitsrisiko', 'Nach der Zahl der Arbeitsunfälle im Betrieb'], e: 'Solidaritätsprinzip: Wer mehr verdient, zahlt mehr, die Leistungen richten sich nach dem Bedarf.' },
      { f: 'Wie lange muss man mindestens in die Rentenversicherung eingezahlt haben, um eine Regelaltersrente zu bekommen?', a: ['5 Jahre', '3 Jahre', '10 Jahre', '15 Jahre', '45 Jahre'], e: 'Die Mindestversicherungszeit (Wartezeit) für die Regelaltersrente beträgt 5 Jahre. 45 Jahre sind für die Rente für besonders langjährig Versicherte nötig.' },
      { f: 'Welche Leistung zahlt die Arbeitslosenversicherung?', a: ['Kurzarbeitergeld', 'Krankengeld', 'Waisenrente', 'Verletztengeld', 'Pflegegeld'], e: 'Die Bundesagentur für Arbeit zahlt z. B. Arbeitslosengeld I, Kurzarbeitergeld und fördert die Weiterbildung.' },
      { f: 'Ab wann zahlt die Krankenkasse Krankengeld, wenn man arbeitsunfähig ist?', a: ['Nach 6 Wochen Lohnfortzahlung durch den Arbeitgeber', 'Ab dem ersten Krankheitstag', 'Ab dem vierten Krankheitstag, sobald ein ärztliches Attest vorliegt', 'Erst nach einem Krankenhausaufenthalt', 'Nach 6 Monaten Krankheit'], e: 'Zuerst zahlt der Arbeitgeber bis zu 6 Wochen den Lohn weiter, danach zahlt die Krankenkasse Krankengeld.' },
      { f: 'Welche Berufsgruppe ist NICHT rentenversicherungspflichtig?', a: ['Beamte', 'Auszubildende', 'Kellnerinnen', 'Aufbereitungsmechaniker', 'Bodenleger'], e: 'Beamte bekommen eine Pension vom Staat und zahlen nicht in die gesetzliche Rentenversicherung ein.' },
      { f: 'Was ist eine „Überversicherung“?', a: ['Die Versicherungssumme ist höher als der Wert der Sache', 'Man hat zwei Krankenversicherungen gleichzeitig', 'Der Wert der Sache ist höher als die Versicherungssumme', 'Der Arbeitgeber zahlt mehr als 50 % der Beiträge', 'Man ist in der Unfallversicherung doppelt versichert'], e: 'Bei Überversicherung zahlt man unnötig hohe Beiträge, denn ersetzt wird höchstens der tatsächliche Wert.' }
    ]},
    { typ: 'zuordnen', titel: 'Welche Versicherung zahlt?', auftrag: 'Ordne jede Leistung der richtigen Sozialversicherung zu.', kategorien: ['Krankenversicherung', 'Rentenversicherung', 'Arbeitslosenversicherung', 'Pflegeversicherung', 'Unfallversicherung'], items: [
      ['Vorsorgeuntersuchung beim Hausarzt', 0], ['Krankengeld ab der 7. Woche', 0],
      ['Altersrente', 1], ['Witwenrente', 1],
      ['Arbeitslosengeld I', 2], ['Kurzarbeitergeld', 2],
      ['Häusliche Pflege nach Pflegegrad', 3],
      ['Heilbehandlung nach einem Wegeunfall', 4], ['Verletztenrente nach einem Arbeitsunfall', 4]
    ]},
    { typ: 'luecke', titel: 'Lückentext', texte: [
      { t: 'Vom {Bruttolohn} werden Steuern und Beiträge zur Sozialversicherung abgezogen. Was übrig bleibt, ist der {Nettolohn}. Merkhilfe: Brutto = „brutal viel“, Netto = „net so viel“. In Deutschland gibt es {sechs} Lohnsteuerklassen.', extra: ['Ecklohn', 'fünf', 'vier'] },
      { t: 'Beim {Generationenvertrag} zahlen die heute Berufstätigen mit ihren Beiträgen die Renten der heutigen Rentner. Durch den {demografischen Wandel} gibt es immer mehr Ältere und immer weniger Junge. Die Sozialversicherung ist eine {Pflichtversicherung}, eine Hausratversicherung dagegen eine freiwillige Individualversicherung.', extra: ['Tarifvertrag', 'Strukturwandel', 'Sachversicherung'] }
    ]},
    { typ: 'wf', titel: 'Wahr oder falsch?', aussagen: [
      ['Kranken-, Renten-, Arbeitslosen- und Pflegeversicherung werden grundsätzlich etwa zur Hälfte von Arbeitnehmer und Arbeitgeber bezahlt.', true, 'Richtig. Ausnahmen gibt es z. B. beim Zuschlag für Kinderlose in der Pflegeversicherung, den der Arbeitnehmer allein trägt.'],
      ['Ein Unfall auf dem direkten Weg zur Arbeit ist über die gesetzliche Unfallversicherung versichert.', true, 'Richtig. Das ist ein Wegeunfall.'],
      ['Wer mehr verdient, bekommt bei der Krankenkasse eine bessere Behandlung.', false, 'Falsch. Beiträge richten sich nach dem Einkommen, die Leistungen nach dem Bedarf (Solidaritätsprinzip).'],
      ['Arbeitslosengeld I bekommt nur, wer vorher in die Arbeitslosenversicherung eingezahlt hat.', true, 'Richtig: mindestens 12 Monate in den letzten 30 Monaten (Anwartschaftszeit).'],
      ['Arbeitslosengeld I wird unbegrenzt lange gezahlt.', false, 'Falsch. ALG I ist zeitlich begrenzt. Danach gibt es nur noch die staatliche Grundsicherung.'],
      ['Die Sozialversicherungsbeiträge muss der Arbeitnehmer selbst an die Krankenkasse überweisen.', false, 'Falsch. Der Arbeitgeber behält die Beiträge ein und führt sie ab.'],
      ['Eine Hausratversicherung ist eine Sachversicherung.', true, 'Richtig. Sie versichert Sachen, z. B. Möbel und Kleidung.']
    ]},
    { typ: 'rechnen', titel: 'Lohnabrechnung', fall: 'Ein Facharbeiter verdient 2.400,00 € brutto im Monat. Rechne mit diesen vereinfachten Arbeitnehmeranteilen: Krankenversicherung 8,75 %, Rentenversicherung 9,3 %, Arbeitslosenversicherung 1,3 %, Pflegeversicherung 1,8 %. Die Lohnsteuer beträgt 180,00 €, Kirchensteuer fällt nicht an. Runde auf Cent.', schritte: [
      { f: 'Beitrag zur Krankenversicherung', l: 210.00, einheit: '€', hilfe: '2.400 € × 8,75 % = 2.400 × 0,0875' },
      { f: 'Beitrag zur Rentenversicherung', l: 223.20, einheit: '€', hilfe: '2.400 € × 9,3 %' },
      { f: 'Beitrag zur Arbeitslosenversicherung', l: 31.20, einheit: '€', hilfe: '2.400 € × 1,3 %' },
      { f: 'Beitrag zur Pflegeversicherung', l: 43.20, einheit: '€', hilfe: '2.400 € × 1,8 %' },
      { f: 'Sozialversicherung gesamt (Arbeitnehmeranteil)', l: 507.60, einheit: '€', hilfe: 'Alle vier Beiträge addieren' },
      { f: 'Nettolohn', l: 1712.40, einheit: '€', hilfe: 'Brutto − Sozialversicherung − Lohnsteuer' },
      { f: 'Wie viel zahlt der Arbeitgeber zusätzlich für die Krankenversicherung (gleich hoher Anteil)?', l: 210.00, einheit: '€', hilfe: 'Der Arbeitgeber trägt hier den gleichen Anteil wie der Arbeitnehmer.' }
    ]},
    { typ: 'reihe', titel: 'Vom Brutto zum Netto', auftrag: 'Bringe die Schritte einer Lohnabrechnung in die richtige Reihenfolge.', schritte: [
      'Grundlohn ermitteln (Stunden × Stundenlohn)', 'Zulagen und Zuschläge addieren = Bruttolohn', 'Lohnsteuer (und ggf. Kirchensteuer) abziehen', 'Arbeitnehmeranteile zur Sozialversicherung abziehen', 'Ergebnis: Nettolohn', 'Nettolohn wird aufs Konto überwiesen'
    ]},
    { typ: 'fehler', titel: 'Fehler-Detektiv', auftrag: 'Auf diesem Infoblatt haben sich Fehler eingeschlichen. Klicke alle falschen Sätze an.', saetze: [
      ['Es gibt fünf Zweige der gesetzlichen Sozialversicherung.', false, ''],
      ['Träger der Rentenversicherung ist die Bundesagentur für Arbeit.', true, 'Träger ist die Deutsche Rentenversicherung. Die Bundesagentur für Arbeit ist für die Arbeitslosenversicherung zuständig.'],
      ['Pflegekassen sind bei den Krankenkassen angesiedelt.', false, ''],
      ['Die Unfallversicherung zahlen Arbeitnehmer und Arbeitgeber je zur Hälfte.', true, 'Die Unfallversicherung zahlt der Arbeitgeber allein.'],
      ['Die Sozialversicherung ist für die meisten Arbeitnehmer Pflicht.', false, ''],
      ['Beim Solidaritätsprinzip zahlt jeder den gleichen Euro-Betrag.', true, 'Die Beiträge sind ein Prozentsatz vom Bruttolohn. Wer mehr verdient, zahlt mehr.']
    ]},
    { typ: 'offen', titel: 'Offene Aufgaben', aufgaben: [
      { f: 'Erklären Sie den Unterschied zwischen Arbeitslosengeld I und der staatlichen Grundsicherung (früher Hartz IV bzw. Bürgergeld).', punkte: ['ALG I ist eine Versicherungsleistung (vorher Beiträge gezahlt)', 'Höhe richtet sich nach dem letzten Nettoeinkommen', 'ALG I ist zeitlich begrenzt', 'Grundsicherung zahlt der Staat aus Steuern, um das Existenzminimum zu sichern'] },
      { f: 'Erklären Sie den Generationenvertrag und das Problem durch den demografischen Wandel.', punkte: ['Berufstätige zahlen mit ihren Beiträgen die Renten der heutigen Rentner', 'Es gibt immer mehr Rentner und weniger Beitragszahler', 'Folge: höhere Beiträge, niedrigere Renten oder späterer Rentenbeginn'] }
    ]}
  ]
});

window.WBL_THEMEN.push({
  id: 'vertrag',
  titel: 'Rechtsgeschäfte und Vertragsrecht',
  jahre: [1],
  intro: 'Rechts- und Geschäftsfähigkeit, Willenserklärungen, Formvorschriften, Nichtigkeit, Anfechtbarkeit und Kaufvertrag.',
  stationen: [
    { typ: 'sc', titel: 'Aufwärmen', fragen: [
      { f: 'Ab wann ist ein Mensch rechtsfähig?', a: ['Ab der Vollendung der Geburt', 'Ab dem 7. Geburtstag', 'Ab dem 18. Geburtstag', 'Ab der Eintragung ins Melderegister', 'Ab dem 16. Geburtstag'], e: 'Rechtsfähig (Träger von Rechten und Pflichten) ist jeder Mensch von der Geburt bis zum Tod.' },
      { f: 'Ein 4-jähriges Kind kauft sich allein ein Spielzeug. Das Rechtsgeschäft ist …', a: ['nichtig', 'schwebend unwirksam', 'anfechtbar', 'voll gültig', 'nur mit Kassenbon gültig'], e: 'Kinder unter 7 Jahren sind geschäftsunfähig. Ihre Rechtsgeschäfte sind von Anfang an nichtig (Ausnahme: Botengang).' },
      { f: 'Wer ist eine juristische Person des Privatrechts?', a: ['Eine GmbH', 'Eine Richterin', 'Eine Stadt', 'Ein Bundesland', 'Ein Notar'], e: 'GmbH, AG oder eingetragener Verein sind juristische Personen des Privatrechts. Städte und Länder gehören zum öffentlichen Recht.' },
      { f: 'Welches Rechtsgeschäft ist einseitig?', a: ['Kündigung', 'Mietvertrag', 'Kaufvertrag', 'Arbeitsvertrag', 'Werkvertrag'], e: 'Bei der Kündigung gibt nur eine Seite ihren Willen ab. Verträge brauchen zwei übereinstimmende Willenserklärungen.' },
      { f: 'Welches Rechtsgeschäft muss notariell beurkundet werden?', a: ['Kauf eines Grundstücks', 'Kauf eines Gebrauchtwagens', 'Abschluss eines Ausbildungsvertrags', 'Kündigung eines Arbeitsvertrags', 'Miete einer Wohnung'], e: 'Grundstückskauf und Ehevertrag brauchen die notarielle Beurkundung. Kündigung und Ausbildungsvertrag brauchen „nur“ die Schriftform.' },
      { f: 'Ein Autohändler verkauft ein Unfallauto als „unfallfrei“. Das Geschäft ist …', a: ['anfechtbar wegen arglistiger Täuschung', 'nichtig wegen Formmangel', 'von Anfang an nichtig wegen Verstoßes gegen die guten Sitten', 'schwebend unwirksam', 'ein Scheingeschäft'], e: 'Arglistige Täuschung macht ein Geschäft anfechtbar. Angefochten werden kann innerhalb eines Jahres nach Entdeckung.' },
      { f: 'Wer ist Besitzer einer Sache?', a: ['Wer die tatsächliche Gewalt über die Sache hat', 'Wer die Sache gekauft und bezahlt hat', 'Wer im Kaufvertrag als Käufer steht', 'Wer die rechtliche Gewalt über die Sache hat', 'Wer die Sache versichert hat'], e: 'Besitz = tatsächliche Gewalt (ich habe es gerade). Eigentum = rechtliche Gewalt (es gehört mir).' },
      { f: 'Wodurch kommt ein Kaufvertrag zustande?', a: ['Durch Antrag und Annahme', 'Durch die Übergabe der Ware', 'Erst durch die Bezahlung', 'Durch eine Unterschrift beim Notar', 'Durch den Eintrag ins Handelsregister'], e: 'Zwei übereinstimmende Willenserklärungen: Antrag (Angebot) und Annahme.' },
      { f: 'Welche Verjährungsfrist gilt regelmäßig für Ansprüche, z. B. eine offene Rechnung?', a: ['3 Jahre ab Ende des Jahres', '2 Jahre ab Übergabe', '30 Jahre ab Rechnungsdatum', '5 Jahre ab Rechnungsdatum', '6 Monate ab Lieferung'], e: 'Die regelmäßige Verjährungsfrist beträgt 3 Jahre und beginnt am Ende des Jahres, in dem der Anspruch entstanden ist.' }
    ]},
    { typ: 'zuordnen', titel: 'Nichtig oder anfechtbar?', auftrag: 'Ordne jeden Fall richtig zu.', kategorien: ['Nichtig (von Anfang an)', 'Anfechtbar', 'Gültig'], items: [
      ['Ein Arbeitsvertrag wird mündlich gekündigt.', 0], ['Jemand verkauft im Scherz sein Motorrad für 1 €, und jeder merkt den Spaß.', 0], ['Ein Kredit wird zu Wucherzinsen von 50 % vergeben.', 0], ['Verkauf von Raubkopien', 0],
      ['Ein Kunde bestellt aus Versehen 100 statt 10 Eimer Farbe.', 1], ['Ein Verkäufer droht dem Kunden, damit er unterschreibt.', 1],
      ['Ein 5-Jähriger kauft mit Einkaufszettel der Eltern Brötchen (Botengang).', 2], ['Eine 16-Jährige nimmt einen geschenkten 50-€-Schein an.', 2]
    ]},
    { typ: 'luecke', titel: 'Lückentext', texte: [
      { t: 'Kinder von 0 bis 6 Jahren sind {geschäftsunfähig}. Von 7 bis 17 Jahren ist man {beschränkt geschäftsfähig}: Rechtsgeschäfte sind {schwebend unwirksam}, bis die Eltern zustimmen. Ausnahme: Man bezahlt mit eigenen Mitteln, z. B. dem {Taschengeld}. Ab 18 ist man voll geschäftsfähig.', extra: ['rechtsunfähig', 'anfechtbar', 'Ratenkauf'] },
      { t: 'Beim {Eigentumsvorbehalt} bleibt der Verkäufer Eigentümer, bis die Ware vollständig bezahlt ist. Die {AGB} sind das „Kleingedruckte“ eines Vertrags. Bei einem Haustürgeschäft hat der Käufer ein {Widerrufsrecht} von 14 Tagen.', extra: ['Schadensersatz', 'Kaufvertrag'] }
    ]},
    { typ: 'wf', titel: 'Wahr oder falsch?', aussagen: [
      ['Unter Kaufleuten kann Schweigen als Zustimmung gelten.', true, 'Richtig, z. B. beim kaufmännischen Bestätigungsschreiben. Unter Privatleuten gilt Schweigen grundsätzlich als Ablehnung.'],
      ['Ein Testament ist eine empfangsbedürftige Willenserklärung.', false, 'Falsch. Ein Testament ist nicht empfangsbedürftig. Eine Kündigung dagegen schon.'],
      ['Eine Schenkung ist ein einseitig verpflichtender Vertrag.', true, 'Richtig. Nur der Schenkende hat eine Pflicht.'],
      ['Wer ein Fahrrad leiht, wird dadurch Eigentümer des Fahrrads.', false, 'Falsch. Er wird nur Besitzer.'],
      ['Ein Kaufvertrag über einen Gebrauchtwagen kann auch mündlich geschlossen werden.', true, 'Richtig. Es gilt Formfreiheit. Schriftlich ist es bei Streit aber besser.'],
      ['Ansprüche wegen Sachmängeln beim Kauf verjähren in der Regel nach 2 Jahren ab Übergabe der Ware.', true, 'Richtig (gesetzliche Gewährleistung).'],
      ['Nach der Verjährung ist die Schuld automatisch gelöscht.', false, 'Falsch. Der Schuldner darf die Leistung aber verweigern (Einrede der Verjährung).']
    ]},
    { typ: 'zuordnen', titel: 'Welche Vertragsart?', auftrag: 'Welcher Vertrag passt zur Situation?', kategorien: ['Mietvertrag', 'Leihvertrag', 'Pachtvertrag', 'Darlehensvertrag', 'Werkvertrag', 'Dienstvertrag'], items: [
      ['Eine Familie zahlt monatlich für eine Wohnung.', 0],
      ['Ein Nachbar überlässt dir seine Leiter kostenlos für das Wochenende.', 1],
      ['Ein Landwirt nutzt gegen Geld ein Feld und erntet darauf.', 2],
      ['Die Bank zahlt 10.000 € aus, die zurückgezahlt werden müssen, plus Zinsen.', 3],
      ['Ein Bodenleger schuldet einen fertig verlegten Boden.', 4],
      ['Eine Nachhilfelehrerin unterrichtet pro Stunde, ein Erfolg ist nicht geschuldet.', 5]
    ]},
    { typ: 'rechnen', titel: 'Fristen berechnen', fall: 'Gib jeweils nur die Zahl (z. B. das Jahr) ein.', schritte: [
      { f: 'Eine Rechnung wird am 14.05.2025 fällig. Die regelmäßige Verjährungsfrist beginnt am Jahresende. In welchem Jahr endet sie (am 31.12.)?', l: 2028, einheit: '', hilfe: 'Beginn: 31.12.2025, plus 3 Jahre' },
      { f: 'Eine Waschmaschine wird am 10.03.2026 übergeben. Bis zu welchem Jahr kann man Sachmängel geltend machen (Gewährleistung 2 Jahre)?', l: 2028, einheit: '', hilfe: 'Ab Übergabe 2 Jahre' },
      { f: 'Ein Gerichtsurteil (vollstreckbarer Titel) stammt aus dem Jahr 2026. Nach wie vielen Jahren verjährt der Anspruch daraus?', l: 30, einheit: 'Jahre' },
      { f: 'Ein Staubsauger wird an der Haustür verkauft. Wie viele Tage hat man Zeit für den Widerruf?', l: 14, einheit: 'Tage' }
    ]},
    { typ: 'offen', titel: 'Offene Aufgaben', aufgaben: [
      { f: 'Erläutern Sie den Begriff „schwebend unwirksam“.', punkte: ['Betrifft beschränkt Geschäftsfähige (7–17 Jahre)', 'Das Geschäft ist zunächst weder gültig noch ungültig', 'Es wird gültig, wenn die gesetzlichen Vertreter zustimmen, sonst ist es unwirksam'] },
      { f: 'Nennen Sie je drei Gründe für Nichtigkeit und für Anfechtbarkeit.', punkte: ['Nichtig: Verstoß gegen ein Gesetz / gegen die guten Sitten', 'Nichtig: Geschäftsunfähigkeit, Formmangel, Scherz- oder Scheingeschäft', 'Anfechtbar: arglistige Täuschung, widerrechtliche Drohung', 'Anfechtbar: Irrtum oder falsche Übermittlung'] }
    ]}
  ]
});
