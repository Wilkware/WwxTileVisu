# 🪄 WwxTileVisu - (W)ilk(w)are E(x)tended Tile Visu

[![Symcon](https://img.shields.io/badge/Symcon-TileVisu--Skin-red.svg?style=flat-square)](https://www.symcon.de/service/dokumentation/entwicklerbereich/sdk-tools/sdk-skins/)
[![Product](https://img.shields.io/badge/Symcon%20Version-8.1-blue.svg?style=flat-square)](https://www.symcon.de/produkt/)
[![Version](https://img.shields.io/badge/Skin%20Version-1.22.20261230-orange.svg?style=flat-square)](https://github.com/Wilkware/WwxTileVisu)
[![License](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-green.svg?style=flat-square)](https://creativecommons.org/licenses/by-nc-sa/4.0/)

Stylesheet und Bausteine für eigene HTML-Kacheln in der Kachel-Visualisierung (TileVisu): Tabellen, Badges, Kopf- und Fußzeilen, Auswahl- und Aktualisieren-Knöpfe. Alles übernimmt die Farben des Visu-Themes. HTML, das für den WwxSkin im WebFront geschrieben wurde, wird weiterhin unterstützt.

## 📃 Inhaltsverzeichnis

1. [Funktionsumfang](#user-content-1-funktionsumfang)
2. [Voraussetzungen](#user-content-2-voraussetzungen)
3. [Installation](#user-content-3-installation)
4. [Versionshistorie](#user-content-4-versionshistorie)

### 1. Funktionsumfang

WwxTileVisu liefert ein einheitliches Erscheinungsbild für eigene HTML-Kacheln in der Kachel-Visu.  
Da die Kachel-Visu bisher keine Skins unterstützt, bindet `wwx.js` das Stylesheet `wwx.css` in das HTML der Kachel ein.  
Es stellt Tabellenstile, Badges, Kopf- und Fußzeilen, Auswahl- und Aktualisieren-Knöpfe sowie Hilfsklassen bereit.  
Alle Farben kommen aus dem Theme der Kachel-Visu, die Kacheln folgen also Hell/Dunkel und der Akzentfarbe.

**Kompatibilität zum WebFront:** Das Skript prüft, ob das HTML im WebFront angezeigt wird, und bindet das Stylesheet nur in der Kachel-Visu ein.  
Die klassischen Tabellenklassen des WwxSkin funktionieren deshalb in beiden Visualisierungen.  
Alle Klassen ab v1.4 (`tiles`, `fit`, Hilfsklassen, Badges und alle Bausteine ab v1.7) gibt es nur in der Kachel-Visu, der WwxSkin kennt sie nicht.

Wie man daraus eigene Kacheln einheitlich gestaltet (Farben, Größen, welcher Baustein wofür), steht im [Design-Leitfaden](DESIGN.md). Alle Bausteine zum Ausprobieren zeigt [`examples/demo.html`](../../examples/demo.html) (Datei lokal im Browser öffnen, hell/dunkel und Akzentfarbe umschaltbar).

Tabellenstile (`<table class="wwx ...">`):

* Kopf: `olive`, `blue`, `orange`, `light`, `dark`, `theme`, `lines` (an `<thead>`)
* `tiles` (an `<table>`): Zeilen als abgerundete Kacheln wie in der Kachel-Visu, kleiner gedimmter Kopf.
  Sortierte Spalte mit `<th class="sel">` (Pfeil ab) bzw. `<th class="sel asc">` (Pfeil auf), markierte Zeile mit `<tr class="sel">`.
* Ausrichtung je Spalte: `wwx-tc1` … `wwx-tc10` (zentriert), `wwx-tr1` … `wwx-tr10` (rechtsbündig, Ziffern gleich breit); die kurzen Namen `tc1` … / `tr1` … bleiben als Alias erhalten
* Zahlen je Zelle (ab v1.8): `<td class="wwx-num">` – rechtsbündig, ohne Umbruch, Ziffern gleich breit (`tabular-nums`), sodass sie untereinander stehen. Unabhängig von der Spaltennummer, auch an `<th>`.
* Ziffern gleich breit (ab v1.10): In `wwx-num`, `wwx-tr1…10` und der Hilfsklasse `wwx-digits` (z. B. für Uhrzeiten, ohne andere Ausrichtung) kommen die Ziffern 0 bis 9 aus Roboto, das die Kachel-Visu mitliefert (`/assets/google_fonts`), alles andere bleibt Poppins.
  Poppins hat keine gleich breiten Ziffern, `tabular-nums` allein wirkt dort nicht. Eine andere Grundschrift lässt sich über `--wwx-font` angeben.
* Spaltenbreite: `<th class="fit">` macht eine Spalte so schmal wie ihr Inhalt (feste Breite für Badges, Zeiten usw.)

Hilfsklassen: `wwx-sub` (Unterzeile), `wwx-dim`, `wwx-nowrap`, `wwx-alert` (Hervorhebung in Fehlerfarbe), `wwx-note` (Hinweis bei leerer Tabelle), `wwx-time` (Stand/Fußzeile), `wwx-digits` (Ziffern gleich breit ohne andere Ausrichtung, z. B. für Uhrzeiten, ab v1.10),
`wwx-badge` mit `green`, `blue`, `yellow`, `orange`, `red`, `violet`, `gray`, `brown`, `accent` (ohne Farbe neutral), ab v1.12 auch mit den Rollen `is-all`, `is-error`, `is-event`, `is-warning`, `is-info`, `is-task`, `is-ok`, `is-neutral`, sowie `fixed` (gleiche Breite), `small` (kleines Kennzeichen) und `tint` (farbige Schrift auf leicht getöntem Grund, z. B. für nicht gewählte Filter: `<span class="wwx-badge is-error tint">`).

Aktualisieren-Knopf (ab v1.5):

* `<button type="button" class="wwx-refresh" data-refresh="schluessel"></button>`: kleiner Knopf mit Kreispfeil (CSS-Maske, kein SVG im HTML).
  Ein Klick ruft `./hook/refresh?key=schluessel` auf (JSON-Antwort `{ok, skipped, message}`); währenddessen dreht sich der Pfeil (`busy`, mindestens eine volle Umdrehung), bei Fehler hält er sofort an und zeigt die Fehlerfarbe (`error`, Rolle `--wwx-error`, Meldung als Tooltip).
  Der Knopf lädt die Kachel nicht selbst neu: Der Webhook startet das Skript, das die HTML-Variable neu schreibt, und die Kachel zeigt den neuen Inhalt über die Variablenänderung.
  Den Webhook stellt man selbst bereit, siehe [Webhook einrichten](#webhook-einrichten).
* `wwx-foot` (Fußzeile, bleibt beim Scrollen unten stehen): `<div class="wwx-foot"><span class="wwx-time">Stand …</span><button class="wwx-refresh" …></button></div>` – Knopf klein rechts neben dem Stand.
* `wwx-head` mit `wwx-title` (Kopfzeile, bleibt oben stehen) für Kacheln mit eigenen Bedienelementen oben; Knopf in normaler Größe.

Bausteine ab v1.7:

* `wwx-bar`: Leiste über einer Liste – links Suchfeld bzw. Auswahlgruppe, rechts Knöpfe. Mit `sticky` bleibt sie beim Scrollen oben.
* `wwx-btn`: Knopf in der Größe der Standard-Knöpfe der Visu (22 px hoch, 11 px Schrift, nicht fett), als `<button>` oder `<span>`.
  Farbe `accent` oder eine Palettenfarbe = gewählt/an, zusätzlich `tint` = nicht gewählt/aus, ohne Farbe = neutrale Aktion.
  Zustände: `disabled` (Attribut oder Klasse), `busy`, `error`. Hover wie beim Aktualisieren-Knopf bei allen klickbaren Knöpfen und Badges, außer gewählten, gesperrten und laufenden.
* `wwx-run`: runder Startknopf wie bei Skripten in der Visu, mit `data-refresh`/`data-args` wie alle Aktionsknöpfe: `<button class="wwx-run" data-refresh="clean" data-args="start=1" title="Reinigen"></button>`.
  Standard Akzentfarbe mit Play-Zeichen, `stop` bzw. `pause` für andere Zeichen, eigenes Zeichen über `--wwx-run-icon` (SVG als Maske). Farben, Rollen, `tint` und Zustände wie bei `wwx-btn`, bei `busy` dreht sich ein Bogen um den Knopf, dort wo beim Hover der Ring liegt (mindestens eine Umdrehung wie beim Aktualisieren-Knopf), Größe über `--wwx-run-size` (Standard 26 px = Höhe einer Formularzeile).
* `wwx-pick` (Auswahlgruppe, einer gewählt, die anderen `tint`) und `wwx-toggle` (an = voll, aus = `tint`).
* Aktions-Badges und -Knöpfe: jedes Element mit `data-refresh="schluessel"`, optional `data-args="filter=1"`, ruft `./hook/refresh?key=schluessel&filter=1` auf.
  In einer `wwx-pick`-Gruppe bzw. als `wwx-toggle` zeigt das Badge die Auswahl sofort an, bevor die Kachel neu gezeichnet wird.
* `wwx-step`: Stepper `− Wert +`, blättert durch `data-values` (Anzeige optional aus `data-labels`) und sendet `data-name=Wert` erst `data-delay` ms (Standard 800) nach dem letzten Klick.
  Mit `data-off` schaltet ein Klick auf den Wert aus bzw. wieder ein (`data-on`).
* Browser-Filter (ohne Server): Badges mit `data-v` in `<div class="wwx-pick" data-filter="schluessel">`, optional Suchfeld `<input class="wwx-search" data-filter="schluessel">`,
  Liste mit `data-filter-list="schluessel"`, Zeilen mit `data-f="wert1 wert2"` (optional `data-q` als Suchtext). Zähler `data-filter-count` (mit `data-unit`: „5 Meldungen“ / „2 von 5 Meldungen“),
  Leer-Hinweis `data-filter-none` (Text aus `data-none` des gewählten Badges). Ausgeblendet wird mit `wwx-hide`, die Auswahl bleibt je Gerät erhalten (`sessionStorage`), Esc leert die Suche.
  Später geladene Zeilen: danach `wwxFilter('schluessel')` aufrufen; jedes Filtern löst das Ereignis `wwx-filter` aus.
* `wwx-kpi`: Raster aus kleinen Kennzahl-Karten – Beschriftung `wwx-kpi-label` (Linien-Symbol 24×24 in Akzentfarbe + Text), Wert `<b>` (mit `<small>` für Einheit/Gesamt und Badges), Unterzeile `<i>`.
  Mindestbreite je Karte über `style="--wwx-kpi-min: 100px"` (Standard 120 px).
* Relative Zeiten: `<span data-wwx-ago="1764700000">vor 5 Min.</span>`, `data-wwx-until` („in 20 Min.“, „morgen 06:00“) und `data-wwx-since` (Dauer, z. B. Laufzeit „3 Tage 4 Std.“).
  Werte sind Unix-Zeitstempel in Sekunden; die Kachel schreibt einen Ersatztext, `wwx.js` hält ihn jede Minute aktuell.
* `wwx-state`: Statushinweis mit Haken im Kreis in OK-Farbe (`--wwx-ok`) (z. B. „Alles in Ordnung“ statt leerer Tabelle), `wwx-search` (Suchfeld), `wwx-hide`.

Bausteine ab v1.8:

* `wwx-label`: Zeile mit Beschriftung links (gedimmt, Zusatz in `<i>`) und Wert `<b>` rechts (Einheit in `<small>` wie bei `wwx-kpi`), z. B. über einem Balken oder einer Kurve.
* `wwx-range`: Balken mit Marke für den aktuellen Wert und optionalem Sollbereich (OK-Farbe `--wwx-ok`), Lage in Prozent über `--wwx-range-from`, `--wwx-range-to`, `--wwx-range-value`.
  `warn` färbt die Marke in Warnfarbe `--wwx-warning` (Wert außerhalb des Sollbereichs), `novalue` blendet sie aus, `accent` zeigt den Bereich in Akzentfarbe. Werte außerhalb der Skala bleiben am Rand.
  Eigene Farben je Element: `--wwx-range-band` (Bereich), `--wwx-range-mark` (Marke).
* `wwx-spark`: kleine Verlaufskurve als SVG (`viewBox="0 0 300 40"`, y zwischen 2 und 38), mit `band` (Sollbereich), `grid` (Rasterlinie) und `line` (Verlauf in Schriftfarbe); mit `accent` Verlauf und Bereich in der Farbe der Diagramme der Visu (`--chart-color` aus dem Design, ab v1.12; sonst Akzentfarbe).
  Eigene Farben je Element: `--wwx-spark-line`, `--wwx-spark-band`, z. B. `style="--wwx-spark-line: var(--accent-color)"`.

Bausteine ab v1.9:

* `wwx-timeline`: Zeitachse mit Zeiträumen je Zeile (Balken `<i>` mit `--wwx-timeline-from`, `--wwx-timeline-to`, optional `--wwx-timeline-size`), Raster `--wwx-timeline-grid`, Achse `wwx-timeline-axis` (`--wwx-timeline-at`), Legende `wwx-timeline-key`.
  Palettenfarben und `accent` am Balken, `now` schraffiert (läuft noch), Hinweis über `data-tip` + `tabindex="0"`. In Tabellen `th.wwx-timeline-col` (60 % der Breite).

Bausteine ab v1.10:

* `wwx-fix1` (an `<table class="wwx tiles">`): Die erste Spalte bleibt beim seitlichen Rollen stehen und ist etwas kräftiger, Zellen mit `colspan` (z. B. Hinweiszeilen) bleiben außen vor.
  Inhalt, der unter sie rollt, blendet an ihrer Kante weich aus (Verlauf in der Farbe der Zeile, kein Schatten).
* `wwx-scroll`: Rollbereich für eine Tabelle. Direkt im `<body>` füllt er die restliche Höhe der Kachel, nur die Tabelle rollt, Zeilen darüber und darunter (`wwx-sub`, `wwx-foot`) bleiben stehen.

Bausteine ab v1.11:

* `wwx-form`: Formularzeilen, Beschriftung links wie in den Zeilen der Visu, Bedienelemente rechts; alle Zeilen gleich hoch und gleich weit auseinander: `<div class="wwx-form"><div><span>Etage</span><div class="wwx-pick">…</div></div></div>`.
  Passen die Elemente nicht neben die Beschriftung, rutschen sie darunter und brechen um, immer rechtsbündig; `fill` an der Zeile setzt sie unter der Beschriftung in gleich breite Spalten über die ganze Breite, alle Zeilen nutzen dieselben Spalten (so viele wie passen, passt sich also selbst an das Gerät an; Spalte mindestens `--wwx-form-min`, Standard 72 px).
* `wwx-check`: Mehrfachauswahl, Schalter (`wwx-toggle`) in dieser Gruppe zeigen ein Häkchen, wenn sie an sind. Im Unterschied zu `wwx-pick` (genau eins, ohne Häkchen) sieht man so, dass mehrere gehen.
* Elemente mit `data-refresh` und der Klasse `disabled` rufen den Webhook nicht mehr auf.

Neu in v1.12:

* Rollenfarben: `--wwx-all`, `--wwx-error`, `--wwx-event`, `--wwx-warning`, `--wwx-info`, `--wwx-ok`, `--wwx-neutral` mit den Klassen `is-all` … `is-neutral` für Badges, Knöpfe und Zeitachse. Standardmäßig zeigen sie auf die Palettenfarben (Fehler = Rot …), umstellen z. B. mit `<style>:root { --wwx-event: #1abc9c; }</style>`. Die Farbklassen (`red` …) bleiben unverändert.
* Lesbarkeit: Die Schrift auf vollen Badges und Knöpfen richtet sich nach der Farbe (dunkel auf hellen Farben wie Gelb und Orange), bei `tint` ist sie aus Farbe und Schriftfarbe gemischt. „Kontrast erhöhen“: `<style>:root { --wwx-contrast-l: .6; }</style>`. Einstellbar sind auch `--wwx-tint-mix` (hell, Standard 45 %) und `--wwx-tint-mix-dark` (dunkel, Standard 60 %).
* `wwx.js` setzt `wwx-dark` an `<html>`, wenn das Theme dunkel ist (`wwx.theme()` prüft neu).
* Beim Neuladen einer HTML-Box bleibt der Inhalt unsichtbar, bis `wwx.css` geladen ist (höchstens 1,5 s). Damit springen Icons und Knöpfe nicht mehr kurz ungestylt durchs Bild.
* `wwx-spark accent` nutzt `--chart-color` aus dem Design der Visu, sonst wie bisher die Akzentfarbe.
* Klicks laufen über `wwx.send(key, args)` (Standard wie bisher `./hook/refresh`, Ergebnis `{ok, skipped, message}`), austauschbar für andere Wege. `wwx.init()` wendet Filter und relative Zeiten nach einem Austausch des Inhalts erneut an.
* Rand von `body` über `--wwx-body-margin`, Standard weiter 0 (die Visu setzt die Ränder einer HTML-Box außerhalb). Eine Modul-Kachel setzt damit die Ränder von Symcon: `:root { --wwx-body-margin: var(--margin-top) var(--margin-side) var(--margin-bottom); }`.

Neu in v1.13:

* `wwx-run`: runder Startknopf wie bei Skripten in der Visu (Wunsch von bumaas). Beim Ausführen dreht sich ein Bogen um den Knopf, mindestens eine Umdrehung.
* `wwx.version` und `wwx.api`, dazu `@version` im Kopf von `wwx.js` und `wwx.css`. Jedes Release enthält `wwx.js`, `wwx.css` und das Manifest `wwx.json`.

Neu in v1.14:

* Zustände folgen den Rollenfarben: Fehler (`error` an Knöpfen und Badges, `wwx-alert`) in `--wwx-error`, OK (`wwx-state`, Sollbereich von `wwx-range` und `wwx-spark`) in `--wwx-ok`, `wwx-range warn` in `--wwx-warning`.

Neu in v1.15 (Wunsch von bumaas):

* `wwx-progress`: Fortschrittsbalken mit Text im Balken, `<div class="wwx-progress" style="--wwx-progress-value: 98%"><span>Noch 0:01 h</span><b>98 %</b></div>`.
  Die Schrift wechselt an der Füllkante die Farbe und bleibt auf beiden Seiten lesbar. Füllung in Akzentfarbe, Palettenfarbe oder Rolle (`is-ok` …), `off` = Gerät aus (grau, `--disabled-color` der Visu), `novalue` = kein Messwert.
  Eigene Farben je Element: `--wwx-progress-fill` (Füllung), `--wwx-progress-text` (Schrift auf der Füllung).
* `wwx-device`: Gerätebild links, Inhalt rechts mit Trennlinie: `<div class="wwx-device"><img src="…" alt=""><div>…</div></div>`. Das Bild wählt der Server nach dem Status, `off` zeigt es grau und gedimmt. Breite über `--wwx-device-size` (Standard 72 px), in schmalen Kacheln (unter 280 px) rutscht das Bild über den Inhalt.
* `data-open="schluessel"`: Ein Klick öffnet das Objekt als maximierte Kachel, z. B. eine Variable mit Auswahl als Liste („Programm wählen“). Aufgebaut wie die Klicks: `data-open` → `wwx.open(key)`, die Standardumsetzung schlägt den Schlüssel in `wwx.objects` nach (`<script>wwx.objects = {program: 12345};</script>`) und ruft `openObject(id)` des HTML-SDK.
  Eine Zahl ohne Eintrag gilt selbst als ID (Kurzform). `openObject()` gibt es nur in Modul-Kacheln (ab Symcon 8.2); ohne sie (z. B. in einer HTML-Box) oder bei unbekanntem Schlüssel setzt `wwx.js` das Element auf `disabled` mit Hinweis. Ändert sich die Zuordnung, `wwx.objects` ersetzen und `wwx.init()` aufrufen. Austauschbar wie `wwx.send` über `wwx.open = function (key) { … }`.
* `wwx-slide`: Schieberegler, der auf Stufen einrastet (natives `<input type="range">` mit `step`), z. B. die Solltemperatur eines Backofens (Wunsch von bumaas):
  `<div class="wwx-slide" data-refresh="oven" data-name="temp" data-unit=" °C"><span class="wwx-btn" data-step="-1">&minus;</span><input type="range" min="50" max="275" step="5" value="180"><span class="wwx-btn" data-step="1">+</span><b>180 °C</b></div>`.
  Beim Ziehen ändern sich nur Wert `<b>` und Füllung, gesendet wird `data-name=Wert` über `wwx.send` beim Loslassen; −/+ und Tastatur senden wie der Stepper `data-delay` ms (Standard 800) nach der letzten Änderung. −/+ (Feinschritte) und `<b>` sind optional, ein unveränderter Wert wird nicht gesendet.
  `ticks` zeigt eine Marke je Stufe (bis 40 Stufen), Farbe wie bei `wwx-progress` (Akzent, Palettenfarbe, Rolle, eigene über `--wwx-slide-fill`), Zustände `disabled`, `busy`, `error` an der Box.

Neu in v1.16:

* Die Ränder einer Modul-Kachel (`--wwx-body-margin`) sind jetzt der Innenabstand von `<html>` (`box-sizing: border-box`) statt des Rands von `<body>`. Wie in einer HTML-Box ist `html, body { height: 100% }` damit die sichtbare Höhe innerhalb der Ränder, nicht 100 % plus Rand. Das gilt auch für `wwx-scroll`, das in Modul-Kacheln bisher um die Ränder zu hoch war.
  Nicht abgedeckt: `position: absolute` ohne positionierten Vorfahren sowie `vh`/`vw` beziehen sich weiter auf die ganze Kachel ohne Ränder. Abhilfe im Inhalt, z. B. `body { position: relative; min-height: 100%; }` bzw. `%` statt `vh`.

Neu in v1.17 (Rückmeldungen von bumaas):

* `data-wwx-number`: Zahlen passend zur Sprache der Seite bzw. des Browsers (Dezimal- und Tausendertrennzeichen), `<span data-wwx-number="1950.5" data-wwx-digits="1">1.950,5</span> W`. Rohwert mit Punkt, `data-wwx-digits` optional (sonst die Stellen des Rohwerts), nach dem Austausch des Inhalts `wwx.numbers()` bzw. `wwx.init()`.
* Fehlerhinweis auf Touch-Geräten (`wwx-hint`): Dort gibt es keinen Tooltip, ein abgewiesener Klick zeigt die Meldung deshalb einige Sekunden am Element; ein Tipp irgendwo schließt ihn. Mit der Maus bleibt es bei Fehlerfarbe und Tooltip. Eigene Meldungen: `wwx.hint('Text', element)`.
* Design-Leitfaden: Abschnitt 5.1 zur Visu Kachel aus dem VisuToolkit (Klicks ohne Webhook).

Neu in v1.18 (Rückmeldungen von bumaas):

* `wwx-dir`: Richtungspfeil, gedreht über `--wwx-dir` (z. B. `248deg`), für Windrichtung oder Sonnenstand. `from` dreht ihn um 180° (Windrichtung = woher), `ring` mit Kreis und Nordmarke, `accent`, eigene Farbe über `--wwx-dir-color`, Größe über `--wwx-dir-size`.
* `wwx-spark` mit Säulen: `<rect class="bar" …>` statt bzw. neben der Linie, z. B. Regen oder PV-Ertrag je Stunde; Farben wie die Linie.
* `data-confirm="Wasser absperren?"`: Rückfrage vor folgenreichen Klicks an Elementen mit `data-refresh`. Der erste Klick zeigt die Frage am Element, ein zweiter innerhalb von 4 s sendet.
* `--wwx-device-max`: Höchsthöhe für das Bild von `wwx-device` (schmale, hohe Geräte).
* `wwx-spark` hält unten 8 px Abstand (wie `wwx-kpi`), in `wwx-kpi` steht die Einheit wie bei `wwx-label` auf der Grundlinie.

Neu in v1.19:

* **Verhaltensänderung: Alles mit `is-info` bzw. `--wwx-info` ist jetzt grün statt blau** (Badges, Knöpfe, Startknöpfe, Regler, Zeitachse, Fortschrittsbalken). Die Farbklasse `blue` bleibt blau.
  Zurück zu Blau: `<style>:root { --wwx-info: var(--wwx-blue); }</style>`. Wer bisher eine Aufgabe mit `is-info` gezeigt hat, nimmt jetzt `is-task`.
* Rolle Aufgabe `is-task` / `--wwx-task` (Blau): etwas muss erledigt werden. Info (Grün) ist eine Mitteilung ohne Handlungsbedarf, OK (`is-ok`, ebenfalls Grün) ein geprüfter Zustand (Haken, Sollbereich, „fertig“).
* Palettenfarbe Braun `--wwx-brown` mit der Klasse `brown` für Badges, Knöpfe, Startknöpfe, Regler, Zeitachse und Fortschrittsbalken, ohne feste Rolle.

Neu in v1.20:

* `<select class="wwx-btn" data-refresh="…" data-name="…">`: Auswahl aus einer längeren Liste direkt in der Kachel. Gesendet wird sofort nach der Auswahl, bei einem Fehler kommt der alte Wert zurück.
* `wwx-section`: Kasten über die volle Breite für einen Abschnitt, mit optionaler Kopfzeile `wwx-section-head` (Beschriftung links, Knopf rechts).
* Pfeil am unteren Rand, wenn der Inhalt nicht in die Kachel oder in `wwx-scroll` passt. Abschalten: `<style>:root { --wwx-more: none; }</style>`.
* `data-confirm`: Ein Doppelklick bestätigt nicht mehr, die beiden Klicks müssen mindestens 0,5 s auseinander liegen.
* `wwx-kpi`: Die Einheit bleibt auch in schmalen Karten neben dem Wert, nur Karten mit Badge brechen um. Bausteine innerhalb einer Karte (z. B. `wwx-slide`) behalten ihr normales Aussehen.
* Design-Leitfaden: welche Rolle ein Gerätezustand bekommt (Abschnitt 2.1).

Neu in v1.21:

* `wwx-fill`: Der Inhalt füllt die Höhe der Kachel, ohne eigenes `height: 100%` im Skript. `<div class="wwx-kpi wwx-fill">` teilt die Höhe gleichmäßig auf die Karten auf, sonst steht alles untereinander und `wwx-foot` am unteren Rand.
* `wwx-center`: Symbol, Wert und Text in der Mitte einer kleinen Kachel.
* Beide stehen direkt im `<body>`. Passt der Inhalt nicht, rollt die Kachel wie gewohnt.

Neu in v1.22:

* Scrollbalken wie in den Listen von Symcon: Passt der Inhalt nicht, ist zuerst nur der Pfeil am unteren Rand zu sehen. Ein Klick darauf oder das Scrollen mit Mausrad und Tastatur ersetzt ihn durch den Balken. Verlässt die Maus die Kachel, kommt nach 2 Sekunden der Pfeil zurück.
* Der Balken liegt ganz rechts im Rand der Kachel, ist blass und lässt sich mit der Maus ziehen. Er braucht keinen Platz, der rechte Rand bleibt immer gleich breit.
* Er erscheint nur bei Bedienung mit der Maus. Auf Handy und Tablet ist jetzt auch der Balken des Browsers ausgeblendet (unter Android war er schwarz). Ein Tipp auf den Pfeil scrollt dort eine Seite weiter, ebenso in Tabellen mit `wwx-scroll`.
* Abschalten: `<style>:root { --wwx-scrollbar: none; }</style>`. Tabellen in `wwx-scroll` behalten ihren bisherigen Balken.
* `wwx-btn big`: großer Knopf für Touchdisplays (40 px hoch, 14 px Schrift), mit Symbol neben dem Text: `<button class="wwx-btn big accent"><svg …></svg>Smart</button>`. Farben und Zustände wie bei jedem Knopf, auch für `select`.
* Graue Texte (`wwx-sub`, `wwx-dim`, `wwx-time`, `wwx-note`, `wwx-label`, Tabellenkopf, Kartenbeschriftung, neutrales Badge) sind kräftiger und überall gleich: 65 % der Schriftfarbe statt 45 bis 55 %.

Allgemein:

* Palettenfarben als CSS-Variablen, je Kachel überschreibbar: `--wwx-green`, `--wwx-blue`, `--wwx-yellow`, `--wwx-orange`, `--wwx-red`, `--wwx-violet`, `--wwx-gray`, `--wwx-brown`, z. B. `<style>:root { --wwx-red: #e53935; }</style>` (nur die Nuance; einen anderen Farbton bekommt man über die Rollenfarben).
  Die Akzentfarbe kommt immer aus dem Theme der Kachel-Visu (`--accent-color`).
* Global wirken nur die Ränder der Kachel (Innenabstand von `<html>`, 0, einstellbar über `--wwx-body-margin`) und der Scrollbalken der Kachel (nur mit der Maus), dazu die Höhenaufteilung von `<html>` und `<body>`, wenn ein `wwx-scroll`, `wwx-fill` oder `wwx-center` direkt im `<body>` steht; alle Bausteine tragen das Präfix `wwx-`.
* `wwx.js` läuft in einem eigenen Gültigkeitsbereich und legt nur `wwxFilter()` und `wwx` (`{filter, times, theme, init, send, text, version, api}`) global an. Das Stylesheet wird aus demselben Ordner wie `wwx.js` geladen.
* `wwx.version` nennt die Version von `wwx.js` und `wwx.css` (steht auch als `@version` im Kopf beider Dateien), `wwx.api` die Hauptversion der Schnittstelle (`wwx`, Klassen `wwx-…`, Antwort `{ok, skipped, message}`). Sie ändert sich nur bei inkompatiblen Änderungen.
* Zu jedem Release liegen `wwx.js`, `wwx.css` und das Manifest `wwx.json` (Version, API, Prüfsummen) unter [Releases](https://github.com/Wilkware/WwxTileVisu/releases).
* Texte der Bausteine („Fehler“, „Nicht erreichbar“, „2 von 5“, „vor 5 Min.“ …) gibt es auf Deutsch und Englisch, je nach `<html lang>` bzw. Browsersprache (sonst Englisch). Einzelne Texte lassen sich überschreiben: `<script>wwx.text.of = 'aus';</script>`.

### 2. Voraussetzungen

* Symcon ab Version 8.1
* Aktueller Browser bzw. App mit Unterstützung relativer CSS-Farben (`rgb(from …)`) und `color-mix()`, sonst fehlen Hintergründe und Tönungen:

  | Browser | Mindestversion |
  | ------- | -------------- |
  | Chrome / Edge / Android WebView | 122 |
  | Firefox | 128 |
  | Safari / iOS / iPadOS | 18 |

* Farben kommen aus den Theme-Variablen der Kachel-Visu (`--content-color`, `--card-color`, `--accent-color`)

### 3. Installation

1. Repository `https://github.com/Wilkware/WwxTileVisu` auschecken.
2. Dateien `wwx.css` und `wwx.js` in den Ordner `user` von Symcon legen. Er wird unter `./user/` ausgeliefert und übersteht Symcon-Updates.
    Beide Dateien müssen im selben Ordner liegen, `wwx.js` lädt das Stylesheet von dort.

    | System | Ordner |
    | ------ | ------ |
    | Linux, Raspberry Pi, SymBox | `/var/lib/symcon/user/` |
    | Windows | `C:\ProgramData\Symcon\user\` |

    Der Symcon-Ordner selbst lässt sich mit `IPS_GetKernelDir()` abfragen, `user` liegt direkt darunter.
3. Folgende Zeile vor dem bestehenden HTML-Code einfügen ...  
    `<script type="application/javascript" src="./user/wwx.js"></script>`  
    ... oder, für Nutzer meiner [Pittis Skript-Bibliothek](https://community.symcon.de/t/pittis-skript-bibliothek/131876):  
    `$html = __TILE_VISU_SCRIPT; // als erste Zeile der HTML-Definition schreiben`
4. Optional gegen den Browser-Cache: Version an das Skript hängen, z. B. `src="./user/wwx.js?v=1.22.20261230"`.  
    `wwx.js` lädt das Stylesheet dann mit derselben Version (`wwx.css?v=…`). Nach Änderungen am Stylesheet nur die Version hochzählen.

> [!NOTE]
> Bisher wurde das Tile-Verzeichnis `/usr/share/symcon/tile/` (Aufruf `./tile/wwx.js`) empfohlen. Das funktioniert weiterhin, gehört aber zur Symcon-Installation
> und kann bei einem Update verloren gehen. Beim Umzug nach `user` den Pfad im `<script>` anpassen.

#### Webhook einrichten

Nur nötig, wenn der Aktualisieren-Knopf `wwx-refresh`, Aktions-Badges/-Knöpfe mit `data-refresh` oder der Stepper `wwx-step` genutzt werden.

1. Ein neues Skript anlegen und folgenden Code einfügen. Im Array `$hooks` je Schlüssel (`data-refresh`) die ID des Skripts eintragen, das die HTML-Variable der Kachel neu schreibt.
   Nutzt die Kachel `data-args` oder einen Stepper, unter `args` je Parametername die erlaubten Werte angeben.
2. In der Instanz _WebHook Control_ (Kern Instanzen) einen Hook `/hook/refresh` anlegen und als Ziel dieses Skript wählen. Der Pfad ist in `wwx.js` fest vorgegeben.
3. Im HTML der Kachel den Knopf mit dem passenden Schlüssel ausgeben, z. B. `<button type="button" class="wwx-refresh" data-refresh="wetter"></button>`
   oder `<span class="wwx-badge is-error tint" data-refresh="meldungen" data-args="filter=1">Fehler</span>`.

```php
<?php

declare(strict_types=1);

// Webhook /hook/refresh for wwx-refresh buttons, action badges and steppers.
// Key (data-refresh) => target script and allowed arguments (name => allowed values)
$hooks = [
    'wetter' => ['script' => 12345],
    'meldungen' => ['script' => 23456, 'args' => ['filter' => ['0', '1', '2']]],
    'heizung' => ['script' => 34567, 'args' => ['temp' => ['18', '19', '20', '21', '22']]],
];
// Lock time per key in seconds (only for calls without arguments)
$cooldown = 30;

header('Content-Type: application/json');
$key = (string) ($_GET['key'] ?? '');
$hook = $hooks[$key] ?? null;
if ($hook === null || !IPS_ScriptExists($hook['script'])) {
    echo json_encode(['ok' => false, 'skipped' => false, 'message' => 'Unbekannter Schlüssel']);
    return;
}
$args = [];
foreach ($hook['args'] ?? [] as $name => $allowed) {
    if (!isset($_GET[$name])) {
        continue;
    }
    $value = $_GET[$name];
    if (!is_string($value) || !in_array($value, $allowed, true)) {
        echo json_encode(['ok' => false, 'skipped' => false, 'message' => 'Ungültiger Wert']);
        return;
    }
    $args[$name] = $value;
}
if ($args === [] && (time() - IPS_GetScript($hook['script'])['ScriptExecuted']) < $cooldown) {
    echo json_encode(['ok' => true, 'skipped' => true, 'message' => 'Gerade erst aktualisiert']);
    return;
}
IPS_RunScriptWaitEx($hook['script'], ['ARGS' => json_encode($args)]);
echo json_encode(['ok' => true, 'skipped' => false, 'message' => 'Aktualisiert']);
```

Im Zielskript kommen die geprüften Werte als JSON in `$_IPS['ARGS']` an. Bei einem Lauf per Timer oder ohne Argumente ist die Liste leer:

```php
$args = json_decode($_IPS['ARGS'] ?? '[]', true) ?: [];
$filter = (int) ($args['filter'] ?? 0);
```

Antwort an `wwx.js`:

| Feld      | Bedeutung |
| --------- | --------- |
| `ok`      | `false` färbt den Knopf in der Fehlerfarbe (`--wwx-error`), `message` erscheint als Tooltip. |
| `skipped` | `true`, wenn das Skript wegen der Sperrzeit nicht gestartet wurde. Das ist kein Fehler, die Daten sind ja gerade erst frisch (`ok` bleibt `true`). |
| `message` | Kurzer Text, z. B. für den Tooltip im Fehlerfall. |

> [!IMPORTANT]
> Ein Webhook ist ohne Anmeldung erreichbar, auch über Symcon Connect. Deshalb nimmt das Skript nur die im Array hinterlegten Schlüssel und Werte an und führt nie eine Skript-ID aus der URL aus.
> Nicht hinterlegte Parameter werden ignoriert, ein nicht erlaubter Wert wird abgelehnt.
> Die Sperrzeit verhindert, dass Doppelklicks, mehrere Geräte oder wiederholte Aufrufe das Zielskript mehrfach starten und externe Dienste im Sekundentakt abfragen.
> Sie richtet sich nach dem letzten Lauf des Zielskripts, ein Lauf per Timer zählt also mit.
> Aufrufe mit Argumenten (Auswahl, Schalter, Stepper) laufen immer, sonst ginge eine Änderung kurz nach dem letzten Lauf verloren.

Eine ausführliche Beschreibung der Technik und Zusammenhänge kann auf meinem [Blog](https://wilkware.de) auf der Seite [WwxTileVisu](https://wilkware.de/skins/wwx-tile-visu/) nachgelesen werden.

### 4. Versionshistorie

v1.22.20261230

* _NEU_: Scrollbalken ganz rechts im Rand der Kachel wie in den Listen von Symcon, nur mit der Maus (abschalten mit `--wwx-scrollbar: none`)
* _NEU_: Der Pfeil am unteren Rand ist anklickbar: Er zeigt den Scrollbalken oder scrollt eine Seite weiter (Touch, `wwx-scroll`)
* _NEU_: `wwx-btn big`, großer Knopf für Touchdisplays
* _FIX_: Graue Texte waren schlecht zu lesen, vor allem im hellen Theme (jetzt einheitlich 65 % der Schriftfarbe)
* _FIX_: Passte der Inhalt nicht in die Kachel, war der rechte Rand 4 Pixel breiter (Chrome)
* _FIX_: Beim Scrollen auf dem Handy erschien ein schwarzer Scrollbalken (Android)

v1.21.20261229

* _NEU_: `wwx-fill` füllt die Höhe der Kachel (Karten oder Liste), `wwx-center` setzt den Inhalt einer kleinen Kachel in die Mitte

v1.20.20261228

* _NEU_: Auswahl aus einer Liste mit `<select class="wwx-btn" data-refresh data-name>`
* _NEU_: Abschnitt `wwx-section` mit optionaler Kopfzeile `wwx-section-head`
* _NEU_: Pfeil am unteren Rand, wenn der Inhalt nicht in die Kachel oder in `wwx-scroll` passt (abschalten mit `--wwx-more: none`)
* _FIX_: Ein Doppelklick bestätigte die Rückfrage von `data-confirm` sofort
* _FIX_: Nach einem Fehler blieb der Fehlertext als Tooltip stehen, auch wenn der nächste Versuch klappte
* _FIX_: In schmalen `wwx-kpi`-Karten rutschte die Einheit unter die Zahl
* _FIX_: `wwx-kpi` veränderte Bausteine innerhalb einer Karte, z. B. den Wert von `wwx-slide`; die Regeln gelten nur noch für `<b>` und `<i>` direkt in der Karte
* _CHG_: Design-Leitfaden mit Gerätezuständen (2.1) und den Abschnitten 4.25 bis 4.27, Demo mit Auswahl und Abschnitt

v1.19.20261223

* _NEU_: Rolle Aufgabe `is-task` / `--wwx-task` (Blau) für „etwas muss erledigt werden“
* _NEU_: Palettenfarbe Braun `--wwx-brown` mit der Klasse `brown` (Badge, Knopf, Startknopf, Regler, Zeitachse, Fortschrittsbalken)
* _CHG_: **Info (`is-info`, `--wwx-info`) ist grün statt blau** – bestehende Kacheln mit `is-info` werden grün, alte Farbe über `--wwx-info: var(--wwx-blue)`
* _CHG_: Design-Leitfaden mit Rolle Aufgabe und der Abgrenzung Info/OK, Demo mit Braun, Aufgabe und Meldungsliste über Rollen

v1.18.20261221

* _NEU_: Richtungspfeil `wwx-dir` (`--wwx-dir`, `from`, `ring`, `accent`) für Windrichtung und Sonnenstand (Wunsch von bumaas)
* _NEU_: Säulen in `wwx-spark` (`rect.bar`), z. B. Regen je Stunde (Wunsch von bumaas)
* _NEU_: Rückfrage `data-confirm` vor folgenreichen Klicks, zweiter Klick innerhalb von 4 s sendet (Wunsch von bumaas)
* _NEU_: Höchsthöhe für das Gerätebild über `--wwx-device-max` (Wunsch von bumaas)
* _CHG_: Einheit in `wwx-kpi` auf der Grundlinie wie bei `wwx-label`, Badges bleiben mittig und rutschen in schmalen Karten in die nächste Zeile, statt über den Rand zu ragen
* _FIX_: Unter `wwx-spark` fehlte der Abstand, ein folgendes `wwx-kpi` stieß an die Kurve
* _CHG_: Design-Leitfaden mit Abschnitt 4.23 Richtung und 4.24 Rückfrage, Wetter-Kachel in der Demo

v1.17.20261213

* _NEU_: `data-wwx-number` (optional `data-wwx-digits`) formatiert Zahlen passend zur Sprache, `wwx.numbers()` für nachgeladene Inhalte
* _NEU_: Fehlerhinweis auf Touch-Geräten (`wwx-hint`): ein abgewiesener Klick zeigt die Meldung einige Sekunden am Element statt nur im Tooltip, auch bei `data-open` ohne Ziel; `wwx.hint(text, el)` für eigene Meldungen
* _CHG_: Design-Leitfaden mit Abschnitt 4.22 Zahlen und 5.1 Visu Kachel (VisuToolkit), Beispiel in der Demo

v1.16.20261211

* _CHG_: Ränder einer Modul-Kachel (`--wwx-body-margin`) als Innenabstand von `<html>` statt Rand von `<body>`; `height: 100%` an `<body>` ist damit die sichtbare Höhe wie in der HTML-Box
* _FIX_: `wwx-scroll` war in Modul-Kacheln um die Ränder zu hoch

v1.15.20261210

* _NEW_: Fortschrittsbalken `wwx-progress` mit Text im Balken, Farben, Rollen, `off` und `novalue` (Wunsch von bumaas)
* _NEW_: Gerätebild `wwx-device`, mit `off` grau (Wunsch von bumaas)
* _NEW_: `data-open` öffnet ein Objekt der Visu über `openObject()` in Modul-Kacheln, Zuordnung Schlüssel → ID über `wwx.objects`, austauschbar über `wwx.open` (Wunsch von bumaas)
* _NEW_: Schieberegler `wwx-slide`, rastet auf Stufen ein, sendet beim Loslassen, optional −/+ und Rastmarken (Wunsch von bumaas)
* _CHG_: Demo mit Gerätekachel, Schiebereglern und Fortschrittsbalken

v1.14.20261210

* _CHG_: Fehlerzustände (`error`) von Aktualisieren-Knopf, Badge, Knopf und Startknopf sowie `wwx-alert` in der Rollenfarbe Fehler (`--wwx-error`)
* _CHG_: `wwx-state`, Sollbereich von `wwx-range` und `wwx-spark` in der Rollenfarbe OK (`--wwx-ok`), Marke `warn` in der Rollenfarbe Warnung (`--wwx-warning`)
* _CHG_: Demo mit Schalter zum Testen der Rollenfarben, Filter mit Rollen statt Farben
* _FIX_: Haken bei `wwx-state` folgt der Farbpalette (war fest im SVG)

v1.13.20261209

* _NEW_: Runder Startknopf `wwx-run` wie bei Skripten in der Visu (Play, `stop`, `pause`, eigenes Zeichen über `--wwx-run-icon`); beim Ausführen dreht sich ein Bogen um den Knopf, mindestens eine Umdrehung (Wunsch von bumaas)
* _NEW_: Version und Schnittstelle abfragbar über `wwx.version` und `wwx.api`, `@version` im Kopf von `wwx.js` und `wwx.css`
* _NEW_: Jedes GitHub-Release enthält `wwx.js`, `wwx.css` und das Manifest `wwx.json` (Version, API, Prüfsummen) für automatische Aktualisierung
* _CHG_: Design-Leitfaden: Hauptaktion als runder Startknopf
* _CHG_: Demo mit Startknopf in der Formular-Kachel

v1.12.20261207

* _NEW_: Rollenfarben `--wwx-all`, `--wwx-error`, `--wwx-event`, `--wwx-warning`, `--wwx-info`, `--wwx-ok`, `--wwx-neutral` mit den Klassen `is-…` für Badges, Knöpfe und Zeitachse; Bedeutungen lassen sich umstellen, ohne die Palette zu ändern
* _NEW_: Lesbarkeit: Schrift auf vollen Badges und Knöpfen richtet sich nach der Farbe, bei `tint` gemischt aus Farbe und Schriftfarbe; „Kontrast erhöhen“ über `--wwx-contrast-l`; auf Akzent „Inhalt auf Akzent“ aus dem Design, falls vorhanden (Regeln von bumaas)
* _NEW_: `wwx.send` für alle Klicks (Standard `./hook/refresh`), `wwx.init()` nach einem Austausch des Inhalts, `wwx.theme()` und Klasse `wwx-dark`
* _NEW_: Rand von `body` über `--wwx-body-margin` einstellbar (Standard weiter 0)
* _CHG_: Beim Neuladen einer HTML-Box bleibt der Inhalt unsichtbar, bis `wwx.css` geladen ist – keine riesigen Icons und kein Scrollbalken mehr
* _CHG_: `wwx-spark accent` nutzt die Diagrammfarbe aus dem Design (`--chart-color`), falls vorhanden
* _CHG_: Design-Leitfaden: Bedeutungen über Rollen statt Farben
* _CHG_: Demo mit Rollenfarben und Regler für den Kontrast

v1.11.20261205

* _NEW_: Formularzeilen `wwx-form` (Anregung von bumaas): Beschriftung links wie in der Visu, Bedienelemente rechts, Umbruch rechtsbündig; dazu `fill` für gleich breite Spalten
* _NEW_: Mehrfachauswahl `wwx-check`: eingeschaltete Schalter zeigen ein Häkchen (Anregung von bumaas)
* _CHG_: Aktualisieren-Knopf dreht mindestens eine volle Umdrehung, bei Fehler hält er sofort an (Dank an bumaas)
* _CHG_: Design-Leitfaden: Filter ohne eigene Bedeutung in Akzentfarbe
* _FIX_: Elemente mit `data-refresh` und `disabled` riefen den Webhook trotzdem auf

v1.10.20261204

* _NEW_: Ziffern gleich breit in `wwx-num` und `wwx-tr1…10`: Die Ziffern 0 bis 9 kommen aus Roboto, das die Kachel-Visu mitliefert, alles andere bleibt Poppins; Grundschrift über `--wwx-font` (Dank an bumaas)
* _NEW_: Hilfsklasse `wwx-digits` für gleich breite Ziffern ohne andere Ausrichtung, z. B. für Uhrzeiten
* _NEW_: Feste erste Spalte `wwx-fix1` und Rollbereich `wwx-scroll` für breite Tabellen in schmalen Kacheln (Dank an bumaas)
* _CHG_: Demo mit den Schriften der Visu (Poppins, Ziffern aus Roboto) über Google Fonts

v1.9.20261204

* _NEW_: Zeitachse `wwx-timeline` mit Zeiträumen je Zeile, Achse `wwx-timeline-axis`, Legende `wwx-timeline-key`, laufende Zeiträume schraffiert (`now`), Hinweis über `data-tip` ohne JavaScript (Dank an bumaas)
* _CHG_: Zahlenzelle `wwx-num` in der Doku mit Versionsangabe

v1.8.20261203

* _NEW_: Zahlenzelle `wwx-num` (rechtsbündig, ohne Umbruch, Ziffern gleich breit), unabhängig von der Spaltennummer
* _CHG_: Ausrichtung `wwx-tr1…10` mit gleich breiten Ziffern (`tabular-nums`)
* _CHG_: Installation im Ordner `user` (übersteht Updates), Pfade für Linux und Windows
* _NEW_: Beschriftungszeile `wwx-label`, Balken mit Sollbereich `wwx-range` (`warn`, `novalue`, `accent`) und Verlaufskurve `wwx-spark` (`accent`), Farben über CSS-Variablen anpassbar (Dank an bumaas)
* _CHG_: Fester Tabellenkopf liegt über positionierten Inhalten der Zeilen (`z-index: 1`)

v1.7.20261202

* _NEW_: Knopf `wwx-btn` in Visu-Größe mit Farben `accent` und Palette, `tint` = nicht gewählt, Zustände `disabled`, `busy`, `error`
* _NEW_: Leiste `wwx-bar` (optional `sticky`), Auswahlgruppe `wwx-pick`, Schalter `wwx-toggle`
* _NEW_: Aktions-Badges/-Knöpfe: jedes Element mit `data-refresh` und optional `data-args` ruft die Weiche auf, sofortige Rückmeldung in Gruppen und Schaltern
* _NEW_: Stepper `wwx-step` (− Wert +, sendet verzögert nach dem letzten Klick, optional aus/ein über `data-off`/`data-on`)
* _NEW_: Browser-Filter mit Suchfeld `wwx-search`, Zähler, Leer-Hinweis, `wwx-hide` und `wwxFilter()`
* _NEW_: Kennzahl-Raster `wwx-kpi` (Beschriftung mit Symbol, Wert, Unterzeile)
* _NEW_: Relative Zeiten `data-wwx-ago`, `data-wwx-until`, `data-wwx-since` (minütlich aktualisiert)
* _NEW_: Statushinweis `wwx-state`, Badge-Farben `gray` und `accent`
* _NEW_: Palettenfarben als CSS-Variablen `--wwx-…`, Ausrichtung auch als `wwx-tc1…10`/`wwx-tr1…10`
* _NEW_: Texte de/en über `wwx.text`
* _NEW_: Design-Leitfaden (`docs/de/DESIGN.md`) und Demo aller Bausteine (`examples/demo.html`)
* _CHG_: `wwx.js` läuft gekapselt (nur `wwxFilter` und `wwx` global), Stylesheet wird aus dem Ordner des Skripts geladen
* _CHG_: Webhook-Beispiel prüft erlaubte Werte je Schlüssel (`data-args`, Stepper) und reicht sie als `ARGS` an das Zielskript weiter
* _CHG_: Kurzbeschreibung und Funktionsumfang auf die Kachel-Visu ausgerichtet, WebFront-Kompatibilität als eigener Absatz
* _FIX_: Kacheln mit eigenen globalen Namen (z. B. `const root`) brechen nicht mehr ab

v1.6.20261130

* _NEW_: Badge-Farbe `violet` (z. B. „Alle“ in Filtern)
* _NEW_: Badge-Variante `tint` (farbige Schrift auf getöntem Grund, etwas leichtere Schrift), z. B. für nicht gewählte Filter – gewählt voll, sonst `tint`

v1.5.20261128

* _NEW_: Aktualisieren-Knopf `wwx-refresh` (Kreispfeil als CSS-Maske, kein SVG im HTML), Zustände `busy` (Pfeil dreht sich) und `error` (rot, Meldung als Tooltip)
* _NEW_: Klick-Behandlung in `wwx.js`: Aufruf `./hook/refresh?key=…` (aus `data-refresh`), Auswertung der JSON-Antwort; ein laufender Aufruf wird nicht doppelt gestartet
* _NEW_: Fußzeile `wwx-foot` (`sticky` unten, Hintergrund wie die Kachel): Stand `wwx-time` links, kleiner Knopf rechts – Standardplatz für den Knopf
* _NEW_: Kopfzeile `wwx-head` mit `wwx-title` (`sticky` oben) für Kacheln mit eigenen Bedienelementen oben
* _NEW_: Beispiel-Skript für den Webhook `/hook/refresh` mit Sperrzeit je Schlüssel in der Dokumentation

v1.4.20261104

* _NEW_: Tabellenstil `tiles` (Zeilen als Kacheln, Sortierpfeil über `sel`/`asc`, markierte Zeile)
* _NEW_: Version aus `wwx.js?v=…` wird an `wwx.css` weitergegeben (gegen den Browser-Cache)
* _NEW_: Hilfsklassen `wwx-sub`, `wwx-dim`, `wwx-nowrap`, `wwx-alert`, `wwx-note`, `wwx-time`, `wwx-badge` und Spaltenklasse `fit`
* _CHG_: Standardtabelle: Zeilen abwechselnd hinterlegt statt Trennlinien, Zellen leicht gedimmt, Kopf abgerundet
* _FIX_: Dokumentation der Tabellenstile

v1.3.20250829

* _FIX_: Kleine Anpassung beim Tabellenkopf von `lines`
* _FIX_: Dokumentation aktualisiert

v1.2.20250721

* _FIX_: CSS wird jetzt über `/tile` geladen
* _FIX_: Scrollbar-Thumb standardmäßig auf transparent gesetzt
* _FIX_: Dokumentation angepasst

v1.1.20241221

* _NEW_: Tabellenstyle `theme` (head), Tabellenkopffarbe wie Theme-Farbe
* _NEW_: Sticky (stehender) Tabellenkopf
* _FIX_: Tabellenstyle `lines` (head) funktioniert beim Scrollen korrekt
* _FIX_: Meta-Tag wird jetzt von Symcon ausgeliefert bzw. bereitgestellt

v1.0.20240702

* _NEW_: Initialversion

## 👨‍💻 Entwickler

Seit nunmehr über 10 Jahren fasziniert mich das Thema Haussteuerung. In den letzten Jahren betätige ich mich auch intensiv in der Symcon Community und steuere dort verschiedenste Skripte und Module bei. Ihr findet mich dort unter dem Namen @pitti ;-)

[![GitHub](https://img.shields.io/badge/GitHub-@wilkware-181717.svg?style=for-the-badge&logo=github)](https://wilkware.github.io/)

## 💰 Spenden

Die Software ist für die nicht-kommerzielle Nutzung kostenlos, über eine Spende bei Gefallen des Skins würde ich mich freuen.

[![PayPal](https://img.shields.io/badge/PayPal-spenden-00457C.svg?style=for-the-badge&logo=paypal)](https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=8816166)

## ©️ Lizenz

Namensnennung - Nicht-kommerziell - Weitergabe unter gleichen Bedingungen 4.0 International

[![License](https://img.shields.io/badge/License-CC_BY--NC--SA_4.0-EF9421.svg?style=for-the-badge&logo=creativecommons)](https://creativecommons.org/licenses/by-nc-sa/4.0/)
