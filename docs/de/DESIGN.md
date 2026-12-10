# 🎨 WwxTileVisu – Design-Leitfaden für eigene Kacheln

Dieser Leitfaden beschreibt, wie man mit `wwx.css`/`wwx.js` eigene HTML-Kacheln (Variable mit Darstellung _Webinhalt_) baut, die zusammenpassen und wie die Standard-Elemente der Kachel-Visu aussehen.
Alle Bausteine sind in [`examples/demo.html`](../../examples/demo.html) zu sehen. Installation und Webhook: siehe [README](README.md).

## 1. Grundsätze

1. **Symcon-Optik zuerst:** Kacheln sollen aussehen wie die Standard-Elemente der Visu (Knöpfe, Schalter, Listen). Im Zweifel an den Symcon-Knöpfen messen.
2. **Eine Quelle:** Gestaltung und wiederkehrendes Verhalten (Knöpfe, Filter, Suche, Stepper, Aktualisieren, relative Zeiten) kommen aus `wwx.css`/`wwx.js`.
   Eigenes CSS/JS in der Kachel nur für echte Sonderelemente – mit eigenem Präfix (z. B. `epg-`) und gekapselt in einer Funktion, damit keine globalen Namen entstehen.
3. **Theme-fest:** Nur Theme-Variablen (`--content-color`, `--card-color`, `--accent-color`) und Palettenfarben (`--wwx-…`), keine festen Grautöne. Jede Kachel hell **und** dunkel prüfen.
4. **Ruhig:** Fett nur für Beschriftungen, Werte und Zustands-Badges. Keine Rahmen (Ausnahme: Eingabefelder), keine Schatten, keine farbigen Spangen.
5. **Eine Knopfgröße:** Alle Bedienelemente einer Kachel sind gleich hoch (22 px), auch Eingabe- und Suchfelder.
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
| Info / Aufgabe | `is-info` / `--wwx-info` | Blau | Info, Hinweis, Aufgabe |
| Neutral | `is-neutral` / `--wwx-neutral` | Grau | Benutzer, unbestimmt |
| „Alle“ in Filtern | `is-all` / `--wwx-all` | Violett | immer „Alle“ |
| Vergangen / unwichtig | ohne Farbe + `wwx-dim` | – | vorbei, offen |

* **Rolle statt Farbe:** Für einen Zustand die Rollen-Klasse nehmen (`is-error`), nicht die Farbe (`red`). Stellt jemand die Bedeutung um, folgt die Kachel. Die Farbklassen (`red`, `green` …) bleiben für freie Gestaltung ohne feste Bedeutung, z. B. den Frostbereich bei `wwx-range` oder „kürzer als üblich“ bei `wwx-timeline`.
* **Bedienung mit Bedeutung** darf eine Rollenfarbe tragen (Filter „Fehler“ `is-error`, Gruppe „Fahrzeuge“ `is-ok`): gewählt voll, sonst dieselbe Rolle `tint`.
* `tint` = farbige Schrift auf leicht getöntem Grund.
* **Schriftfarbe:** Sie richtet sich nach dem Grund. Auf vollen Farben wird sie dunkel oder weiß, je nach Helligkeit der Farbe; auf Akzentgrund gilt „Inhalt auf Akzent“ aus dem Design der Visu (`--on-accent-color`, in der HTML-Box bei neueren Symcon-Versionen), sonst dieselbe Regel. Bei `tint` ist sie aus Farbe und Schriftfarbe gemischt, im dunklen Theme mit mehr Farbe. Eigene Farben brauchen deshalb keine eigene Schriftfarbe.
* **Kontrast erhöhen:** `<style>:root { --wwx-contrast-l: .6; }</style>` gibt auch Rot, Grün, Blau und Grau dunkle Schrift.
* Liegt die eigene Akzentfarbe nah an Rot oder Orange, unterscheiden sich Bedienung und Zustand über die Form: Bedienung = Knopf (`wwx-btn`, normal, 22 px hoch), Zustand = Badge (fett, klein).
* **Anpassen:** Eine Bedeutung umstellen über die Rolle, z. B. Ereignis in Türkis: `<style>:root { --wwx-event: #1abc9c; }</style>`. Die Palettenfarben (`--wwx-red` …) nur in der Nuance ändern, nicht im Farbton, sonst steht `red` im HTML und man sieht etwas anderes. Keine Rolle auf die Akzentfarbe legen. Die Akzentfarbe kommt immer aus dem Theme der Visu.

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
* `accent`, Rolle (`is-…`) oder Palettenfarbe = gewählt/an, zusätzlich `tint` = nicht gewählt/aus. Ohne Farbe = neutrale Aktion.
* `disabled` (Attribut oder Klasse): 30 %, `busy`: läuft, `error`: Rahmen in Fehlerfarbe (`--wwx-error`) + Tooltip.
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
* Wert `<b>`: `<small>` hängt direkt am Wert (Einheit, „/ 45“), Badges halten Abstand. Unterzeile `<i>` optional.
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

## 5. Technik

* Variable mit Darstellung **Webinhalt**, das HTML beginnt mit dem Skript-Tag für `wwx.js` (mit Versionsangabe gegen den Browser-Cache).
* Nur schreiben, wenn sich das HTML geändert hat – jede Änderung zeichnet die Kachel auf allen Geräten neu.
* Klicks, die etwas auf dem Server tun sollen, laufen über den Webhook `/hook/refresh` (`data-refresh`, `data-args`, Stepper). Der Webhook nimmt nur bekannte Schlüssel und erlaubte Werte an und führt nie eine ID aus der URL aus.
* Was ohne Server geht (Filtern, Suchen, Zeiten aktualisieren), erledigt der Browser.
* Prüfen: hell und dunkel, mit der eigenen Akzentfarbe, schmale Kachel (Handy) und breite Kachel.
