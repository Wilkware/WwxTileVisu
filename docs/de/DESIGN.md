# 🎨 WwxTileVisu – Design-Leitfaden für eigene Kacheln

Dieser Leitfaden beschreibt, wie man mit `wwx.css`/`wwx.js` eigene HTML-Kacheln (Variable mit Darstellung _Webinhalt_) baut, die zusammenpassen und wie die Standard-Elemente der Kachel-Visu aussehen.
Alle Bausteine sind in [`examples/demo.html`](../../examples/demo.html) zu sehen. Installation und Webhook: siehe [README](README.md). Mit der Visu Kachel aus dem VisuToolkit laufen Klicks ohne Webhook, siehe [5.1](#51-mit-der-visu-kachel-visutoolkit).

## 1. Grundsätze

1. **Symcon-Optik zuerst:** Kacheln sollen aussehen wie die Standard-Elemente der Visu (Knöpfe, Schalter, Listen). Im Zweifel an den Symcon-Knöpfen messen.
2. **Eine Quelle:** Gestaltung und wiederkehrendes Verhalten (Knöpfe, Filter, Suche, Stepper, Aktualisieren, relative Zeiten) kommen aus `wwx.css`/`wwx.js`.
   Eigenes CSS/JS in der Kachel nur für echte Sonderelemente – mit eigenem Präfix (z. B. `epg-`) und gekapselt in einer Funktion, damit keine globalen Namen entstehen.
3. **Theme-fest:** Nur Theme-Variablen (`--content-color`, `--card-color`, `--accent-color`) und Palettenfarben (`--wwx-…`), keine festen Grautöne. Jede Kachel hell **und** dunkel prüfen.
4. **Ruhig:** Fett nur für Beschriftungen, Werte und Zustands-Badges. Keine Rahmen (Ausnahme: Eingabefelder), keine Schatten, keine farbigen Spangen.
5. **Eine Knopfgröße:** Alle Bedienelemente einer Kachel sind gleich hoch (22 px), auch Eingabe- und Suchfelder. Ausnahme ab v1.22: `big` (40 px) für die Hauptaktionen einer Kachel am Touchdisplay, innerhalb einer Zeile nicht mischen.
6. **Kein eigener Titel:** Den Kacheltitel zeigt Symcon. Eine Leiste oben nur, wenn die Kachel dort Bedienelemente braucht.

## 2. Farben – Bedeutung oder Bedienung

Die wichtigste Regel: **Rollenfarben zeigen einen Zustand oder eine Bedeutung, die Akzentfarbe zeigt Bedienung.** Ein OK-Zustand ist grün, nicht in Akzentfarbe.

| Rolle | Klasse / Variable (ab v1.12) | Standardfarbe | Beispiele |
| ----- | ---------------------------- | ------------- | --------- |
| Bedienung an / gewählt | `accent` | Akzent | Schalter an, gewählter Reiter, Stepper-Wert, „Jetzt“ |
| Bedienung aus / nicht gewählt | `accent tint` | Akzent | Schalter aus, anderer Reiter, Stepper „Aus“ |
| Fehler | `is-error` / `--wwx-error` | Rot | Fehler, Alarm, Sperrung |
| Warnung | `is-warning` / `--wwx-warning` | Gelb | Warnung, Baustelle |
| Ereignis / dringlicher Hinweis | `is-event` / `--wwx-event` | Orange | Ereignis, „Heute“ |
| Erfolg / OK | `is-ok` / `--wwx-ok` | Grün | Erfolg, „Alles in Ordnung“ |
| Aufgabe (ab v1.19) | `is-task` / `--wwx-task` | Blau | etwas muss erledigt werden: Filter wechseln, Müll rausstellen |
| Info | `is-info` / `--wwx-info` | Grün (bis v1.18 Blau) | Mitteilung ohne Handlungsbedarf: Hinweis, Update verfügbar |
| Neutral | `is-neutral` / `--wwx-neutral` | Grau | wartet, Benutzer, unbestimmt |
| „Alle“ in Filtern | `is-all` / `--wwx-all` | Violett | immer „Alle“ |
| Vergangen / unwichtig | ohne Farbe + `wwx-dim` | – | vorbei, offen |

* **Rolle statt Farbe:** Für einen Zustand die Rollen-Klasse nehmen (`is-error`), nicht die Farbe (`red`). Stellt jemand die Bedeutung um, folgt die Kachel. Die Farbklassen (`red`, `green` …) bleiben für freie Gestaltung ohne feste Bedeutung, z. B. den Frostbereich bei `wwx-range` oder „kürzer als üblich“ bei `wwx-timeline`.
* **Info oder OK:** Beide sind grün, gemeint ist aber Verschiedenes. Info ist eine Mitteilung (es gibt etwas zu wissen), OK ein geprüfter Zustand (Haken, Sollbereich, „fertig“, „Alles in Ordnung“). Muss jemand etwas tun, ist es eine Aufgabe (`is-task`). Die Rolle nach der Bedeutung wählen, dann passt die Kachel auch, wenn jemand eine Farbe umstellt.
* **Palette:** Grün, Blau, Gelb, Orange, Rot, Violett, Grau und Braun (`brown`, ab v1.19, ohne feste Rolle). Türkis ist bewusst keine Palettenfarbe, es ist die Standard-Akzentfarbe von Symcon.
* **Bedienung mit Bedeutung** darf eine Rollenfarbe tragen (Filter „Fehler“ `is-error`, Gruppe „Fahrzeuge“ `is-ok`): gewählt voll, sonst dieselbe Rolle `tint`.
* `tint` = farbige Schrift auf leicht getöntem Grund.
* **Schriftfarbe:** Sie richtet sich nach dem Grund. Auf vollen Farben wird sie dunkel oder weiß, je nach Helligkeit der Farbe; auf Akzentgrund gilt „Inhalt auf Akzent“ aus dem Design der Visu (`--on-accent-color`, in der HTML-Box bei neueren Symcon-Versionen), sonst dieselbe Regel. Bei `tint` ist sie aus Farbe und Schriftfarbe gemischt, im dunklen Theme mit mehr Farbe. Eigene Farben brauchen deshalb keine eigene Schriftfarbe.
* **Kontrast erhöhen:** `<style>:root { --wwx-contrast-l: .6; }</style>` gibt auch Rot, Grün, Blau und Grau dunkle Schrift.
* Liegt die eigene Akzentfarbe nah an Rot oder Orange, unterscheiden sich Bedienung und Zustand über die Form: Bedienung = Knopf (`wwx-btn`, normal, 22 px hoch), Zustand = Badge (fett, klein).
* **Anpassen:** Eine Bedeutung umstellen über die Rolle, z. B. Ereignis in Türkis: `<style>:root { --wwx-event: #1abc9c; }</style>`. Die Palettenfarben (`--wwx-red` …) nur in der Nuance ändern, nicht im Farbton, sonst steht `red` im HTML und man sieht etwas anderes. Keine Rolle auf die Akzentfarbe legen. Die Akzentfarbe kommt immer aus dem Theme der Visu.

### 2.1 Zustand eines Geräts (ab v1.20)

Welche Rolle ein Gerät in seiner Status-Plakette bekommt (`wwx-badge`):

| Zustand des Geräts | Rolle | Beispiel |
| ------------------ | ----- | -------- |
| läuft, lädt | `is-info` | „Läuft“ |
| fertig, alles in Ordnung (auch Dauerbetrieb) | `is-ok` | „Fertig“ |
| fertig, muss noch ausgeräumt werden | `is-task` | „Fertig“ |
| pausiert | `is-warning` | „Pausiert“ |
| wartet auf eine Handlung | `is-task` | „Eingriff nötig“ |
| Störung | `is-error` | „Störung“ |
| Startvorwahl, wartet auf Strom, keine Verbindung | `is-neutral` | „Wartet“ |
| bereit, aus, Standby | keine Plakette, nur Text | „Bereit“ |

* „Läuft“ und „Fertig“ sind beide grün, der Text macht den Unterschied. Muss jemand etwas tun, ist es immer `is-task`.
* Kein `accent tint` für einen Zustand: Das heißt „Bedienung aus“ und sieht aus wie ein Schalter.

## 3. Schrift und Texte

* Leisten, Knöpfe und Badges: **11 px**. Bedienelemente erben nie die größere Grundschrift der Kachel.
* **Bedienelemente nicht fett** (wie die Standard-Knöpfe der Visu). Zustands-Badges fett, Eingabewerte fett, Suchtext normal.
* Unterzeile: `wwx-sub` (klein, gedimmt). Zeiten und Stand: `wwx-time`. Vergangenes: `wwx-dim`. Hervorhebung in Fehlerfarbe: `wwx-alert`.
* Texte aus `wwx.js` kommen aus `wwx.text` (de/en nach `<html lang>` bzw. Browsersprache) und lassen sich überschreiben (`wwx.text.of = 'aus';`). Texte der Kachel selbst schreibt das Skript.

## 4. Bausteine

### 4.1 Leiste oben – `wwx-bar`

```html
<div class="wwx-bar">
  <div class="wwx-pick">…Auswahl…</div>
  <div>…Knöpfe/Schalter…</div>
</div>
```

Links Beschriftung, Suchfeld oder Auswahlgruppe, rechts Knöpfe. Abstand zur Liste 6 px (eingebaut). `wwx-bar sticky` bleibt beim Scrollen oben (für Listen ohne klebenden Tabellenkopf).

Mehrere Zeilen mit Beschriftung und Bedienelementen (Einstellungen, Steuerung eines Geräts): `wwx-form` statt gestapelter Leisten.

```html
<div class="wwx-form">
  <div><span>Etage</span><div class="wwx-pick">…</div></div>
  <div class="fill"><span>Räume</span><div class="wwx-check">…</div></div>
  <div><span>Befehl</span><div>…Knöpfe…</div></div>
</div>
```

* Beschriftung in normaler Größe wie in den Zeilen der Visu, Bedienelemente rechts; alle Zeilen gleich hoch und gleich weit auseinander.
* Passen die Bedienelemente nicht neben die Beschriftung, rutschen sie darunter und brechen um, immer rechtsbündig (Tablet eine Zeile, Handy zwei).
* `fill`: für viele Einträge (Räume) gleich breite Spalten unter der Beschriftung über die ganze Breite, die Zeilen stehen bündig untereinander, die Anzahl der Spalten ergibt sich aus der Breite (Handy weniger, Tablet mehr). Breitere Spalten bei langen Beschriftungen über `--wwx-form-min` (Standard 72 px). Gut für ähnlich lange Beschriftungen, zu lange enden mit „…“.

### 4.2 Knöpfe – `wwx-btn`

```html
<button type="button" class="wwx-btn">&#9664;</button>
<button type="button" class="wwx-btn accent">Jetzt</button>
<span class="wwx-btn accent tint">Tabelle</span>
```

* Maße der Visu-Knöpfe: Innenabstand 4/10 px, Radius 6 px, 11 px, normal, 22 px hoch.
* Groß für den Finger (ab v1.22): `<button class="wwx-btn big accent"><svg …></svg>Smart</button>`, 40 px hoch, 14 px Schrift, Symbol (20 px) neben dem Text. Farben und Zustände wie sonst, auch für `select` und die Knöpfe im Stepper. Nicht zusätzlich `<big>` verwenden.
* `accent`, Rolle (`is-…`) oder Palettenfarbe = gewählt/an, zusätzlich `tint` = nicht gewählt/aus. Ohne Farbe = neutrale Aktion.
* `disabled` (Attribut oder Klasse): 30 %, `busy`: läuft, `error`: Rahmen in Fehlerfarbe (`--wwx-error`) + Tooltip. Auf Touch-Geräten gibt es keinen Tooltip, dort zeigt wwx.js die Meldung einige Sekunden als Hinweis (`wwx-hint`) am Element; ein Tipp irgendwo schließt ihn. Für Fehler des eigenen Skripts: `wwx.hint('Text', element)`.
* Hover wie beim Aktualisieren-Knopf: alles Klickbare (Knöpfe, Filter- und Aktions-Badges) wird kräftiger hinterlegt (`tint` 22 % statt 16 %, neutral 14 % statt 8 %). Kein Hover bei gewählten (voll gefärbten), gesperrten und laufenden Elementen – auch wenn sie noch klickbar sind (Schalter an, Stepper-Wert).
* Die Hover-Regel gilt für Bedienelemente (Knöpfe, Badges). Klickbare Tabellenzeilen (aufklappen, öffnen) bekommen keinen Hover, sonst wird eine Liste beim Überfahren unruhig.
* **Reine Aktionen** (◀ ▶ blättern, − +) bleiben neutral und werden am Ende gesperrt.
* **Knöpfe mit Zustand** (z. B. „Jetzt“): Zustand erreicht = `accent`, sonst `accent tint`.
* **Hauptaktion** (z. B. Reinigung starten): runder Startknopf `wwx-run` wie bei Skripten in der Visu, höchstens einer je Kachel. Weitere Befehle (Pause, Stopp …) bleiben `wwx-btn`. Ist der Start noch nicht möglich (z. B. kein Raum gewählt), `disabled`.

### 4.3 Schalter (an/aus)

* Allein: `wwx-btn accent` (an) / `wwx-btn accent tint` (aus).
* In einer Zeile mit Filter-Badges: `<span class="wwx-badge accent wwx-toggle" data-refresh="…">Auto</span>`, aus mit `tint` – gleiche Höhe wie die Badges.
* **Mehrfachauswahl** (mehrere Schalter einer Gruppe, z. B. Räume): Gruppe mit `wwx-check`, eingeschaltete Schalter zeigen ein Häkchen. Kein Hinweistext „mehrere wählbar“ nötig.
* Gesperrt (`disabled`) heißt auch: kein Aufruf des Webhooks.

### 4.4 Reiter (Ansicht umschalten)

`wwx-btn accent` für den gewählten, `wwx-btn accent tint` für die anderen Reiter.

### 4.5 Auswahl und Filter

* **Filter mit Bedeutung** (Badges in `wwx-pick`): gewählt = Bedeutungsfarbe voll, sonst `tint`; „Alle“ violett. Optional mit Anzahl („Fehler 3“).
* **Filter ohne eigene Bedeutung** (z. B. Fenster, Türen, Räume): reine Bedienung nach Abschnitt 2, also gewählt `accent`, sonst `accent tint`; „Alle“ bleibt violett.
* **Werte-/Schnellauswahl** (z. B. Mischverhältnisse): `wwx-btn accent`, nicht gewählt `tint`.
* **Filtern im Browser** – alle Daten stehen in der Kachel: immer über den Browser-Filter von `wwx.js`, kein eigenes Filter-Skript:

```html
<div class="wwx-bar">
  <input class="wwx-search" type="search" data-filter="msg" placeholder="Suchen …">
  <div class="wwx-pick" data-filter="msg">
    <span class="wwx-badge is-all" data-v="">Alle 5</span>
    <span class="wwx-badge is-error tint" data-v="1" data-none="Keine Fehler">Fehler 2</span>
  </div>
</div>
<table class="wwx tiles" data-filter-list="msg"> … <tr data-f="1" data-q="Suchtext"> … </table>
<div class="wwx-note" data-filter-none="msg">Keine Meldungen</div>
<div class="wwx-foot"><span class="wwx-time"><span data-filter-count="msg" data-unit="Meldungen"></span> · Stand 14:05 Uhr</span></div>
```

  Zeilen dürfen mehrere Werte haben (`data-f="1 3"`). Die Auswahl bleibt je Gerät erhalten, Esc leert die Suche. Später geladene Zeilen: danach `wwxFilter('msg')` aufrufen.
* **Filtern auf dem Server** (der Server muss etwas tun, z. B. ein Log durchsuchen): Badges mit `data-refresh`/`data-args` über den Webhook.

### 4.6 Stepper – `wwx-step`

```html
<span class="wwx-step" data-refresh="timer" data-name="pre" data-values="-1,0,5,10"
      data-labels='["Aus","Start","5 min","10 min"]' data-value="5" data-off="-1">
  <span class="wwx-btn" data-step="-1">&minus;</span>
  <span class="wwx-btn accent wwx-step-value">5 min</span>
  <span class="wwx-btn" data-step="1">+</span>
</span>
```

− und + sind neutrale Knöpfe, der Wert ist `accent` (aus = `tint`). Gesendet wird erst 0,8 s nach dem letzten Klick – schnelle Klicks lösen nur einen Aufruf aus. Den Anfangszustand (gesperrte Enden) gibt die Kachel schon richtig aus.

### 4.7 Eingabe- und Suchfelder

* Suchfeld: `wwx-search` – 22 px hoch, Rahmen 1 px, Radius 6 px, Fokus in Akzentfarbe, wächst in der Leiste mit.
* Eigene Eingabefelder (z. B. Zahl mit −/+) mit denselben Maßen: 22 px hoch, `box-sizing: border-box`, Rahmen 1 px `--content-color` 30 %, Radius 6 px, Wert fett.

### 4.8 Zustands-Badges – `wwx-badge`

`wwx-badge` + Palettenfarbe, fett. `fixed` für gleich breite Werte in einer Spalte (Spalte dann `th.fit`), `small` für kleine Kennzeichen (LIVE).

### 4.9 Tabellen und Listen

* `<table class="wwx tiles">` mit `<thead>`: Zeilen als Kacheln. Badge-, Zeit- und Zahlenspalten `th.fit`, Zellen ohne Umbruch `wwx-nowrap`.
* Sortierte Spalte `th.sel` (bzw. `th.sel asc`), markierte Zeile `tr.sel`, Vergangenes `wwx-dim`.
* Ausrichtung an der Tabelle: `wwx-tc1…10` (zentriert), `wwx-tr1…10` (rechts).
* Zahlen an der Zelle: `wwx-num` (rechts, Ziffern gleich breit) – robuster als `wwx-trN`, weil unabhängig von der Spaltennummer.
  Die Ziffern kommen dort aus Roboto, weil Poppins keine gleich breiten Ziffern hat; so stehen die Kommas untereinander.
* Uhrzeiten und andere Zahlen, die nicht rechtsbündig stehen: `wwx-digits` (nur gleich breite Ziffern, Ausrichtung bleibt), z. B. an der Zeitspalte oder an der ganzen Tabelle.
* Breite Tabellen, die in schmalen Kacheln seitlich rollen: `wwx-fix1` an der Tabelle hält die erste Spalte (Zeit, Name) fest.
  Die Tabelle dazu in `<div class="wwx-scroll">` setzen, dann rollt nur sie, und Zeilen darüber und darunter (`wwx-sub`, `wwx-foot`) bleiben stehen.

### 4.10 Kennzahlen – `wwx-kpi`

```html
<div class="wwx-kpi">
  <div title="Tooltip">
    <span class="wwx-kpi-label"><svg viewBox="0 0 24 24">…</svg>Module</span>
    <b>42 <small>/ 45</small></b>
    <i>3 deaktiviert</i>
  </div>
</div>
```

* Für Übersichts-Kacheln (System, Integrität, Zähler). Beschriftung oben (Großbuchstaben, gedimmt) mit Linien-Symbol 24×24 – `stroke` wird in Akzentfarbe gezeichnet, keine Füllung.
* Wert `<b>`: `<small>` hängt direkt am Wert (Einheit, „/ 45“) und steht wie bei `wwx-label` auf der Grundlinie (ab v1.18), Badges halten Abstand, bleiben mittig und rutschen in schmalen Karten in die nächste Zeile. Unterzeile `<i>` optional.
* Ohne Badge bleibt die Einheit immer neben dem Wert (ab v1.20). Sind Werte zu lang für die Karte, die Mindestbreite erhöhen.
* Für ganze Abschnitte mit Bedienelementen ist `wwx-section` gedacht (4.27), nicht `wwx-kpi`.
* Mindestbreite je Karte: `style="--wwx-kpi-min: 100px"` (Standard 120 px), das Raster bricht selbst um.

### 4.11 Leer-Zustände

* **Status-Kacheln** (Batterien, Servicemeldungen …): `<div class="wwx-state"><span>Alles in Ordnung</span><span class="wwx-sub">Keine Meldungen</span></div>`.
* **Listen** (Log, Kalender …): `<div class="wwx-note">Keine Einträge</div>`; bei Filtern über `data-filter-none`.

### 4.12 Fußzeile – `wwx-foot`

```html
<div class="wwx-foot">
  <span class="wwx-time">5 Einträge · Stand 02.12.2026 14:05 Uhr</span>
  <button type="button" class="wwx-refresh" data-refresh="wetter" title="Aktualisieren"></button>
</div>
```

Links Anzahl und Stand, rechts ↻. Klebt unten. Bei Filtern zählt `data-filter-count` mit („2 von 5 …“).

### 4.13 Zeiten und Datum

* Feste Angaben: Uhrzeit „HH:MM Uhr“, Datum „TT.MM.“ bzw. „TT.MM.JJJJ“, Wochentag kurz („So“).
* Relative Angaben schreibt die Kachel einmal als Ersatztext, `wwx.js` hält sie jede Minute aktuell:

| Attribut | Ausgabe |
| -------- | ------- |
| `data-wwx-ago` | gerade eben · vor 5 Min. · vor 3 Std. · Heute 14:05 · Gestern 20:04 · Sa 28.11. 05:30 |
| `data-wwx-until` | in 5 Min. · in 3 Std. · heute 18:00 · morgen 06:00 · Sa 28.11. 05:30 |
| `data-wwx-since` | 12 Min. · 4 Std. 10 Min. · 3 Tage 4 Std. (Dauer, z. B. Laufzeit) |

Werte sind Unix-Zeitstempel in Sekunden, z. B. in PHP `'<span data-wwx-ago="' . $ts . '">' . date('H:i', $ts) . '</span>'`.

### 4.14 Beschriftungszeile – `wwx-label`

```html
<div class="wwx-label"><span>Bodenfeuchte <i>14 Tage</i></span><b>24<small> %</small></b></div>
```

* Beschriftung links (klein, gedimmt, Großbuchstaben) wie `wwx-kpi-label`, Wert rechts in `<b>` wie der Wert einer `wwx-kpi`-Karte, die Einheit in `<small>`. Ein Zusatz wie der Zeitraum steht in `<i>`.
* Gedacht als Kopf über `wwx-range` oder `wwx-spark`, passt aber über jeden Block mit einem Wert.

### 4.15 Balken mit Sollbereich – `wwx-range`

```html
<div class="wwx-range" style="--wwx-range-from: 12%; --wwx-range-to: 67%; --wwx-range-value: 24%"></div>
```

* Für einen Messwert mit Sollbereich (Bodenfeuchte, Dünger, Luftfeuchte, Ladestand). Wert und Grenzen rechnet der Server in Prozent seiner Skala um, immer mit `%`.
* Der Sollbereich ist ein Zustand und deshalb in OK-Farbe (`--wwx-ok`), die Marke hat die Schriftfarbe. `warn`: Wert außerhalb des Sollbereichs, Marke in Warnfarbe (`--wwx-warning`). Werte außerhalb der Skala bleiben am Rand stehen.
* `accent`: Bereich in Akzentfarbe, wenn er keinen OK-Zustand zeigt, sondern z. B. ein eingestelltes Zeitfenster oder einen gewählten Bereich.
* Eigene Farben je Element über `--wwx-range-band` und `--wwx-range-mark`, z. B. ein Gefahrenbereich (Frost, Überhitzung) in Rot: `style="… --wwx-range-band: rgb(from var(--wwx-red) r g b / 35%)"`. Die Regeln aus Abschnitt 2 gelten weiter.
* `--wwx-range-from` und `--wwx-range-to` gehören zusammen; ohne beide zeigt der Balken nur die Marke. Ohne Messwert `novalue` setzen, sonst steht die Marke bei 0.
* Beschriftung und Wert stehen darüber in einer `wwx-label`-Zeile.

### 4.16 Verlaufskurve – `wwx-spark`

```html
<svg class="wwx-spark" viewBox="0 0 300 40" preserveAspectRatio="none">
  <rect class="band" x="0" y="8" width="300" height="14"/>
  <line class="grid" x1="100" y1="0" x2="100" y2="40"/>
  <polyline class="line" fill="none" points="0,20 150,10 300,12"/>
</svg>
```

* Kleiner Verlauf (z. B. die letzten 14 Tage) ohne Achsen. Der Server skaliert die Punkte auf die viewBox 300 × 40, y zwischen 2 und 38, damit die Linie nicht am Rand abgeschnitten wird. Das SVG streckt sich auf die Breite der Kachel.
* `band` (Sollbereich in OK-Farbe), `grid` (dünne Linie, z. B. Wochenbeginn) und `line` (Verlauf in Schriftfarbe). Nur die Linie ist Pflicht.
* Säulen statt Linie (ab v1.18), z. B. Regen, Verbrauch oder PV-Ertrag je Stunde: `<rect class="bar" x="…" y="…" width="9" height="…"/>` je Wert, Lage und Größe rechnet der Server in der viewBox aus (Boden bei y = 40, kleine Lücke zwischen den Säulen; bei 24 Stunden z. B. je 12,5 breit mit 9 Säule). Farben wie die Linie, `accent` empfiehlt sich. Leere Werte einfach weglassen.
* Unter der Kurve folgt ein Abstand von 8 px wie bei `wwx-kpi` (ab v1.18), als letztes Element entfällt er.
* `accent` am SVG: Verlauf und Bereich in der Farbe der Diagramme der Visu (`--chart-color` aus dem Design, sonst Akzentfarbe). Einzeln über `--wwx-spark-line` und `--wwx-spark-band`, z. B. nur die Linie: `style="--wwx-spark-line: var(--accent-color)"`.
* Keine Farben im SVG, die kommen aus `wwx.css`. Einzige Ausnahme ist `fill="none"` an der Linie, damit sie ohne geladenes CSS nicht schwarz gefüllt wird.

### 4.17 Zeitachse – `wwx-timeline`
```html
<table class="wwx tiles">
  <thead><tr><th>Gerät</th>
    <th class="wwx-timeline-col"><div class="wwx-timeline-axis"><span style="--wwx-timeline-at: 0%">2018</span><span style="--wwx-timeline-at: 37.5%">2021</span><span style="--wwx-timeline-at: 75%">2024</span></div></th>
    <th class="fit wwx-num">Aktuell</th></tr></thead>
  <tbody><tr><td>Thermostat<span class="wwx-sub">Bad</span></td>
    <td><div class="wwx-timeline" style="--wwx-timeline-grid: 37.5%">
      <i class="green" style="--wwx-timeline-from: 30%; --wwx-timeline-to: 62%; --wwx-timeline-size: 80%" tabindex="0" data-tip="20.05.2020 bis 15.07.2022: 786 Tage"></i>
      <i class="gray now" style="--wwx-timeline-from: 62%; --wwx-timeline-to: 100%; --wwx-timeline-size: 70%" tabindex="0" data-tip="seit 15.07.2022: 1.235 Tage"></i>
    </div></td>
    <td class="wwx-num"><b>1.235 T.</b></td></tr></tbody>
</table>
```

* Zeiträume auf einer gemeinsamen Achse, je Zeile eine Spur: z. B. die Batterien eines Geräts über Jahre oder die Laufzeiten einer Wärmepumpe über einen Tag. Die Lage rechnet der Server in Prozent der Achse um, immer mit `%`: Balken `--wwx-timeline-from` und `--wwx-timeline-to`, Beschriftungen `--wwx-timeline-at`.
* Raster: `--wwx-timeline-grid` ist der Abstand der senkrechten Linien, die Achse beginnt auf einer Linie. Raster und Beschriftung sind unabhängig. In schmalen Kacheln ist die Spur nur rund 80 px breit, dort höchstens drei kurze Marken setzen (z. B. Raster alle 6 Stunden, Uhrzeiten alle 12).
* Balken in gedimmter Schriftfarbe. Eine Rolle (`is-…`) oder Palettenfarbe nur für einen Zustand oder eine Bedeutung (z. B. `is-ok` normal, orange deutlich kürzer als üblich), `accent` wie bei `wwx-spark`, eigene Farbe über `--wwx-timeline-color`. `now`: der Zeitraum läuft noch (schraffiert).
* Höhe optional über `--wwx-timeline-size` (z. B. nach Laufzeit), sonst volle Höhe. Jeder Balken ist mindestens 3 px hoch und breit, auch sehr kurze Ereignisse bleiben sichtbar.
* Hinweis: `data-tip` mit `tabindex="0"` zeigt den Text beim Überfahren und beim Antippen, ohne JavaScript. Er wandert mit der Lage des Balkens, damit er in der Kachel bleibt.
* In einer Tabelle gehört `th.wwx-timeline-col` an die Spalte der Zeitachse: Sie bekommt 60 % der Breite, sonst nehmen lange Namen den Platz.
* Legende: `<span class="wwx-timeline-key green">Laufzeit</span>`, z. B. in der Fußzeile. Farbe und Schraffur getrennt erklären: ein Eintrag je Farbe ohne `now`, dazu einmal `<span class="wwx-timeline-key now">läuft noch</span>`.

### 4.18 Fortschrittsbalken – `wwx-progress`

```html
<div class="wwx-progress" style="--wwx-progress-value: 98%"><span>Noch 0:01 h</span><b>98 %</b></div>
```

* Für einen Ablauf mit Ende (Programm einer Waschmaschine, Ladevorgang, Download). Für einen Messwert mit Sollbereich bleibt es bei `wwx-range`.
* Text im Balken: `<span>` links, `<b>` rechts, beide optional. Die Schrift wechselt an der Füllkante die Farbe, auf der Füllung lesbar zur Füllfarbe, daneben in Schriftfarbe.
* Füllung in Akzentfarbe (Fortschritt ist Bedienung, kein Zustand). Eine Rolle nur, wenn der Wert etwas bedeutet, z. B. `is-ok` für „fertig“ oder `is-warning` für einen fast leeren Akku. Eigene Farben über `--wwx-progress-fill` und `--wwx-progress-text`.
* `off`: Gerät ist aus, der Balken wird grau (`--disabled-color` der Visu), der letzte Wert bleibt stehen. `novalue`: kein Wert, Balken leer, Text gedimmt.
* Der Wert ist eine Prozentangabe mit `%`, Werte außerhalb 0 … 100 % bleiben am Rand.

### 4.19 Gerätebild – `wwx-device`

```html
<div class="wwx-device off">
  <img src="/user/waschmaschine.png" alt="">
  <div> … wwx-form, wwx-progress, wwx-kpi … </div>
</div>
```

* Bild links, Inhalt rechts mit einer dünnen Trennlinie. In schmalen Kacheln (unter 280 px) rutscht das Bild über den Inhalt.
* Der Server wählt das Bild nach dem Status (`src`). `off` zeigt es grau und gedimmt, ein Bild je Gerät reicht dann meist.
* In einer HTML-Box muss das Bild über eine URL erreichbar sein (z. B. unter `/user/`) oder als Data-URI eingebettet werden.
* Breite über `--wwx-device-size` (Standard 72 px). Für schmale, hohe Geräte (Enthärtungsanlage, Kühlschrank) begrenzt `--wwx-device-max` die Höhe (ab v1.18, Standard ohne Grenze), z. B. `style="--wwx-device-max: 160px"`; das Bild bleibt unverzerrt und wird schmaler.

### 4.20 Objekt öffnen – `data-open`

```html
<script>wwx.objects = {program: 12345};</script>
<span class="wwx-btn" data-open="program">Schnell/Mix</span>
```

* Öffnet das Objekt als maximierte Kachel, bei einer Variable mit Auswahl also die Liste wie „Programm wählen“. Der Knopf zeigt den aktuellen Wert.
* Aufgebaut wie die Klicks: Im HTML stehen Schlüssel, die Zuordnung zur ID liegt dort, wo die Standardumsetzung läuft – bei `data-refresh` im Webhook auf dem Server, bei `data-open` in `wwx.objects` im Browser (`openObject()` ist eine Funktion der Visu). Das Modul schreibt die Zuordnung in `GetVisualizationTile()`, z. B. aus Eigenschaften oder Idents.
* Eine Zahl ohne Eintrag gilt selbst als ID; Schlüssel sind trotzdem der Normalfall, dann bleibt das HTML gleich, wenn sich nur die Zuordnung ändert.
* Nur in Modul-Kacheln (HTML-SDK `openObject()`, ab Symcon 8.2), das Objekt muss von der Startkategorie der Visu aus erreichbar sein. Sonst und bei unbekanntem Schlüssel setzt `wwx.js` das Element auf `disabled` mit Hinweis.

### 4.21 Schieberegler – `wwx-slide`

```html
<div class="wwx-slide" data-refresh="oven" data-name="temp" data-unit=" °C">
  <span class="wwx-btn" data-step="-1">&minus;</span>
  <input type="range" min="50" max="275" step="5" value="180">
  <span class="wwx-btn" data-step="1">+</span>
  <b>180 °C</b>
</div>
```

* Für einen Wert aus einem Bereich mit fester Schrittweite (Solltemperatur, Helligkeit, Lautstärke). Für eine kurze Liste einzelner Werte oder Texte („Aus“, „5 min“) bleibt es beim Stepper `wwx-step`.
* Der Regler rastet auf `step` ein. Beim Ziehen zeigt `<b>` den Wert, gesendet wird erst beim Loslassen – kein Aufruf je Zwischenwert.
* Viele Stufen auf wenig Breite trifft man mit dem Finger schlecht: dann −/+ daneben für die Feinarbeit (grob ziehen, mit einem Tipp genau). Mit dem Stepper gemeinsam haben sie `data-delay`.
* `ticks` nur bei wenigen Stufen (bis 40, z. B. Lüfterstufen 0 … 5), sonst bleiben die Marken weg.
* Füllung in Akzentfarbe (Bedienung); eine Rolle oder Palettenfarbe nur, wenn der Wert etwas bedeutet.
* In `wwx-form` wächst der Regler in der Zeile mit (höchstens 360 px). Der Wert hat eine feste Breite (`--wwx-slide-value`, Standard 4,5em), damit der Regler beim Ziehen nicht springt.

### 4.22 Zahlen – `data-wwx-number`

```html
<b><span data-wwx-number="1950.5" data-wwx-digits="1">1.950,5</span><small> W</small></b>
```

* Der Server kennt die Sprache des Betrachters nicht. Statt `number_format` mit festem Komma schreibt er den Rohwert (Punkt als Dezimaltrenner) und einen Ersatztext; `wwx.js` formatiert die Zahl in der Sprache der Seite bzw. des Browsers, mit passendem Dezimal- und Tausendertrenner – wie den Wert des Schiebereglers.
* `data-wwx-digits` legt die Nachkommastellen fest (optional, sonst so viele wie im Rohwert).
* Die Einheit bleibt außerhalb, z. B. in `<small>`. Ist der Wert keine Zahl, bleibt der Ersatztext stehen.
* Neu formatiert wird beim Laden und nach jedem Austausch des Inhalts (`wwx.init()`), einzeln über `wwx.numbers()`.

### 4.23 Richtung – `wwx-dir`

```html
<b>0,3<small> m/s</small><i class="wwx-dir from" style="--wwx-dir: 248deg" title="WSW"></i></b>
<i class="wwx-dir ring accent" style="--wwx-dir: 135deg" title="Sonne 135°"></i>
```

* Kleiner Pfeil, gedreht über `--wwx-dir` (`0deg` = oben/Norden, im Uhrzeigersinn), z. B. für Windrichtung oder Sonnenstand. Nur CSS, der Server schreibt den Winkel.
* `from`: Der Winkel sagt, woher etwas kommt – so wird die Windrichtung angegeben (248° = Wind aus WSW). Der Pfeil zeigt dann in die Gegenrichtung, also wohin der Wind weht. Für den Sonnenstand (Azimut) ohne `from`.
* Ohne Klasse in Zeilenhöhe (1em), passt neben einen Wert in `wwx-kpi`, `wwx-label` oder eine Tabellenzelle. `ring` zeigt ihn in einem kleinen Kreis mit einer Marke oben für Norden (2em); Himmelsrichtungen als Text bleiben bei der Kachel (Sprache), z. B. in der Unterzeile oder im `title`.
* Pfeil in Schriftfarbe, `accent` wie bei `wwx-spark`, eigene Farbe über `--wwx-dir-color`, Größe über `--wwx-dir-size`.

### 4.24 Rückfrage – `data-confirm`

```html
<span class="wwx-btn red" data-refresh="water" data-args="stop=1" data-confirm="Wasser absperren?">Absperren</span>
```

* Für Klicks mit Folgen (Wasser absperren, Alarm scharf schalten, Neustart). Der erste Klick zeigt die Frage als Hinweis am Element und hebt es mit einem Rahmen hervor, erst ein zweiter Klick innerhalb von 4 s sendet. Ein Tipp woanders oder Ablauf der Zeit bricht ab. Ein Doppelklick bestätigt nicht: Klicks in weniger als 0,5 s Abstand stellen die Frage nur neu (ab v1.20).
* Geht an jedem Element mit `data-refresh` (Badge, Knopf, `wwx-run`, Aktualisieren-Knopf), nicht an Stepper und Schieberegler.
* Bewusst kein Browser-Dialog (`confirm()`): Den zeigen die Apps und der Rahmen der Kachel nicht zuverlässig an.
* Sparsam einsetzen – was man leicht zurückschalten kann, braucht keine Rückfrage.

### 4.25 Mehr Inhalt unten (ab v1.20)

* Passt der Inhalt nicht in die Kachel, zeigt `wwx.js` am unteren Rand einen kleinen Pfeil wie die Listen von Symcon. Am Ende des Inhalts verschwindet er. Im HTML ist dafür nichts nötig.
* Er gilt für die ganze Kachel und für Tabellen in `wwx-scroll`.
* Ab v1.22 ist er anklickbar: Mit der Maus erscheint statt des Pfeils der Scrollbalken (4.29). Wo es keinen gibt (Touch, `wwx-scroll`, abgeschaltet), scrollt ein Klick eine Seite weiter. Knöpfe deshalb nicht genau in die Mitte des unteren Rands setzen.
* Kein Pfeil, wenn nur wenige Pixel fehlen oder die Kachel das Rollen selbst abschaltet (`overflow: hidden`).
* Abschalten: `<style>:root { --wwx-more: none; }</style>`

### 4.26 Auswahl aus einer Liste – `<select>` (ab v1.20)

```html
<select class="wwx-btn" data-refresh="oven" data-name="program">
  <option value="0">Heißluft</option>
  <option value="1" selected>Pizzastufe</option>
</select>
```

* Für längere Listen, z. B. die Programme eines Backofens. Bei zwei bis fünf Möglichkeiten besser `wwx-pick`, da sieht man alle auf einen Blick.
* Am PC mit Chrome oder Edge (ab Version 135) erscheint die Liste in den Farben der Visu. Sie bleibt innerhalb der Kachel und lässt sich scrollen, wenn der Platz nicht reicht. Sonst zeichnen der Browser bzw. das Handy ihre eigene Liste, die Farbe der Markierung ist dann vorgegeben (z. B. Blau). Der gewählte Eintrag ist markiert. Den aktuellen Wert gibt die Kachel mit `selected` aus.
* Gesendet wird `data-name=Wert` sofort nach der Auswahl, mit der Tastatur wie beim Stepper 0,8 s nach der letzten Änderung (`data-delay`). Geht es schief, steht wieder der alte Wert da, mit Rahmen in Fehlerfarbe.
* Gesperrt: `disabled` (Attribut oder Klasse). `data-confirm` wirkt hier nicht.
* In einer HTML-Box schließt neuer Inhalt eine offene Liste. Die Visu Kachel (VisuToolkit ab v1.4) wartet damit, bis die Liste zu ist.

### 4.27 Abschnitt – `wwx-section` (ab v1.20)

```html
<div class="wwx-section">
  <div class="wwx-section-head"><span>Leuchten</span><span class="wwx-btn" data-refresh="light" data-args="all=0">Alles aus</span></div>
  … wwx-form, wwx-slide, wwx-kpi, wwx-progress …
</div>
```

* Fasst Bedienung und Werte in einem Kasten über die volle Breite zusammen, z. B. je Gerät oder Thema. Abschnitte stehen immer untereinander.
* Die Kopfzeile ist optional: links die Beschriftung (`<span>` ohne Klasse), rechts ein Knopf, eine Plakette oder ein Wert.
* Für einzelne Zahlen bleibt es bei `wwx-kpi`, das auch in einem Abschnitt stehen kann.

### 4.28 Kachelhöhe füllen – `wwx-fill`, `wwx-center` (ab v1.21)

```html
<div class="wwx-kpi wwx-fill">…</div>

<div class="wwx-fill">
  <table class="wwx tiles">…</table>
  <div class="wwx-foot">…</div>
</div>

<div class="wwx-center"><svg …></svg><b>Keine Post</b><span class="wwx-sub">zuletzt gestern 10:12</span></div>
```

* Beide Klassen gehören an ein Element direkt im `<body>`. Eigenes `html, body { height: 100% }` entfällt.
* `wwx-fill` an `wwx-kpi`: Alle Zeilen sind gleich hoch, der Inhalt der Karten sitzt senkrecht in der Mitte. Sonst steht alles untereinander, `wwx-foot` am unteren Rand.
* `wwx-center` ist für kleine Kacheln mit Symbol, Wert und kurzem Text.
* Passt der Inhalt nicht, rollt die Kachel. Was in niedrigen Kacheln wegfallen darf, legt das Skript fest: `@media (max-height: 260px) { … }`.
* Eigene Anordnung: Eine einzelne Klasse im Skript reicht, um die Regeln zu überschreiben, z. B. `.fz { flex-direction: row; flex-wrap: wrap; }`.
* Für lange Tabellen, bei denen nur die Tabelle rollen soll, bleibt es bei `wwx-scroll` (4.9).

### 4.29 Scrollbalken der Kachel (ab v1.22)

* Passt der Inhalt nicht in die Kachel, zeichnet `wwx.js` ganz rechts im Rand einen Balken wie in den Listen von Symcon. Im HTML ist dafür nichts nötig.
* Es ist immer nur eines zu sehen: in Ruhe der Pfeil (4.25), nach einem Klick darauf oder beim Scrollen der Balken. 2 Sekunden nachdem die Maus die Kachel verlassen hat, kommt der Pfeil zurück.
* 6 Pixel breit, in der Textfarbe mit 10 % Deckkraft, beim Scrollen und unter der Maus 20 %. Er liegt über dem Rand und verschiebt den Inhalt nicht.
* Nur bei Bedienung mit der Maus. Auf Handy und Tablet zeigt allein der Pfeil (4.25), dass noch etwas kommt.
* Hat die Kachel innen keinen Rand (HTML-Box), liegt er über den letzten 8 Pixeln des Inhalts. Dort möglichst keine kleinen Knöpfe anordnen.
* Abschalten: `<style>:root { --wwx-scrollbar: none; }</style>`. Die Kachel hat dann gar keinen Scrollbalken, auch nicht den des Browsers, lässt sich aber weiter scrollen. Mit `overflow: hidden` entfällt er von selbst.
* Kein eigenes CSS für `::-webkit-scrollbar` an `html` oder `body`. Tabellen in `wwx-scroll` behalten ihren bisherigen Balken.

## 5. Technik

* Variable mit Darstellung **Webinhalt**, das HTML beginnt mit dem Skript-Tag für `wwx.js` (mit Versionsangabe gegen den Browser-Cache).
* Nur schreiben, wenn sich das HTML geändert hat – jede Änderung zeichnet die Kachel auf allen Geräten neu.
* Klicks, die etwas auf dem Server tun sollen, laufen über den Webhook `/hook/refresh` (`data-refresh`, `data-args`, Stepper). Der Webhook nimmt nur bekannte Schlüssel und erlaubte Werte an und führt nie eine ID aus der URL aus.
* Was ohne Server geht (Filtern, Suchen, Zeiten aktualisieren, Zahlen formatieren), erledigt der Browser.
* Prüfen: hell und dunkel, mit der eigenen Akzentfarbe, schmale Kachel (Handy) und breite Kachel.

### 5.1 Mit der Visu Kachel (VisuToolkit)

Das Modul [VisuToolkit](https://github.com/Wilkware/VisuToolkit) macht aus dem HTML eine Modul-Kachel. Dort gilt für die Technik:

* `wwx.js` und `wwx.css` kommen von der Instanz _Visu Core_, das Skript-Tag und das Kopieren nach `/user` entfallen. Inhalt per `WWXVT_SetContent($kachel, $html)` oder aus einer bestehenden HTML-Variable.
* Klicks (`data-refresh`, `data-args`, Stepper, Schieberegler) laufen über die Visualisierung, abgesichert über deren Passwort – **kein Webhook nötig**. Sie starten das Zielskript der Kachel mit `$_IPS['KEY']` und `$_IPS['ARGS']`.
* Erlaubte Schlüssel, Parameter und Werte stehen im Formular der Kachel statt im Webhook-Skript; die Schlüssel denkt man sich selbst aus, sie müssen nur zum HTML passen.
* `data-open` funktioniert, die Zuordnung Schlüssel → Objekt steht ebenfalls im Formular.
* Der Inhalt wird ohne Neuladen ausgetauscht. Für eigenes JavaScript gelten deshalb ein paar Regeln, siehe [Best Practice](https://github.com/Wilkware/VisuToolkit/blob/main/VisuTile/BEST-PRACTICE.md). Fertige Skripte für den Einstieg legt „Skript aus Vorlage anlegen“ in der Kachel an.
