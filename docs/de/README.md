# 🪄 WwxTileVisu - (W)ilk(w)are E(x)tended Tile Visu

[![Symcon](https://img.shields.io/badge/Symcon-TileVisu--Skin-red.svg?style=flat-square)](https://www.symcon.de/service/dokumentation/entwicklerbereich/sdk-tools/sdk-skins/)
[![Product](https://img.shields.io/badge/Symcon%20Version-8.1-blue.svg?style=flat-square)](https://www.symcon.de/produkt/)
[![Version](https://img.shields.io/badge/Skin%20Version-1.5.20261128-orange.svg?style=flat-square)](https://github.com/Wilkware/WwxTileVisu)
[![License](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-green.svg?style=flat-square)](https://creativecommons.org/licenses/by-nc-sa/4.0/)

Erweiterung, um das gleiche HTML im WebFront und in der Kachel-Visualisierung (TileVisu) zusammen mit dem WwxSkin zu nutzen.

## 📃 Inhaltsverzeichnis

1. [Funktionsumfang](#user-content-1-funktionsumfang)
2. [Voraussetzungen](#user-content-2-voraussetzungen)
3. [Installation](#user-content-3-installation)
4. [Versionshistorie](#user-content-4-versionshistorie)

### 1. Funktionsumfang

Da die TileVisu derzeit noch keine Skins unterstützt, ist ein Umweg über ein JavaScript erforderlich.  
Dieses JavaScript prüft, ob das HTML im WebFront angezeigt wird. Wenn nicht, wird ein Stylesheet in den Head injiziert.  
Dieses Stylesheet unterstützt die gleichen CSS-Klassen wie der WwxSkin, sodass das gleiche HTML übergangsweise in beiden Visualisierungen genutzt werden kann.  
Die neuen Klassen ab v1.4 (`tiles`, `fit`, Hilfsklassen und Badges) gibt es nur in der Kachel-Visu, der WwxSkin kennt sie nicht.

Tabellenstile (`<table class="wwx ...">`):

* Kopf: `olive`, `blue`, `orange`, `light`, `dark`, `theme`, `lines` (an `<thead>`)
* `tiles` (an `<table>`): Zeilen als abgerundete Kacheln wie in der Kachel-Visu, kleiner gedimmter Kopf.
  Sortierte Spalte mit `<th class="sel">` (Pfeil ab) bzw. `<th class="sel asc">` (Pfeil auf), markierte Zeile mit `<tr class="sel">`.
* Ausrichtung je Spalte: `tc1` … `tc10` (zentriert), `tr1` … `tr10` (rechtsbündig)
* Spaltenbreite: `<th class="fit">` macht eine Spalte so schmal wie ihr Inhalt (feste Breite für Badges, Zeiten usw.)

Hilfsklassen: `wwx-sub` (Unterzeile), `wwx-dim`, `wwx-nowrap`, `wwx-alert` (rote Hervorhebung), `wwx-note` (Hinweis bei leerer Tabelle), `wwx-time` (Stand/Fußzeile),
`wwx-badge` mit `green`, `blue`, `yellow`, `orange`, `red` (ohne Farbe neutral) sowie `fixed` (gleiche Breite) und `small` (kleines Kennzeichen).

Aktualisieren-Knopf (ab v1.5):

* `<button type="button" class="wwx-refresh" data-refresh="schluessel"></button>`: kleiner Knopf mit Kreispfeil (CSS-Maske, kein SVG im HTML).
  Ein Klick ruft `./hook/refresh?key=schluessel` auf (JSON-Antwort `{ok, skipped, message}`); währenddessen dreht sich der Pfeil (`busy`), bei Fehler wird er rot (`error`, Meldung als Tooltip).
  Der Knopf lädt die Kachel nicht selbst neu: Der Webhook startet das Skript, das die HTML-Variable neu schreibt, und die Kachel zeigt den neuen Inhalt über die Variablenänderung.
  Den Webhook stellt man selbst bereit, siehe [Webhook einrichten](#webhook-einrichten).
* `wwx-foot` (Fußzeile, bleibt beim Scrollen unten stehen): `<div class="wwx-foot"><span class="wwx-time">Stand …</span><button class="wwx-refresh" …></button></div>` – Knopf klein rechts neben dem Stand.
* `wwx-head` mit `wwx-title` (Kopfzeile, bleibt oben stehen) für Kacheln mit eigenen Bedienelementen oben; Knopf in normaler Größe.

### 2. Voraussetzungen

* Symcon ab Version 8.1
* Für `tiles`, Hilfsklassen und Badges: aktueller Browser bzw. App mit Unterstützung relativer CSS-Farben (`rgb(from …)`), z. B. iOS/Safari ab 16.4, Chrome/Android WebView ab 119
* Farben kommen aus den Theme-Variablen der Kachel-Visu (`--content-color`, `--card-color`)

### 3. Installation

1. Repository `https://github.com/Wilkware/WwxTileVisu` auschecken.
2. Dateien `wwx.css` und `wwx.js` in das Tile-Verzeichnis von Symcon legen (`/usr/share/symcon/tile/`).
3. Folgende Zeile vor dem bestehenden HTML-Code einfügen ...  
    `<script type="application/javascript" src="./tile/wwx.js"></script>`  
    ... oder, für Nutzer meiner [Pittis Skript-Bibliothek](https://community.symcon.de/t/pittis-skript-bibliothek/131876):  
    `$html = __TILE_VISU_SCRIPT; // als erste Zeile der HTML-Definition schreiben`
4. Optional gegen den Browser-Cache: Version an das Skript hängen, z. B. `src="./tile/wwx.js?v=1.5.20261128"`.  
    `wwx.js` lädt das Stylesheet dann mit derselben Version (`wwx.css?v=…`). Nach Änderungen am Stylesheet nur die Version hochzählen.

> [!NOTE]
> Das Verzeichnis `/usr/share/symcon/` gehört zur Symcon-Installation. Nach einem Symcon-Update sollte geprüft werden, ob die Dateien noch vorhanden sind.

#### Webhook einrichten

Nur nötig, wenn der Aktualisieren-Knopf `wwx-refresh` genutzt wird.

1. Ein neues Skript anlegen und folgenden Code einfügen. Im Array `$scripts` je Knopf den Schlüssel (`data-refresh`) und die ID des Skripts eintragen, das die HTML-Variable der Kachel neu schreibt.
2. In der Instanz _WebHook Control_ (Kern Instanzen) einen Hook `/hook/refresh` anlegen und als Ziel dieses Skript wählen. Der Pfad ist in `wwx.js` fest vorgegeben.
3. Im HTML der Kachel den Knopf mit dem passenden Schlüssel ausgeben, z. B. `<button type="button" class="wwx-refresh" data-refresh="wetter"></button>`.

```php
<?php

declare(strict_types=1);

// Webhook /hook/refresh for wwx-refresh buttons.
// Key (data-refresh) => script that rewrites the tile's HTML variable
$scripts = [
    'wetter' => 12345,
];
// Lock time per key in seconds
$cooldown = 30;

header('Content-Type: application/json');
$key = (string) ($_GET['key'] ?? '');
$id = $scripts[$key] ?? 0;
if (!IPS_ScriptExists($id)) {
    echo json_encode(['ok' => false, 'skipped' => false, 'message' => 'Unbekannter Schlüssel']);
    return;
}
if ((time() - IPS_GetScript($id)['ScriptExecuted']) < $cooldown) {
    echo json_encode(['ok' => true, 'skipped' => true, 'message' => 'Gerade erst aktualisiert']);
    return;
}
IPS_RunScriptWait($id);
echo json_encode(['ok' => true, 'skipped' => false, 'message' => 'Aktualisiert']);
```

Antwort an `wwx.js`:

| Feld      | Bedeutung |
| --------- | --------- |
| `ok`      | `false` färbt den Knopf rot, `message` erscheint als Tooltip. |
| `skipped` | `true`, wenn das Skript wegen der Sperrzeit nicht gestartet wurde. Das ist kein Fehler, die Daten sind ja gerade erst frisch (`ok` bleibt `true`). |
| `message` | Kurzer Text, z. B. für den Tooltip im Fehlerfall. |

> [!IMPORTANT]
> Ein Webhook ist ohne Anmeldung erreichbar, auch über Symcon Connect. Deshalb nimmt das Skript nur die im Array hinterlegten Schlüssel an und führt nie eine Skript-ID aus der URL aus.
> Die Sperrzeit verhindert, dass Doppelklicks, mehrere Geräte oder wiederholte Aufrufe das Zielskript mehrfach starten und externe Dienste im Sekundentakt abfragen.
> Sie richtet sich nach dem letzten Lauf des Zielskripts, ein Lauf per Timer zählt also mit.

Eine ausführliche Beschreibung der Technik und Zusammenhänge kann auf meinem [Blog](https://wilkware.de) auf der Seite [WwxTileVisu](https://wilkware.de/skins/wwx-tile-visu/) nachgelesen werden.

### 4. Versionshistorie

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
