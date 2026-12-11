/* WBL-Übungsraum · Inhalte Arbeitsrecht (1. + 3. Lehrjahr) und 2. Lehrjahr
   Bei "sc" ist die ERSTE Antwort die richtige. Die Reihenfolge wird beim Spielen gemischt. */
window.WBL_THEMEN = window.WBL_THEMEN || [];

window.WBL_THEMEN.push({
  id: 'arbeitsrecht',
  titel: 'Arbeitsrecht und sozialer Arbeitsschutz',
  jahre: [1, 3],
  intro: 'Bewerbung, Arbeitsvertrag, Kündigung und Kündigungsschutz, Arbeitszeit, Jugend- und Mutterschutz.',
  stationen: [
    { typ: 'sc', titel: 'Aufwärmen', fragen: [
      { f: 'Welches Arbeitszeugnis bewertet auch Leistung und Verhalten?', a: ['Das qualifizierte Arbeitszeugnis', 'Das einfache Arbeitszeugnis', 'Das Zwischenzeugnis der Berufsschule', 'Die Arbeitsbescheinigung', 'Der Ausbildungsnachweis'], e: 'Das einfache Zeugnis nennt nur Art und Dauer der Tätigkeit. Das qualifizierte bewertet zusätzlich Leistung und Verhalten.' },
      { f: 'Im Zeugnis steht: „… hat die übertragenen Arbeiten zu unserer Zufriedenheit erledigt.“ Welche Note ist gemeint?', a: ['Ausreichend (4)', 'Sehr gut (1)', 'Gut (2)', 'Befriedigend (3)', 'Ungenügend (6)'], e: 'Zeugnissprache: „stets zu unserer vollsten Zufriedenheit“ = 1, „zu unserer Zufriedenheit“ = 4.' },
      { f: 'Welche Frage ist im Vorstellungsgespräch in der Regel unzulässig?', a: ['„Sind Sie schwanger?“', '„Welche Abschlüsse haben Sie?“', '„Haben Sie einen Führerschein der Klasse B?“', '„Wann können Sie anfangen?“', '„Welche Maschinen haben Sie schon bedient?“'], e: 'Unzulässig sind z. B. Fragen nach Schwangerschaft, Religion, Partei- oder Gewerkschaftszugehörigkeit.' },
      { f: 'Wie lange beträgt die Kündigungsfrist in der Probezeit eines Arbeitsvertrags?', a: ['2 Wochen', '4 Wochen zum Monatsende', '1 Monat', 'Es gibt keine Frist', '6 Wochen zum Quartalsende'], e: 'In der Probezeit (höchstens 6 Monate) gilt eine Frist von 2 Wochen für beide Seiten.' },
      { f: 'Wie lautet die gesetzliche Grundkündigungsfrist für Arbeitnehmer?', a: ['4 Wochen zum 15. oder zum Monatsende', '2 Wochen zum Wochenende', '4 Wochen zum Monatsende, aber nur in Betrieben mit mehr als 10 Beschäftigten', '6 Wochen zum Monatsende', '1 Woche zu jedem Tag'], e: '§ 622 BGB: 4 Wochen zum 15. oder zum Ende eines Kalendermonats.' },
      { f: 'Ein Arbeitnehmer ist seit 11 Jahren im Betrieb. Welche Kündigungsfrist gilt für eine Kündigung durch den Arbeitgeber?', a: ['4 Monate zum Monatsende', '1 Monat zum Monatsende', '3 Monate zum Monatsende', '5 Monate zum Monatsende', '7 Monate zum Monatsende'], e: 'Ab 10 Jahren Betriebszugehörigkeit: 4 Monate zum Monatsende (ab 12 Jahren: 5 Monate).' },
      { f: 'Innerhalb welcher Frist muss man Kündigungsschutzklage beim Arbeitsgericht erheben?', a: ['3 Wochen nach Zugang der Kündigung', '2 Wochen nach Zugang der Kündigung', '4 Wochen nach Ende des Arbeitsverhältnisses', '3 Monate nach Zugang der Kündigung', '1 Jahr nach Zugang der Kündigung'], e: 'Die Klage muss innerhalb von 3 Wochen eingehen, sonst gilt die Kündigung als wirksam.' },
      { f: 'Welche Personengruppe hat KEINEN besonderen Kündigungsschutz?', a: ['Mitarbeiter mit über 5 Jahren Betriebszugehörigkeit', 'Schwangere', 'Schwerbehinderte Menschen', 'Betriebsratsmitglieder', 'Auszubildende nach der Probezeit'], e: 'Eine lange Betriebszugehörigkeit verlängert die Kündigungsfrist, ist aber kein besonderer Kündigungsschutz.' },
      { f: 'Wie lange muss die Ruhezeit zwischen zwei Arbeitstagen bei Erwachsenen mindestens sein?', a: ['11 Stunden', '8 Stunden', '10 Stunden', '12 Stunden', '14 Stunden'], e: 'Erwachsene: 11 Stunden (ArbZG). Jugendliche: 12 Stunden (JArbSchG).' },
      { f: 'Wann darf ein 16-Jähriger nach dem JArbSchG grundsätzlich arbeiten?', a: ['Zwischen 6 und 20 Uhr', 'Zwischen 5 und 22 Uhr', 'Zwischen 7 und 18 Uhr', 'Zwischen 8 und 17 Uhr', 'Rund um die Uhr, wenn die Eltern zustimmen'], e: 'Grundsatz: 6 bis 20 Uhr. Ausnahmen gibt es z. B. in Bäckereien, Gastronomie und Landwirtschaft für Ältere ab 16.' }
    ]},
    { typ: 'zuordnen', titel: 'Welches Gesetz?', auftrag: 'Ordne jede Regel dem passenden Gesetz zu.', kategorien: ['ArbZG', 'JArbSchG', 'MuSchG', 'BUrlG', 'KSchG'], items: [
      ['Höchstens 10 Stunden Arbeit pro Tag für Erwachsene', 0], ['30 Minuten Pause bei mehr als 6 Stunden Arbeit (Erwachsene)', 0],
      ['Arbeitsende für 15-Jährige spätestens 20 Uhr', 1], ['12 Stunden Ruhezeit für Minderjährige', 1],
      ['Beschäftigungsverbot 8 Wochen nach der Entbindung', 2],
      ['Mindestens 24 Werktage Urlaub', 3],
      ['Kündigung muss sozial gerechtfertigt sein (Person, Verhalten, Betrieb)', 4]
    ]},
    { typ: 'zuordnen', titel: 'Kündigungsgründe', auftrag: 'Ist der Grund personen-, verhaltens- oder betriebsbedingt?', kategorien: ['Personenbedingt', 'Verhaltensbedingt', 'Betriebsbedingt'], items: [
      ['Lange Krankheit ohne Aussicht auf Besserung', 0], ['Fehlende Eignung für die Tätigkeit trotz Schulung', 0],
      ['Häufige Unpünktlichkeit nach Abmahnung', 1], ['Arbeitsverweigerung', 1], ['Alkohol bei der Arbeit am Radlader', 1],
      ['Schlechte Auftragslage, ein Werk wird stillgelegt', 2], ['Neue Produktionsanlage ersetzt Arbeitsplätze', 2]
    ]},
    { typ: 'luecke', titel: 'Lückentext', texte: [
      { t: 'Ein Arbeitsverhältnis endet durch {Zeitablauf} (bei Befristung), durch einen {Aufhebungsvertrag} im gegenseitigen Einvernehmen oder durch {Kündigung}. Eine fristlose Kündigung ist nur aus {wichtigem Grund} möglich, z. B. bei Diebstahl. Sie muss innerhalb von {2 Wochen} nach Kenntnis des Grundes erfolgen.', extra: ['Abmahnung', '4 Wochen', 'Tarifvertrag'] },
      { t: 'Eine Befristung ohne sachlichen Grund ist höchstens für {2 Jahre} erlaubt und darf in dieser Zeit höchstens {dreimal} verlängert werden. Wird die Befristung nicht {schriftlich} vereinbart, gilt der Vertrag als unbefristet.', extra: ['5 Jahre', 'zweimal', 'mündlich'] }
    ]},
    { typ: 'wf', titel: 'Wahr oder falsch?', aussagen: [
      ['Ein Arbeitsvertrag kann grundsätzlich auch mündlich geschlossen werden.', true, 'Richtig. Der Arbeitgeber muss die wesentlichen Bedingungen aber schriftlich nachweisen (Nachweisgesetz).'],
      ['Schichtzeit und Arbeitszeit sind dasselbe.', false, 'Falsch. Die Schichtzeit enthält auch die Pausen, die Arbeitszeit nicht.'],
      ['Bei einer Arbeitszeit von mehr als 9 Stunden müssen Erwachsene mindestens 45 Minuten Pause machen.', true, 'Richtig. 6–9 Stunden: 30 Minuten, über 9 Stunden: 45 Minuten.'],
      ['Jugendliche müssen spätestens nach 6 Stunden Arbeit die erste Pause machen.', false, 'Falsch. Spätestens nach 4,5 Stunden.'],
      ['Ein Berufsschultag mit mehr als 5 Unterrichtsstunden zählt einmal pro Woche als voller Arbeitstag.', true, 'Richtig. Er wird mit der durchschnittlichen täglichen Arbeitszeit angerechnet.'],
      ['Schwerbehinderte Menschen haben Anspruch auf 5 zusätzliche Urlaubstage.', true, 'Richtig (bei einer 5-Tage-Woche).'],
      ['Eltern können zusammen bis zu 14 Monate Basis-Elterngeld bekommen, wenn sich beide beteiligen.', true, 'Richtig: 12 Monate plus 2 Partnermonate.'],
      ['Ein Aufhebungsvertrag hat nie Folgen für das Arbeitslosengeld.', false, 'Falsch. Es kann eine Sperrzeit beim Arbeitslosengeld geben.']
    ]},
    { typ: 'rechnen', titel: 'Arbeitszeit und Fristen', fall: 'Rechne mit den gesetzlichen Regeln. Gib nur Zahlen ein.', schritte: [
      { f: 'Ein 17-jähriger Azubi arbeitet 7 Stunden. Wie viele Minuten Pause stehen ihm mindestens zu?', l: 60, einheit: 'Min.', hilfe: 'JArbSchG: 4,5–6 Std. = 30 Min., mehr als 6 Std. = 60 Min.' },
      { f: 'Eine 25-jährige Facharbeiterin arbeitet 9,5 Stunden. Wie viele Minuten Pause muss sie mindestens machen?', l: 45, einheit: 'Min.', hilfe: 'ArbZG: über 9 Stunden = 45 Minuten' },
      { f: 'Eine Schicht dauert von 6:00 bis 14:30 Uhr, die Pause 30 Minuten. Wie viele Stunden beträgt die Arbeitszeit?', l: 8, einheit: 'Std.', hilfe: 'Schichtzeit 8,5 Std. minus Pause' },
      { f: 'Wie viele Stunden dürfen Erwachsene nach dem ArbZG höchstens pro Woche arbeiten (6 Werktage × 8 Std.)?', l: 48, einheit: 'Std.' },
      { f: 'Ein Arbeitnehmer ist 5 Jahre im Betrieb. Wie viele Monate Kündigungsfrist hat der Arbeitgeber?', l: 2, einheit: 'Monate', hilfe: 'ab 2 J.: 1 Monat, ab 5 J.: 2 Monate, ab 8 J.: 3 Monate …' },
      { f: 'Wie viele Wochen beträgt die Mutterschutzfrist insgesamt (vor und nach der Geburt, Normalfall)?', l: 14, einheit: 'Wochen', hilfe: '6 Wochen vor + 8 Wochen nach der Entbindung' }
    ]},
    { typ: 'reihe', titel: 'Kündigungsschutzklage', auftrag: 'Ein Arbeitnehmer hält seine Kündigung für ungerecht. Bringe die Schritte in die richtige Reihenfolge.', schritte: [
      'Schriftliche Kündigung geht zu', 'Innerhalb von 3 Wochen Klage beim Arbeitsgericht einreichen', 'Gütetermin (Versuch einer Einigung)', 'Wenn keine Einigung: Kammertermin mit Urteil', 'Bei Unzufriedenheit: Berufung beim Landesarbeitsgericht'
    ]},
    { typ: 'fehler', titel: 'Fehler-Detektiv', auftrag: 'Ein Aushang am Schwarzen Brett enthält Fehler. Klicke alle falschen Sätze an.', saetze: [
      ['Arbeit an Sonn- und Feiertagen ist grundsätzlich verboten, es gibt aber Ausnahmen.', false, ''],
      ['Jugendliche dürfen so lange arbeiten wie Erwachsene, also bis zu 10 Stunden am Tag.', true, 'Jugendliche dürfen höchstens 8 Stunden täglich und 40 Stunden pro Woche arbeiten.'],
      ['Werdende Mütter dürfen keine Akkord- oder Fließbandarbeit machen.', false, ''],
      ['Mindestens 15 Sonntage im Jahr müssen beschäftigungsfrei bleiben.', false, ''],
      ['Kinder unter 15 Jahren dürfen in den Ferien jede Arbeit annehmen.', true, 'Kinderarbeit ist grundsätzlich verboten. Ab 13 Jahren sind nur leichte Tätigkeiten erlaubt, z. B. Zeitungen austragen.'],
      ['Eine fristlose Kündigung ist bei jedem kleinen Fehler möglich.', true, 'Nur aus wichtigem Grund, wenn die Weiterbeschäftigung unzumutbar ist.']
    ]},
    { typ: 'offen', titel: 'Offene Aufgaben', aufgaben: [
      { f: 'Nennen Sie je drei Pflichten von Arbeitgeber und Arbeitnehmer aus dem Arbeitsvertrag.', punkte: ['Arbeitgeber: Vergütungspflicht, Beschäftigungspflicht', 'Arbeitgeber: Fürsorgepflicht, Zeugnispflicht', 'Arbeitnehmer: Arbeitspflicht, Sorgfaltspflicht', 'Arbeitnehmer: Schweigepflicht, Wettbewerbsverbot, Gehorsamspflicht'] },
      { f: 'Erklären Sie den Unterschied zwischen ordentlicher und außerordentlicher Kündigung.', punkte: ['Ordentlich: mit gesetzlicher oder vertraglicher Kündigungsfrist', 'Außerordentlich: fristlos, nur aus wichtigem Grund', 'Außerordentlich: innerhalb von 2 Wochen nach Kenntnis des Grundes'] }
    ]}
  ]
});

window.WBL_THEMEN.push({
  id: 'markt',
  titel: 'Markt und Preise',
  jahre: [2],
  intro: 'Bedürfnisse und Güter, ökonomisches Prinzip, Marktformen, Preisbildung, Kartelle und Konzerne.',
  stationen: [
    { typ: 'sc', titel: 'Aufwärmen', fragen: [
      { f: 'Wodurch wird aus einem Bedürfnis ein Bedarf?', a: ['Durch vorhandene Kaufkraft (Geld)', 'Durch den Kaufwillen', 'Durch Werbung', 'Durch ein Angebot im Laden', 'Durch staatliche Förderung'], e: 'Bedürfnis + Kaufkraft = Bedarf. Bedarf + Kaufwille = Nachfrage.' },
      { f: 'Wie nennt man Güter, die unbegrenzt und kostenlos zur Verfügung stehen?', a: ['Freie Güter', 'Wirtschaftliche Güter', 'Öffentliche Güter', 'Immaterielle Güter', 'Kollektivgüter'], e: 'Beispiele: Luft, Sonnenlicht. Sie haben keinen Preis.' },
      { f: 'Eine Kaffeemaschine steht in einem Café. Sie ist hier ein …', a: ['Produktionsgut', 'Konsumgut', 'Verbrauchsgut', 'freies Gut', 'immaterielles Gut'], e: 'Im Café dient sie zur Herstellung von Leistungen, zu Hause wäre sie ein Konsumgut.' },
      { f: 'Welches Gut ist ein Verbrauchsgut?', a: ['Diesel für den Radlader', 'Ein Radlader', 'Ein Werkzeugkoffer', 'Eine Siebmaschine', 'Ein Firmenwagen'], e: 'Verbrauchsgüter werden bei der Nutzung verbraucht. Gebrauchsgüter werden mehrfach genutzt.' },
      { f: 'Viele Anbieter treffen auf viele Nachfrager. Das ist ein …', a: ['Polypol', 'Angebotsoligopol', 'Angebotsmonopol', 'Nachfragemonopol', 'Kartell'], e: 'Polypol = vollständige Konkurrenz, z. B. Wochenmarkt.' },
      { f: 'Wenige Anbieter treffen auf viele Nachfrager. Das ist ein …', a: ['Angebotsoligopol', 'Nachfrageoligopol', 'Polypol', 'Angebotsmonopol', 'Nachfragemonopol'], e: 'Beispiel: Mineralölkonzerne oder Zementhersteller in einer Region.' },
      { f: 'Welche Behörde achtet in Deutschland auf fairen Wettbewerb?', a: ['Das Bundeskartellamt', 'Das Gewerbeaufsichtsamt', 'Die Bundesagentur für Arbeit', 'Das Finanzamt', 'Die Verbraucherzentrale'], e: 'Das Bundeskartellamt verfolgt verbotene Absprachen und prüft Unternehmenszusammenschlüsse.' },
      { f: 'Ein Zementwerk kauft einen Steinbruch, der ihm Kalkstein liefert. Welcher Zusammenschluss ist das?', a: ['Vertikaler Konzern', 'Horizontaler Konzern', 'Anorganischer Konzern', 'Kartell', 'Polypol'], e: 'Vertikal = aufeinanderfolgende Produktionsstufen. Horizontal = gleiche Stufe. Anorganisch = völlig verschiedene Branchen.' },
      { f: 'Was ist KEIN Eingriff des Staates in den Markt?', a: ['Ein Unternehmen modernisiert seine Produktion', 'Einfuhrzölle', 'Subventionen', 'Festlegung von Höchst- und Mindestpreisen für Mieten oder Agrarprodukte', 'Staatliche Monopole'], e: 'Rationalisierung ist eine Entscheidung des Unternehmens, kein staatlicher Eingriff.' }
    ]},
    { typ: 'zuordnen', titel: 'Güter sortieren', auftrag: 'Zu welcher Güterart gehört das Beispiel?', kategorien: ['Freies Gut', 'Sachgut', 'Dienstleistung', 'Recht'], items: [
      ['Sonnenlicht', 0], ['Luft zum Atmen', 0],
      ['Kies aus dem Kieswerk', 1], ['Ein Paket Fliesenkleber', 1],
      ['Haarschnitt beim Friseur', 2], ['Ärztliche Behandlung', 2],
      ['Patent auf ein Verfahren', 3], ['Softwarelizenz', 3]
    ]},
    { typ: 'zuordnen', titel: 'Maximal- oder Minimalprinzip?', auftrag: 'Ordne jedes Beispiel dem passenden ökonomischen Prinzip zu.', kategorien: ['Maximalprinzip', 'Minimalprinzip'], items: [
      ['Mit 20 € möglichst viel Schokolade kaufen', 0], ['Mit einem vollen Tank möglichst viele Kilometer fahren', 0], ['Mit 8 Stunden Schicht möglichst viele Tonnen Splitt absieben', 0],
      ['Ein bestimmtes Handy möglichst günstig kaufen', 1], ['100 m² Boden mit möglichst wenig Verschnitt verlegen', 1], ['Eine Lieferung mit möglichst wenig Diesel ausfahren', 1]
    ]},
    { typ: 'luecke', titel: 'Lückentext', texte: [
      { t: 'Auf dem Markt treffen {Angebot} und {Nachfrage} zusammen. Steigt die Nachfrage bei gleichem Angebot, dann {steigt} der Preis. Ist das Angebot größer als die Nachfrage, {sinkt} der Preis. Der Preis, bei dem Angebot und Nachfrage gleich groß sind, heißt {Gleichgewichtspreis}.', extra: ['Höchstpreis', 'bleibt'] },
      { t: 'Ein {Kartell} ist eine Absprache rechtlich selbstständiger Unternehmen derselben Branche, z. B. über Preise. Das ist verboten, weil es den {Wettbewerb} einschränkt. Bei einem {Konzern} sind Mutter- und Tochtergesellschaften unter einer einheitlichen Leitung.', extra: ['Polypol', 'Gewinn'] }
    ]},
    { typ: 'wf', titel: 'Wahr oder falsch?', aussagen: [
      ['Existenzbedürfnisse sind Bedürfnisse, ohne die ein Mensch nicht überleben kann.', true, 'Richtig, z. B. Nahrung, Kleidung, Wohnung.'],
      ['Ein Krankenhaus erfüllt ein Individualbedürfnis.', false, 'Falsch. Krankenhäuser und Schulen erfüllen Kollektivbedürfnisse der Gesellschaft.'],
      ['Dienstleistungen und Rechte sind immaterielle Güter.', true, 'Richtig. Sachgüter sind materiell.'],
      ['Bei ruinöser Konkurrenz profitieren die Kunden kurzfristig von niedrigen Preisen.', true, 'Richtig. Langfristig kann aber ein Monopol entstehen, und dann steigen die Preise wieder.'],
      ['Ein Angebotsmonopolist muss bei der Preisgestaltung keine Rücksicht auf die Nachfrage nehmen.', false, 'Falsch. Ist der Preis zu hoch, kaufen die Kunden weniger. Der Monopolist sucht den Preis mit dem höchsten Gewinn.'],
      ['Ein Mindestpreis soll Anbieter schützen.', true, 'Richtig. Ein Höchstpreis soll dagegen Verbraucher schützen.'],
      ['Auf dem Devisenmarkt werden Aktien gehandelt.', false, 'Falsch. Auf dem Devisenmarkt werden ausländische Währungen gehandelt.']
    ]},
    { typ: 'rechnen', titel: 'Preisbildung', fall: 'Ein regionaler Markt für Edelsplitt (Preis je Tonne):\n\nPreis 20 € → Nachfrage 900 t, Angebot 100 t\nPreis 30 € → Nachfrage 700 t, Angebot 300 t\nPreis 40 € → Nachfrage 500 t, Angebot 500 t\nPreis 50 € → Nachfrage 300 t, Angebot 700 t\nPreis 60 € → Nachfrage 100 t, Angebot 900 t', schritte: [
      { f: 'Wie hoch ist der Gleichgewichtspreis?', l: 40, einheit: '€/t', hilfe: 'Dort sind Angebot und Nachfrage gleich groß.' },
      { f: 'Welche Menge wird zum Gleichgewichtspreis verkauft?', l: 500, einheit: 't' },
      { f: 'Wie groß ist der Angebotsüberhang bei einem Preis von 60 €?', l: 800, einheit: 't', hilfe: 'Angebot − Nachfrage' },
      { f: 'Wie groß ist der Nachfrageüberhang bei einem Preis von 30 €?', l: 400, einheit: 't', hilfe: 'Nachfrage − Angebot' },
      { f: 'Wie viel Umsatz machen alle Anbieter zusammen beim Gleichgewichtspreis?', l: 20000, einheit: '€', hilfe: 'Preis × Menge' }
    ]},
    { typ: 'reihe', titel: 'Vom Wunsch zum Kauf', auftrag: 'Bringe die Begriffe in die richtige Reihenfolge.', schritte: [
      'Bedürfnis (Mangelgefühl)', 'Bedarf (Bedürfnis + Kaufkraft)', 'Nachfrage (Bedarf + Kaufwille)', 'Kauf auf dem Markt'
    ]},
    { typ: 'offen', titel: 'Offene Aufgaben', aufgaben: [
      { f: 'Erklären Sie Maximalprinzip und Minimalprinzip mit je einem Beispiel.', punkte: ['Maximalprinzip: mit gegebenen Mitteln den größtmöglichen Erfolg', 'Minimalprinzip: ein vorgegebenes Ziel mit möglichst geringem Mitteleinsatz', 'Je ein passendes Beispiel'] },
      { f: 'Was versteht man unter „ruinöser Konkurrenz“ im Angebotsoligopol?', punkte: ['Ein Anbieter unterbietet die Preise der anderen', 'Die anderen senken ebenfalls, oft unter die Selbstkosten', 'Kunden profitieren kurzfristig', 'Gefahr: Anbieter scheiden aus, es entsteht ein Monopol mit wieder höheren Preisen'] }
    ]}
  ]
});

window.WBL_THEMEN.push({
  id: 'gruendung',
  titel: 'Unternehmensgründung und Rechtsformen',
  jahre: [2],
  intro: 'Gründungsmotive, Franchising, Gewerbeanmeldung, Einzelunternehmen, Personen- und Kapitalgesellschaften.',
  stationen: [
    { typ: 'sc', titel: 'Aufwärmen', fragen: [
      { f: 'Wo meldet man einen neuen Betrieb zuerst an?', a: ['Beim Gewerbeamt', 'Beim Bundeskartellamt', 'Bei der Agentur für Arbeit', 'Beim Arbeitsgericht', 'Bei der Gewerkschaft'], e: 'Das Gewerbeamt leitet die Anmeldung an weitere Stellen weiter, z. B. Finanzamt, Kammer und Berufsgenossenschaft.' },
      { f: 'Wie nennt man den Vollhafter in einer KG?', a: ['Komplementär', 'Kommanditist', 'Prokurist', 'Aktionär', 'Geschäftsanteilseigner'], e: 'Komplementäre haften unbeschränkt, Kommanditisten nur mit ihrer Einlage.' },
      { f: 'Wie hoch ist das Mindest-Stammkapital einer GmbH?', a: ['25.000 €', '1 €', '10.000 €', '50.000 €', '100.000 €'], e: 'GmbH: 25.000 €. UG (haftungsbeschränkt): ab 1 €. AG: 50.000 € Grundkapital.' },
      { f: 'Welche Rechtsform ist eine Kapitalgesellschaft?', a: ['GmbH', 'OHG', 'KG', 'GbR', 'e. K.'], e: 'Kapitalgesellschaften sind GmbH, UG und AG. OHG, KG und GbR sind Personengesellschaften.' },
      { f: 'Was ist eine Dividende?', a: ['Der Gewinnanteil, der an Aktionäre ausgeschüttet wird', 'Der Kaufpreis einer einzelnen Aktie', 'Die Höhe des Grundkapitals einer AG', 'Die Sitzung aller Aktionäre', 'Die Vergütung des Aufsichtsrats'], e: 'Über die Verwendung des Gewinns entscheidet die Hauptversammlung.' },
      { f: 'Welches Organ ist das „Parlament der Aktionäre“?', a: ['Die Hauptversammlung', 'Der Vorstand', 'Der Aufsichtsrat', 'Die Gesellschafterversammlung', 'Der Betriebsrat'], e: 'Der Vorstand leitet die AG, der Aufsichtsrat kontrolliert ihn, die Hauptversammlung beschließt z. B. über die Gewinnverwendung.' },
      { f: 'Was bedeutet „e. K.“ hinter einem Firmennamen?', a: ['Eingetragener Kaufmann bzw. eingetragene Kauffrau', 'Eingetragener Kommanditist', 'Eigenkapital-Konto', 'Europäische Kapitalgesellschaft', 'Einzelne Kommanditgesellschaft'], e: 'Ein im Handelsregister eingetragenes Einzelunternehmen.' },
      { f: 'Was erkauft sich ein Franchisenehmer vor allem?', a: ['Ein fertiges Konzept mit Name, Marke und Know-how', 'Großen Freiraum für eigene Produktideen', 'Die Befreiung von allen Gebühren', 'Eine Beteiligung am Gewinn des Franchisegebers', 'Die Haftung des Franchisegebers für seine Schulden'], e: 'Franchising bietet Sicherheit durch Vorgaben. Dafür zahlt man Gebühren und hält sich an die Regeln.' },
      { f: 'Nach welchem Prinzip arbeiten die meisten öffentlichen Unternehmen (z. B. Wasserwerke)?', a: ['Bedarfsdeckungsprinzip', 'Gewinnmaximierungsprinzip', 'Maximalprinzip', 'Franchiseprinzip', 'Solidaritätsprinzip'], e: 'Öffentliche Unternehmen sollen die Versorgung sichern, nicht möglichst viel Gewinn machen.' }
    ]},
    { typ: 'zuordnen', titel: 'Wer haftet wie?', auftrag: 'Ordne die Gesellschafter nach ihrer Haftung zu.', kategorien: ['Unbeschränkt (auch mit Privatvermögen)', 'Beschränkt (nur mit der Einlage)'], items: [
      ['Einzelunternehmer', 0], ['Gesellschafter einer OHG', 0], ['Komplementär einer KG', 0], ['Gesellschafter einer GbR', 0],
      ['Kommanditist einer KG', 1], ['Gesellschafter einer GmbH', 1], ['Aktionär einer AG', 1]
    ]},
    { typ: 'zuordnen', titel: 'Franchise-Typen', auftrag: 'Welcher Franchise-Typ passt?', kategorien: ['Vertriebsfranchising', 'Dienstleistungsfranchising', 'Produktionsfranchising'], items: [
      ['Ein Laden verkauft Eis einer bekannten Marke.', 0], ['Ein Shop verkauft Handyzubehör unter einem Markennamen.', 0],
      ['Eine Musikschule unterrichtet nach dem Konzept einer Kette.', 1], ['Ein Hotel arbeitet unter dem Namen einer Hotelkette.', 1],
      ['Ein Betrieb füllt ein Markengetränk nach Rezept ab.', 2]
    ]},
    { typ: 'luecke', titel: 'Lückentext', texte: [
      { t: 'Die Rechtsform gibt Auskunft darüber, wer das {Kapital} aufbringt, wer für die Schulden {haftet}, wer das Unternehmen leitet und wer den {Gewinn} erhält. Eine OHG braucht mindestens {zwei} Gesellschafter. Eine GmbH kann auch von {einer} Person gegründet werden.', extra: ['drei', 'Tarifvertrag'] },
      { t: 'Bei der AG leitet der {Vorstand} das Unternehmen. Der {Aufsichtsrat} überwacht ihn. Bei der GmbH führt der {Geschäftsführer} die Geschäfte.', extra: ['Betriebsrat', 'Kommanditist'] }
    ]},
    { typ: 'wf', titel: 'Wahr oder falsch?', aussagen: [
      ['Kommanditisten dürfen die KG nach außen vertreten.', false, 'Falsch. Geschäftsführung und Vertretung liegen bei den Komplementären.'],
      ['Bei der GbR haften alle Gesellschafter auch mit ihrem Privatvermögen.', true, 'Richtig, als Gesamtschuldner.'],
      ['Eine UG (haftungsbeschränkt) kann schon mit 1 € Stammkapital gegründet werden.', true, 'Richtig. Sie muss aber Gewinne teilweise zurücklegen, bis 25.000 € erreicht sind.'],
      ['Eine Genossenschaft verfolgt vor allem das Ziel, Gewinne an Aktionäre auszuschütten.', false, 'Falsch. Sie fördert ihre Mitglieder, z. B. Bau- oder Kreditgenossenschaften.'],
      ['Der Businessplan enthält u. a. Markteinschätzung, Konkurrenzanalyse und Standort.', true, 'Richtig. Banken verlangen ihn oft vor einer Kreditvergabe.'],
      ['Bei einem Einzelunternehmen steht der Gewinn allein dem Inhaber zu, Verluste trägt er aber auch allein.', true, 'Richtig. Dafür entscheidet er auch allein.']
    ]},
    { typ: 'rechnen', titel: 'Gewinnverteilung', fall: 'Zwei Gesellschafterinnen gründen eine OHG. A bringt 60.000 €, B bringt 40.000 € ein. Laut Gesellschaftsvertrag erhält jede zuerst 4 % Zinsen auf ihre Einlage, der Rest wird nach Köpfen (je zur Hälfte) verteilt. Der Jahresgewinn beträgt 50.000 €.', schritte: [
      { f: 'Zinsen für A', l: 2400, einheit: '€', hilfe: '60.000 € × 4 %' },
      { f: 'Zinsen für B', l: 1600, einheit: '€', hilfe: '40.000 € × 4 %' },
      { f: 'Restgewinn nach Abzug aller Zinsen', l: 46000, einheit: '€', hilfe: '50.000 € − 2.400 € − 1.600 €' },
      { f: 'Gesamtgewinnanteil von A', l: 25400, einheit: '€', hilfe: 'Zinsen + Hälfte vom Rest' },
      { f: 'Gesamtgewinnanteil von B', l: 24600, einheit: '€' }
    ], hinweis: 'Seit 2024 schreibt das HGB keine 4 % mehr vor. Wie der Gewinn verteilt wird, steht im Gesellschaftsvertrag. Ohne Vertrag gilt das Verhältnis der Beteiligungen.' },
    { typ: 'reihe', titel: 'Schritte der Gründung', auftrag: 'Bringe die Schritte einer Gründung in eine sinnvolle Reihenfolge.', schritte: [
      'Geschäftsidee entwickeln', 'Businessplan schreiben (Markt, Konkurrenz, Standort, Finanzen)', 'Finanzierung klären, z. B. Kredit bei der Bank', 'Rechtsform wählen und ggf. Gesellschaftsvertrag schließen', 'Gewerbe beim Gewerbeamt anmelden', 'Betrieb eröffnen'
    ]},
    { typ: 'offen', titel: 'Offene Aufgaben', aufgaben: [
      { f: 'Nennen Sie je zwei Vorteile und Nachteile einer OHG.', punkte: ['Vorteil: mehr Kapital und Arbeitskraft als allein', 'Vorteil: hohe Kreditwürdigkeit durch unbeschränkte Haftung', 'Nachteil: unbeschränkte Haftung mit dem Privatvermögen', 'Nachteil: Streit zwischen Gesellschaftern möglich, Gewinn muss geteilt werden'] },
      { f: 'Welche Faktoren spielen bei der Wahl des Standorts eine Rolle? Nennen Sie vier.', punkte: ['Nähe zu Kunden / Absatzmarkt', 'Verkehrsanbindung', 'Arbeitskräfte vor Ort', 'Kosten (Miete, Grundstück, Steuern) / Nähe zu Rohstoffen / Konkurrenz'] }
    ]}
  ]
});

window.WBL_THEMEN.push({
  id: 'kosten',
  titel: 'Kostenrechnung und Kalkulation',
  jahre: [2],
  intro: 'Einzel- und Gemeinkosten, fixe und variable Kosten, Kostenstellen, Divisions- und Zuschlagskalkulation.',
  stationen: [
    { typ: 'sc', titel: 'Aufwärmen', fragen: [
      { f: 'Was sind Einzelkosten?', a: ['Kosten, die einem Produkt direkt zugerechnet werden können', 'Kosten, die für alle Produkte gemeinsam anfallen und per Zuschlag verteilt werden', 'Kosten, die nur einmal im Jahr entstehen', 'Kosten, die ein einzelner Mitarbeiter verursacht', 'Kosten, die unabhängig von der Menge immer gleich sind'], e: 'Beispiele: Fertigungsmaterial und Fertigungslöhne für einen bestimmten Auftrag.' },
      { f: 'Welche Kosten sind Gemeinkosten?', a: ['Gehalt der Buchhalterin', 'Beton für einen bestimmten Auftrag', 'Fertigungslohn für einen Auftrag', 'Spezialwerkzeug nur für einen Kunden', 'Bodenbelag für eine bestimmte Baustelle'], e: 'Die Verwaltung arbeitet für alle Aufträge. Ihr Gehalt wird über einen Zuschlag verteilt.' },
      { f: 'Welche Kosten sind fix?', a: ['Miete für die Werkhalle', 'Strom für die Brecheranlage je Tonne', 'Rohstoffe für die Produktion', 'Verpackungsmaterial je Sack', 'Diesel für Lieferfahrten'], e: 'Fixe Kosten fallen auch an, wenn nichts produziert wird.' },
      { f: 'Wo wird die Divisionskalkulation vor allem eingesetzt?', a: ['Bei Massenproduktion eines einzigen Produkts, z. B. im Zementwerk', 'Bei Einzelaufträgen mit vielen Kostenstellen', 'Nur im Handwerk bei Kundenaufträgen', 'Bei Betrieben mit sehr vielen verschiedenen Produkten', 'Nur bei Dienstleistungen ohne Material'], e: 'Gesamtkosten ÷ hergestellte Menge = Stückkosten.' },
      { f: 'Welches Hilfsmittel verteilt die Gemeinkosten auf die Kostenstellen?', a: ['Der Betriebsabrechnungsbogen (BAB)', 'Die Gewinn- und Verlustrechnung', 'Der Businessplan', 'Die Lohnabrechnung', 'Das Handelsregister'], e: 'Mit dem BAB werden die Gemeinkosten auf Material-, Fertigungs-, Verwaltungs- und Vertriebsstelle verteilt.' },
      { f: 'Was gehört NICHT zur Zuschlagskalkulation?', a: ['Kundengemeinkosten', 'Materialgemeinkosten', 'Fertigungsgemeinkosten', 'Verwaltungsgemeinkosten', 'Vertriebsgemeinkosten'], e: 'Die vier Hauptkostenstellen sind Material, Fertigung, Verwaltung und Vertrieb.' },
      { f: 'Was besagt das „Gesetz der Massenproduktion“?', a: ['Mit steigender Menge sinken die fixen Kosten je Stück', 'Mit steigender Menge steigen die Stückkosten', 'Große Betriebe haben keine fixen Kosten', 'Variable Kosten je Stück sinken immer auf null', 'Ab einer bestimmten Menge entstehen keine Kosten mehr'], e: 'Die Fixkosten verteilen sich auf mehr Stück, deshalb sinken die Stückkosten.' },
      { f: 'Was ist Skonto?', a: ['Ein Abzug bei Zahlung innerhalb einer bestimmten Frist', 'Ein Preisnachlass, den der Kunde bei großen Abnahmemengen bekommt', 'Ein Zuschlag für Eilaufträge', 'Die Mehrwertsteuer auf einer Rechnung', 'Ein Bonus für Stammkunden am Jahresende'], e: 'Rabatt = Nachlass, z. B. für große Mengen. Skonto = Abzug für schnelle Zahlung.' }
    ]},
    { typ: 'zuordnen', titel: 'Kosten sortieren', auftrag: 'Sind die Kosten Einzelkosten oder Gemeinkosten?', kategorien: ['Einzelkosten', 'Gemeinkosten'], items: [
      ['Bewehrungsstahl für ein bestelltes Fertigteil', 0], ['Lohn für die Stunden an genau diesem Auftrag', 0], ['Parkett für die Wohnung eines Kunden', 0],
      ['Versicherung für das Werksgelände', 1], ['Strom für Beleuchtung und Büro', 1], ['Abschreibung des Radladers', 1], ['Gehalt der Geschäftsführung', 1]
    ]},
    { typ: 'zuordnen', titel: 'Welche Kostenrechnung?', auftrag: 'Welche Frage beantwortet welche Kostenrechnung?', kategorien: ['Kostenartenrechnung', 'Kostenstellenrechnung', 'Kostenträgerrechnung'], items: [
      ['Welche Kosten sind entstanden?', 0], ['Wie hoch waren die Energiekosten im März?', 0],
      ['Wo sind die Kosten entstanden?', 1], ['Wie viel hat die Werkstatt verbraucht?', 1],
      ['Welches Produkt muss die Kosten tragen?', 2], ['Was kostet ein Kubikmeter Beton in der Herstellung?', 2]
    ]},
    { typ: 'wf', titel: 'Wahr oder falsch?', aussagen: [
      ['Selbstkosten + Gewinn = Nettoverkaufspreis.', true, 'Richtig. Mit Mehrwertsteuer ergibt sich der Bruttoverkaufspreis.'],
      ['Variable Kosten fallen auch an, wenn die Anlage stillsteht.', false, 'Falsch. Das gilt für fixe Kosten. Variable Kosten hängen von der Menge ab.'],
      ['Gemeinkosten werden mit Prozentzuschlägen auf die Produkte verteilt.', true, 'Richtig, über einen Verteilungsschlüssel.'],
      ['Herstellkosten = Materialkosten + Fertigungskosten.', true, 'Richtig.'],
      ['Verwaltungs- und Vertriebsgemeinkosten werden auf die Materialkosten aufgeschlagen.', false, 'Falsch. Sie werden auf die Herstellkosten aufgeschlagen.'],
      ['Kostenrechnung hilft bei der Entscheidung, ob sich ein neues Produkt lohnt.', true, 'Richtig. Sie dient auch zur Kalkulation von Angeboten und zum Betriebsvergleich.']
    ]},
    { typ: 'reihe', titel: 'Kalkulationsschema', auftrag: 'Bringe das Schema der Zuschlagskalkulation in die richtige Reihenfolge.', schritte: [
      'Fertigungsmaterial + Materialgemeinkosten = Materialkosten', 'Fertigungslöhne + Fertigungsgemeinkosten = Fertigungskosten', 'Materialkosten + Fertigungskosten = Herstellkosten', '+ Verwaltungs- und Vertriebsgemeinkosten = Selbstkosten', '+ Gewinn = Nettoverkaufspreis', '+ Mehrwertsteuer = Bruttoverkaufspreis'
    ]},
    { typ: 'rechnen', titel: 'Zuschlagskalkulation', fall: 'Ein Betonwerk fertigt für einen Kunden 20 Treppenstufen aus Beton.\nFertigungsmaterial: 3.000 €, Materialgemeinkosten: 20 %\nFertigungslöhne: 1.200 €, Fertigungsgemeinkosten: 150 %\nVerwaltungsgemeinkosten: 12 %, Vertriebsgemeinkosten: 8 % (beide auf die Herstellkosten)\nGewinn: 10 %, Mehrwertsteuer: 19 %. Runde auf Cent.', schritte: [
      { f: 'Materialkosten', l: 3600, einheit: '€', hilfe: '3.000 € + 20 %' },
      { f: 'Fertigungskosten', l: 3000, einheit: '€', hilfe: '1.200 € + 150 %' },
      { f: 'Herstellkosten', l: 6600, einheit: '€' },
      { f: 'Selbstkosten', l: 7920, einheit: '€', hilfe: 'Herstellkosten + 12 % + 8 %' },
      { f: 'Nettoverkaufspreis', l: 8712, einheit: '€', hilfe: 'Selbstkosten + 10 % Gewinn' },
      { f: 'Bruttoverkaufspreis (Rechnungsbetrag)', l: 10367.28, einheit: '€', hilfe: 'Nettoverkaufspreis + 19 %' },
      { f: 'Preis für eine Stufe (brutto)', l: 518.36, einheit: '€', hilfe: 'Bruttoverkaufspreis ÷ 20' }
    ]},
    { typ: 'rechnen', titel: 'Divisionskalkulation und Stückkosten', fall: 'Ein Kieswerk hat im Jahr Gesamtkosten von 1.260.000 € und produziert 420.000 t Kies. Ein anderer Betrieb hat Fixkosten von 12.000 € im Monat und variable Kosten von 4 € pro Stück.', schritte: [
      { f: 'Kosten je Tonne Kies im Kieswerk', l: 3, einheit: '€/t', hilfe: 'Gesamtkosten ÷ Menge' },
      { f: 'Gesamtkosten des zweiten Betriebs bei 2.000 Stück im Monat', l: 20000, einheit: '€', hilfe: '12.000 € + 2.000 × 4 €' },
      { f: 'Stückkosten bei 2.000 Stück', l: 10, einheit: '€' },
      { f: 'Stückkosten bei 4.000 Stück', l: 7, einheit: '€', hilfe: '(12.000 € + 4.000 × 4 €) ÷ 4.000' }
    ]},
    { typ: 'offen', titel: 'Offene Aufgaben', aufgaben: [
      { f: 'Erklären Sie den Unterschied zwischen fixen und variablen Kosten mit je zwei Beispielen.', punkte: ['Fixe Kosten sind unabhängig von der Produktionsmenge', 'Beispiele fix: Miete, Versicherung, Zinsen, Gehälter der Verwaltung', 'Variable Kosten verändern sich mit der Menge', 'Beispiele variabel: Rohstoffe, Energie für die Produktion, Verpackung'] },
      { f: 'Nennen Sie drei Aufgaben der Kostenrechnung.', punkte: ['Erfassung aller Kosten', 'Kalkulation von Preisen bzw. Angeboten', 'Planung und Entscheidungen (z. B. neues Produkt?)', 'Betriebsvergleiche / Kontrolle der Wirtschaftlichkeit'] }
    ]}
  ]
});
