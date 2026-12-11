/* WBL-Übungsraum · Inhalte 3. Lehrjahr
   Bei "sc" ist die ERSTE Antwort die richtige. Die Reihenfolge wird beim Spielen gemischt. */
window.WBL_THEMEN = window.WBL_THEMEN || [];

window.WBL_THEMEN.push({
  id: 'tarif',
  titel: 'Tarifpolitik und Arbeitskampf',
  jahre: [3],
  intro: 'Tarifpartner, Tarifautonomie, Arten von Tarifverträgen, Friedenspflicht, Streik, Aussperrung und Schlichtung.',
  stationen: [
    { typ: 'sc', titel: 'Aufwärmen', fragen: [
      { f: 'Wer schließt einen Flächentarifvertrag ab?', a: ['Gewerkschaft und Arbeitgeberverband', 'Betriebsrat und Arbeitgeber', 'Bundesregierung und Gewerkschaft', 'Kammer und Arbeitgeberverband', 'Arbeitsgericht und Gewerkschaft'], e: 'Die Tarifpartner (Sozialpartner) sind Gewerkschaften und Arbeitgeberverbände. Betriebsrat und Arbeitgeber schließen Betriebsvereinbarungen.' },
      { f: 'Was bedeutet Tarifautonomie?', a: ['Die Tarifpartner verhandeln ohne Einmischung des Staates', 'Jeder Arbeitnehmer verhandelt seinen Lohn allein', 'Der Staat legt alle Löhne fest', 'Tarifverträge gelten automatisch für alle Branchen und alle Beschäftigten in Deutschland', 'Gewerkschaften dürfen jederzeit streiken'], e: 'Grundlage ist Art. 9 Abs. 3 Grundgesetz. Der Staat setzt nur Mindeststandards durch Gesetze, z. B. den Mindestlohn.' },
      { f: 'Wann MUSS ein Tarifvertrag angewendet werden (ohne Allgemeinverbindlichkeit)?', a: ['Wenn Arbeitnehmer in der Gewerkschaft und Arbeitgeber im Arbeitgeberverband ist', 'Wenn nur der Arbeitnehmer in der Gewerkschaft ist', 'Wenn der Betrieb mehr als 10 Beschäftigte hat', 'Wenn der Betriebsrat es beschließt', 'Immer, sobald es einen Tarifvertrag für die Branche gibt'], e: 'Tarifgebunden sind beide Seiten nur, wenn beide „organisiert“ sind. Viele Betriebe wenden den Tarif aber freiwillig an.' },
      { f: 'Was regelt ein Manteltarifvertrag?', a: ['Allgemeine Arbeitsbedingungen wie Arbeitszeit, Urlaub und Kündigungsfristen', 'Die genaue Höhe der Löhne und Gehälter in den einzelnen Lohngruppen, ausgehend vom Ecklohn', 'Nur die Ausbildungsvergütung', 'Die Wahl des Betriebsrats', 'Die Beiträge zur Sozialversicherung'], e: 'Manteltarifverträge laufen meist mehrere Jahre. Die Lohnhöhe steht im Lohn- bzw. Gehaltstarifvertrag mit kürzerer Laufzeit.' },
      { f: 'Wie viel Prozent der Gewerkschaftsmitglieder müssen in der Urabstimmung in der Regel zustimmen, damit gestreikt wird?', a: ['Mindestens 75 %', 'Mehr als 25 %', 'Mehr als 50 %', '100 %', 'Mindestens 66 %'], e: 'Für den Streik sind meist 75 % nötig. Für das Ende des Streiks reichen meist 25 % Zustimmung zum Ergebnis.' },
      { f: 'Welches Kampfmittel haben die Arbeitgeber?', a: ['Die Aussperrung', 'Den Warnstreik', 'Die Urabstimmung', 'Die Schlichtung', 'Die Friedenspflicht'], e: 'Bei der Aussperrung lässt der Arbeitgeber Arbeitnehmer nicht arbeiten und zahlt keinen Lohn.' },
      { f: 'Was bedeutet Friedenspflicht?', a: ['Während der Laufzeit eines Tarifvertrags darf nicht gestreikt oder ausgesperrt werden', 'Im Betrieb darf nicht über Politik gesprochen werden', 'Streiks dürfen nur am Wochenende stattfinden', 'Der Betriebsrat darf keine Kritik am Arbeitgeber üben', 'Gewerkschaften müssen jedes Angebot der Arbeitgeber annehmen, bevor ein Schlichter eingeschaltet wird'], e: 'Erst wenn der Tarifvertrag gekündigt bzw. abgelaufen ist, sind Arbeitskämpfe erlaubt.' },
      { f: 'Wer wird hinzugezogen, wenn die Tarifverhandlungen gescheitert sind?', a: ['Ein unabhängiger Schlichter', 'Das Bundeskartellamt', 'Der Betriebsrat jedes Betriebs', 'Die Industrie- und Handelskammer', 'Das Arbeitsgericht als Erstes'], e: 'Im Schlichtungsverfahren macht ein unparteiischer Schlichter einen Einigungsvorschlag.' },
      { f: 'Welche Gewerkschaft ist u. a. für Bau, Baustoffe und Steine-Erden zuständig?', a: ['IG BAU', 'ver.di', 'IG Metall', 'GEW', 'EVG'], e: 'Die IG Bauen-Agrar-Umwelt vertritt u. a. Bauhandwerk und Baustoffindustrie. Dachorganisation vieler Gewerkschaften ist der DGB.' }
    ]},
    { typ: 'zuordnen', titel: 'Streikarten', auftrag: 'Ordne jede Beschreibung der richtigen Streikart zu.', kategorien: ['Warnstreik', 'Schwerpunktstreik', 'Sympathiestreik', 'Wilder Streik', 'Generalstreik'], items: [
      ['Kurze Arbeitsniederlegung für Minuten oder Stunden während der Verhandlungen', 0],
      ['Nur wichtige Schlüsselbetriebe werden bestreikt, das spart Streikgeld.', 1],
      ['Eine andere Gewerkschaft streikt aus Solidarität mit.', 2],
      ['Streik ohne Beschluss der Gewerkschaft, kann zur fristlosen Kündigung führen', 3],
      ['Die gesamte Wirtschaft eines Landes streikt, oft mit politischen Zielen.', 4]
    ]},
    { typ: 'zuordnen', titel: 'Wer will was?', auftrag: 'Welche Ziele verfolgt eher die Gewerkschaft, welche eher der Arbeitgeberverband?', kategorien: ['Gewerkschaft', 'Arbeitgeberverband'], items: [
      ['Höhere Löhne', 0], ['Mehr Urlaubstage', 0], ['Kürzere Wochenarbeitszeit', 0], ['Übernahme der Azubis nach der Ausbildung', 0],
      ['Lohnkosten niedrig halten', 1], ['Längere Laufzeit des Tarifvertrags für Planungssicherheit', 1], ['Mehr Flexibilität bei der Arbeitszeit', 1]
    ]},
    { typ: 'luecke', titel: 'Lückentext', texte: [
      { t: 'Wird ein Tarifvertrag vom Bundesministerium für Arbeit und Soziales für {allgemeinverbindlich} erklärt, gilt er für alle Betriebe der Branche, nicht nur für Mitglieder. Nach dem Prinzip der {Unabdingbarkeit} darf ein Einzelarbeitsvertrag die Tarifbedingungen nur verbessern, nicht verschlechtern. Eine Ausnahme ist eine {Öffnungsklausel}. Dass man wegen einer Gewerkschaftsmitgliedschaft nicht gekündigt werden darf, sichert die {Koalitionsfreiheit} in Artikel 9 des Grundgesetzes.', extra: ['Friedenspflicht', 'Tarifbindung', 'Meinungsfreiheit'] },
      { t: 'Im {Lohn- und Gehaltstarifvertrag} steht die genaue Höhe der Löhne, ausgehend vom {Ecklohn}. Er läuft meist nur etwa ein Jahr, u. a. wegen der {Inflation}. Der {Manteltarifvertrag} regelt allgemeine Arbeitsbedingungen und läuft mehrere Jahre.', extra: ['Arbeitsvertrag', 'Mindestlohn', 'Konjunktur'] }
    ]},
    { typ: 'wf', titel: 'Wahr oder falsch?', aussagen: [
      ['Ein Tarifvertrag ist immer ein Kompromiss, weil beide Seiten nachgeben müssen.', true, 'Richtig. Die Sozialpartner haben gegensätzliche Ziele.'],
      ['Wer sich an einem rechtmäßigen Streik der Gewerkschaft beteiligt, kann deswegen gekündigt werden.', false, 'Falsch. Während des Streiks ruht das Arbeitsverhältnis, es gibt keinen Lohn, aber Gewerkschaftsmitglieder erhalten Streikgeld.'],
      ['Streikende Gewerkschaftsmitglieder bekommen ihren normalen Lohn vom Arbeitgeber.', false, 'Falsch. Sie bekommen Streikgeld von ihrer Gewerkschaft.'],
      ['Ein Tarifvertrag gilt nach seinem Ablauf bis zu einem neuen Vertrag weiter (Nachwirkung).', true, 'Richtig. Die Friedenspflicht endet aber, es darf gestreikt werden.'],
      ['Streiks können der ganzen Volkswirtschaft schaden, z. B. weil auch Zulieferer betroffen sind.', true, 'Richtig. Auch Staat und Sozialversicherungen verlieren Einnahmen.'],
      ['Der Staat darf bei Tarifverhandlungen den Lohn festlegen, wenn er ihm zu hoch erscheint.', false, 'Falsch. Das verbietet die Tarifautonomie.'],
      ['Der DGB ist die Dachorganisation vieler deutscher Gewerkschaften.', true, 'Richtig. Zu ihm gehören u. a. IG Metall, ver.di, IG BCE und IG BAU.']
    ]},
    { typ: 'reihe', titel: 'Ablauf einer Tarifrunde', auftrag: 'Bringe die Schritte einer Tarifrunde mit Arbeitskampf in die richtige Reihenfolge.', schritte: [
      'Der alte Tarifvertrag wird gekündigt, die Friedenspflicht endet.', 'Gewerkschaft stellt Forderungen, Verhandlungen beginnen.', 'Warnstreiks erhöhen den Druck.', 'Verhandlungen und Schlichtung scheitern.', 'Urabstimmung: mindestens 75 % für Streik', 'Streik (ggf. Aussperrung durch die Arbeitgeber)', 'Neues Verhandlungsergebnis', 'Zweite Urabstimmung: mindestens 25 % stimmen zu, der neue Tarifvertrag gilt.'
    ]},
    { typ: 'rechnen', titel: 'Rechnen in der Tarifrunde', fall: 'In einem Werk sind 480 Beschäftigte Mitglied der Gewerkschaft. Der Ecklohn liegt bei 18,40 € pro Stunde. Gib nur Zahlen ein und runde auf Cent.', schritte: [
      { f: 'Wie viele Mitglieder müssen mindestens mit Ja stimmen, damit gestreikt wird (75 %)?', l: 360, einheit: 'Stimmen', hilfe: '480 × 0,75' },
      { f: 'Nach dem Streik: Wie viele müssen dem Ergebnis mindestens zustimmen (25 %)?', l: 120, einheit: 'Stimmen' },
      { f: 'Die Tarifpartner einigen sich auf +3,5 %. Wie hoch ist der neue Ecklohn?', l: 19.04, einheit: '€/Std.', hilfe: '18,40 € × 1,035 = 19,044' },
      { f: 'Wie viel verdient man damit bei 160 Stunden im Monat brutto?', l: 3046.40, einheit: '€', hilfe: '19,04 € × 160' },
      { f: 'Ein Streik dauert 3 Tage. Das Streikgeld beträgt 60 € pro Tag. Wie viel Streikgeld bekommt ein Mitglied?', l: 180, einheit: '€' }
    ]},
    { typ: 'fehler', titel: 'Fehler-Detektiv', auftrag: 'In diesem Social-Media-Post stecken Fehler. Klicke alle falschen Sätze an.', saetze: [
      ['Tarifverträge werden zwischen Gewerkschaften und Arbeitgeberverbänden geschlossen.', false, ''],
      ['Während der Laufzeit eines Tarifvertrags darf jederzeit gestreikt werden.', true, 'Es gilt die Friedenspflicht.'],
      ['Ein Arbeitsvertrag darf weniger Urlaub vorsehen als der geltende Tarifvertrag.', true, 'Prinzip der Unabdingbarkeit: nur Verbesserungen sind erlaubt.'],
      ['Arbeitgeber können mit der Aussperrung auf einen Streik reagieren.', false, ''],
      ['Wenn Verhandlungen scheitern, kann ein Schlichter einen Vorschlag machen.', false, ''],
      ['Nur Gewerkschaftsmitglieder dürfen überhaupt Mitglied im Betriebsrat werden.', true, 'In den Betriebsrat kann jeder wählbare Arbeitnehmer gewählt werden, ob in der Gewerkschaft oder nicht.']
    ]},
    { typ: 'offen', titel: 'Offene Aufgaben', aufgaben: [
      { f: 'Nennen Sie je zwei Vorteile von Tarifverträgen für Arbeitnehmer und für Arbeitgeber.', punkte: ['AN: Mindestbedingungen sind gesichert (Lohn, Urlaub, Arbeitszeit)', 'AN: Gleiche Bezahlung für gleiche Arbeit, Schutz der Schwächeren', 'AG: Planungssicherheit für die Laufzeit (Friedenspflicht)', 'AG: Weniger Aufwand, nicht jeder Vertrag muss einzeln verhandelt werden; fairer Wettbewerb'] },
      { f: 'Erklären Sie die volkswirtschaftlichen Folgen von Streiks.', punkte: ['Produktionsausfälle und Verluste für Unternehmen', 'Zulieferer und Kunden sind mitbetroffen, Lieferverzug', 'Staat und Sozialversicherungen verlieren Einnahmen', 'Beschäftigte haben weniger Geld, Gewerkschaften zahlen Streikgeld'] }
    ]}
  ]
});

window.WBL_THEMEN.push({
  id: 'betriebsrat',
  titel: 'Betriebsrat und Mitbestimmung',
  jahre: [3],
  intro: 'Betriebsverfassungsgesetz, Wahl und Größe des Betriebsrats, JAV, Betriebsvereinbarung und Mitbestimmungsrechte.',
  stationen: [
    { typ: 'sc', titel: 'Aufwärmen', fragen: [
      { f: 'Welches Gesetz regelt die betriebliche Mitbestimmung?', a: ['Das Betriebsverfassungsgesetz', 'Das Tarifvertragsgesetz', 'Das Berufsbildungsgesetz', 'Das Kündigungsschutzgesetz', 'Das Handelsgesetzbuch'], e: 'Das BetrVG regelt Wahl, Aufgaben und Rechte des Betriebsrats.' },
      { f: 'Ab wie vielen ständigen wahlberechtigten Arbeitnehmern kann ein Betriebsrat gewählt werden?', a: ['5', '3', '10', '20', '50'], e: 'Mindestens 5 ständige wahlberechtigte Arbeitnehmer, davon 3 wählbar.' },
      { f: 'Ab welchem Alter darf man den Betriebsrat mitwählen?', a: ['Ab 16 Jahren', 'Ab 14 Jahren', 'Ab 18 Jahren', 'Ab 21 Jahren', 'Ab 25 Jahren'], e: 'Seit 2021 sind Arbeitnehmer ab 16 wahlberechtigt. Wählbar ist man ab 18 und nach 6 Monaten Betriebszugehörigkeit.' },
      { f: 'Für wie viele Jahre wird der Betriebsrat gewählt?', a: ['4 Jahre', '2 Jahre', '3 Jahre', '5 Jahre', '6 Jahre'], e: 'Die regelmäßigen Betriebsratswahlen finden alle 4 Jahre statt. Die JAV wird für 2 Jahre gewählt.' },
      { f: 'Wer darf die Jugend- und Auszubildendenvertretung (JAV) wählen?', a: ['Beschäftigte unter 18 und Azubis unter 25', 'Alle Beschäftigten unter 30', 'Nur Auszubildende im 1. Lehrjahr', 'Nur Gewerkschaftsmitglieder unter 25', 'Alle Beschäftigten des Betriebs'], e: 'Eine JAV gibt es, wenn mindestens 5 solche Beschäftigte im Betrieb sind.' },
      { f: 'Ein Betrieb hat 250 wahlberechtigte Arbeitnehmer. Wie viele Mitglieder hat der Betriebsrat?', a: ['9', '5', '7', '11', '3'], e: '201 bis 400 Wahlberechtigte: 9 Mitglieder.' },
      { f: 'Wobei hat der Betriebsrat ein volles Mitbestimmungsrecht?', a: ['Bei Beginn und Ende der täglichen Arbeitszeit', 'Bei der Entscheidung, eine Abteilung zu schließen und die Produktion zu verlagern', 'Bei der Entscheidung über neue Produkte', 'Bei der Höhe der Gewinnausschüttung', 'Bei der Wahl des Geschäftsführers'], e: 'Soziale Angelegenheiten wie Arbeitszeit, Pausen und Urlaubsplan gehen nur mit Zustimmung des Betriebsrats.' },
      { f: 'Was passiert, wenn der Arbeitgeber kündigt, ohne den Betriebsrat vorher anzuhören?', a: ['Die Kündigung ist unwirksam', 'Die Kündigung gilt trotzdem', 'Der Betriebsrat muss nachträglich unterschreiben', 'Die Kündigungsfrist verdoppelt sich', 'Der Betriebsrat wird aufgelöst'], e: 'Bei Kündigungen muss der Betriebsrat angehört werden, sonst ist die Kündigung unwirksam.' },
      { f: 'Wer schließt eine Betriebsvereinbarung?', a: ['Arbeitgeber und Betriebsrat', 'Gewerkschaft und Arbeitgeberverband', 'Betriebsrat und Gewerkschaft', 'Arbeitgeber und Kammer', 'Betriebsversammlung und Aufsichtsrat'], e: 'Betriebsvereinbarungen regeln z. B. Arbeitsbeginn, Pausen oder Urlaubspläne im Betrieb.' }
    ]},
    { typ: 'zuordnen', titel: 'Wie stark ist der Betriebsrat?', auftrag: 'Ordne die Beispiele der passenden Stufe der Beteiligung zu.', kategorien: ['Soziale Angelegenheiten (volle Mitbestimmung)', 'Personelle Angelegenheiten (eingeschränkte Mitbestimmung)', 'Wirtschaftliche Angelegenheiten (Unterrichtung und Beratung)'], items: [
      ['Urlaubsplan für den Sommer', 0], ['Einführung von Schichtarbeit am Wochenende', 0], ['Pausenregelung im Werk', 0],
      ['Einstellung eines neuen Mitarbeiters', 1], ['Kündigung eines Mitarbeiters', 1], ['Versetzung in eine andere Abteilung', 1],
      ['Stilllegung eines Werks', 2], ['Herstellung eines neuen Produkts', 2]
    ]},
    { typ: 'luecke', titel: 'Lückentext', texte: [
      { t: 'Organe der Interessenvertretung der Arbeitnehmer sind der {Betriebsrat}, die {Jugend- und Auszubildendenvertretung}, die {Betriebsversammlung}, der Wirtschaftsausschuss und die Arbeitnehmervertreter im {Aufsichtsrat}.', extra: ['Arbeitgeberverband', 'Hauptversammlung'] },
      { t: 'Die Betriebsversammlung findet in der Regel einmal im {Vierteljahr} statt. Die Kosten der Betriebsratsarbeit trägt der {Arbeitgeber}. Betriebsratsmitglieder haben einen besonderen {Kündigungsschutz}.', extra: ['Monat', 'Gewerkschaft', 'Urlaubsanspruch'] }
    ]},
    { typ: 'wf', titel: 'Wahr oder falsch?', aussagen: [
      ['Der Betriebsrat ist dasselbe wie die Gewerkschaft.', false, 'Falsch. Der Betriebsrat wird von allen Beschäftigten im Betrieb gewählt. Gewerkschaften sind überbetriebliche Vereinigungen.'],
      ['Betriebsratsmitglieder machen ihre Arbeit während der Arbeitszeit, ohne Lohnabzug.', true, 'Richtig. In größeren Betrieben werden Mitglieder sogar ganz freigestellt.'],
      ['Der Arbeitgeber darf die Wahl eines Betriebsrats verhindern, wenn er sie für unnötig hält.', false, 'Falsch. Wer die Wahl behindert, macht sich sogar strafbar.'],
      ['Ein Betriebsrat darf zum Streik aufrufen.', false, 'Falsch. Streiks organisiert die Gewerkschaft. Der Betriebsrat ist zur vertrauensvollen Zusammenarbeit verpflichtet.'],
      ['Eine JAV kann nur in Betrieben mit Betriebsrat gewählt werden.', true, 'Richtig. Die JAV arbeitet über den Betriebsrat.'],
      ['Ein 17-jähriger Azubi darf in die JAV gewählt werden.', true, 'Richtig. In die JAV ist man bis zum 25. Lebensjahr wählbar.']
    ]},
    { typ: 'rechnen', titel: 'Betriebsratsgröße', fall: 'Größe des Betriebsrats nach Zahl der wahlberechtigten Arbeitnehmer:\n5–20 → 1 Mitglied · 21–50 → 3 · 51–100 → 5 · 101–200 → 7 · 201–400 → 9 · 401–700 → 11', schritte: [
      { f: 'Ein Kalkwerk hat 45 Wahlberechtigte. Wie viele Mitglieder hat der Betriebsrat?', l: 3, einheit: 'Mitglieder' },
      { f: 'Ein Betonwerk hat 120 Wahlberechtigte.', l: 7, einheit: 'Mitglieder' },
      { f: 'Ein Bodenlegerbetrieb hat 12 Wahlberechtigte.', l: 1, einheit: 'Mitglied' },
      { f: 'Der Betriebsrat wurde im Mai 2026 gewählt. In welchem Jahr ist die nächste regelmäßige Wahl?', l: 2030, einheit: '' },
      { f: 'Die JAV wurde im Herbst 2026 gewählt. In welchem Jahr ist die nächste regelmäßige JAV-Wahl?', l: 2028, einheit: '' }
    ]},
    { typ: 'reihe', titel: 'Einstellung mit Betriebsrat', auftrag: 'Ein Betrieb will einen neuen Mitarbeiter einstellen. Bringe die Schritte in die richtige Reihenfolge.', schritte: [
      'Der Arbeitgeber wählt einen Bewerber aus.', 'Der Arbeitgeber informiert den Betriebsrat und legt die Unterlagen vor.', 'Der Betriebsrat berät und entscheidet innerhalb einer Woche.', 'Zustimmung (oder Verweigerung aus gesetzlichem Grund)', 'Der Arbeitsvertrag wird geschlossen.'
    ]},
    { typ: 'offen', titel: 'Offene Aufgaben', aufgaben: [
      { f: 'Nennen Sie drei allgemeine Aufgaben des Betriebsrats.', punkte: ['Überwachen, dass Gesetze, Tarifverträge und Betriebsvereinbarungen eingehalten werden', 'Anregungen der Beschäftigten an den Arbeitgeber weitergeben', 'Gleichstellung, Integration und Arbeitsschutz fördern', 'Schutz besonderer Gruppen, z. B. Jugendliche, Schwerbehinderte, Ältere'] },
      { f: 'Erklären Sie den Unterschied zwischen Betriebsvereinbarung und Tarifvertrag.', punkte: ['Betriebsvereinbarung: zwischen Arbeitgeber und Betriebsrat, gilt nur im Betrieb', 'Tarifvertrag: zwischen Gewerkschaft und Arbeitgeberverband, gilt für eine Branche/Region', 'Eine Betriebsvereinbarung darf den Tarifvertrag nicht verschlechtern'] }
    ]}
  ]
});
