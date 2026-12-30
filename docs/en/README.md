# 🪄 WwxTileVisu - (W)ilk(w)are E(x)tended Tile Visu

[![Symcon](https://img.shields.io/badge/Symcon-TileVisu--Skin-red.svg?style=flat-square)](https://www.symcon.de/service/dokumentation/entwicklerbereich/sdk-tools/sdk-skins/)
[![Product](https://img.shields.io/badge/Symcon%20Version-8.1-blue.svg?style=flat-square)](https://www.symcon.de/produkt/)
[![Version](https://img.shields.io/badge/Skin%20Version-1.22.20261230-orange.svg?style=flat-square)](https://github.com/Wilkware/WwxTileVisu)
[![License](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-green.svg?style=flat-square)](https://creativecommons.org/licenses/by-nc-sa/4.0/)

Stylesheet and components for custom HTML tiles in the tile visualization (TileVisu): tables, badges, header and footer bars, selection and refresh buttons. Everything uses the colors of the visualization theme. HTML written for the WwxSkin in the WebFront is still supported.

## 📃 Table of contents

1. [Features](#user-content-1-features)
2. [Requirements](#user-content-2-requirements)
3. [Installation](#user-content-3-installation)
4. [Changelog](#user-content-4-changelog)

### 1. Features

WwxTileVisu provides a consistent look for custom HTML tiles in the TileVisu.  
Since the TileVisu does not support skins yet, `wwx.js` injects the stylesheet `wwx.css` into the tile's HTML.  
It provides table styles, badges, header and footer bars, selection and refresh buttons as well as helper classes.  
All colors come from the TileVisu theme, so the tiles follow light/dark mode and the accent color.

**WebFront compatibility:** The script checks whether the HTML is displayed in the WebFront and injects the stylesheet only in the TileVisu.  
The classic table classes of the WwxSkin therefore work in both visualizations.  
All classes since v1.4 (`tiles`, `fit`, helper classes, badges and all components since v1.7) are only available in the TileVisu, the WwxSkin does not know them.

How to build your own tiles consistently with them (colors, sizes, which component for what) is described in the [design guide](DESIGN.md). All components can be tried out in [`examples/demo.html`](../../examples/demo.html) (open the file locally in a browser, light/dark and accent color can be switched).

Table styles (`<table class="wwx ...">`):

* Header: `olive`, `blue`, `orange`, `light`, `dark`, `theme`, `lines` (on `<thead>`)
* `tiles` (on `<table>`): rows as rounded tiles like the TileVisu, small dimmed header.
  Sorted column with `<th class="sel">` (arrow down) or `<th class="sel asc">` (arrow up), selected row with `<tr class="sel">`.
* Column alignment: `wwx-tc1` … `wwx-tc10` (centered), `wwx-tr1` … `wwx-tr10` (right-aligned, digits of equal width); the short names `tc1` … / `tr1` … remain as aliases
* Numbers per cell (since v1.8): `<td class="wwx-num">` – right-aligned, no wrapping, digits of equal width (`tabular-nums`) so they line up. Independent of the column number, also on `<th>`.
* Digits of equal width (since v1.10): in `wwx-num`, `wwx-tr1…10` and the helper class `wwx-digits` (e.g. for times, without other alignment) the digits 0 to 9 come from Roboto, which the TileVisu ships as well (`/assets/google_fonts`), everything else stays Poppins.
  Poppins has no digits of equal width, `tabular-nums` alone does nothing there. Another base font can be set via `--wwx-font`.
* Column width: `<th class="fit">` makes a column as narrow as its content (fixed width for badges, times etc.)

Helper classes: `wwx-sub` (sub line), `wwx-dim`, `wwx-nowrap`, `wwx-alert` (highlight in the error color), `wwx-note` (hint for empty tables), `wwx-time` (timestamp/footer), `wwx-digits` (digits of equal width without other alignment, e.g. for times, since v1.10),
`wwx-badge` with `green`, `blue`, `yellow`, `orange`, `red`, `violet`, `gray`, `brown`, `accent` (neutral without color), since v1.12 also with the roles `is-all`, `is-error`, `is-event`, `is-warning`, `is-info`, `is-task`, `is-ok`, `is-neutral`, plus `fixed` (same width), `small` (small tag) and `tint` (colored text on a light tint, e.g. for unselected filters: `<span class="wwx-badge is-error tint">`).

Refresh button (since v1.5):

* `<button type="button" class="wwx-refresh" data-refresh="key"></button>`: small button with a circular arrow (CSS mask, no SVG in the HTML).
  A click calls `./hook/refresh?key=key` (JSON response `{ok, skipped, message}`); meanwhile the arrow spins (`busy`, at least one full turn), on error it stops at once and shows the error color (`error`, role `--wwx-error`, message as tooltip).
  The button does not reload the tile itself: the webhook starts the script that rewrites the HTML variable, and the tile shows the new content via the variable update.
  You provide the webhook yourself, see [Set up the webhook](#set-up-the-webhook).
* `wwx-foot` (footer, stays at the bottom while scrolling): `<div class="wwx-foot"><span class="wwx-time">Updated …</span><button class="wwx-refresh" …></button></div>` – small button right of the timestamp.
* `wwx-head` with `wwx-title` (header, stays at the top) for tiles with their own controls at the top; button in normal size.

Components since v1.7:

* `wwx-bar`: bar above a list – search field or choice group on the left, buttons on the right. With `sticky` it stays at the top while scrolling.
* `wwx-btn`: button in the size of the standard visu buttons (22 px high, 11 px font, normal weight), as `<button>` or `<span>`.
  Color `accent` or a palette color = selected/on, plus `tint` = not selected/off, without color = neutral action.
  States: `disabled` (attribute or class), `busy`, `error`. Hover like the refresh button on all clickable buttons and badges, except selected, disabled and busy ones.
* `wwx-run`: round start button like for scripts in the visu, with `data-refresh`/`data-args` like all action buttons: `<button class="wwx-run" data-refresh="clean" data-args="start=1" title="Clean"></button>`.
  Accent color with a play sign by default, `stop` or `pause` for other signs, your own sign via `--wwx-run-icon` (SVG as mask). Colors, roles, `tint` and states as for `wwx-btn`, while `busy` an arc spins around the button where the hover ring is (at least one turn like the refresh button), size via `--wwx-run-size` (default 26 px = height of a form row).
* `wwx-pick` (choice group, one selected, the others `tint`) and `wwx-toggle` (on = solid, off = `tint`).
* Action badges and buttons: every element with `data-refresh="key"`, optionally `data-args="filter=1"`, calls `./hook/refresh?key=key&filter=1`.
  Inside a `wwx-pick` group or as `wwx-toggle` the badge shows the choice at once, before the tile is redrawn.
* `wwx-step`: stepper `− value +`, moves through `data-values` (labels optionally from `data-labels`) and sends `data-name=value` only `data-delay` ms (default 800) after the last click.
  With `data-off`, a click on the value switches off or back on (`data-on`).
* Browser filter (no server): badges with `data-v` in `<div class="wwx-pick" data-filter="key">`, optional search field `<input class="wwx-search" data-filter="key">`,
  list with `data-filter-list="key"`, rows with `data-f="value1 value2"` (optional `data-q` as search text). Counter `data-filter-count` (with `data-unit`: "5 messages" / "2 of 5 messages"),
  empty hint `data-filter-none` (text from `data-none` of the selected badge). Hidden elements get `wwx-hide`, the choice is kept per device (`sessionStorage`), Escape clears the search.
  Rows loaded later: call `wwxFilter('key')` afterwards; every run dispatches the event `wwx-filter`.
* `wwx-kpi`: grid of small key figure cards – label `wwx-kpi-label` (24×24 line icon in the accent color + text), value `<b>` (with `<small>` for unit/total and badges), sub line `<i>`.
  Minimum card width via `style="--wwx-kpi-min: 100px"` (default 120 px).
* Relative times: `<span data-wwx-ago="1764700000">5 min ago</span>`, `data-wwx-until` ("in 20 min", "tomorrow 06:00") and `data-wwx-since` (duration, e.g. uptime "3 days 4 h").
  Values are unix timestamps in seconds; the tile writes a fallback text, `wwx.js` keeps it current every minute.
* `wwx-state`: status hint with a check in a circle in the ok color (`--wwx-ok`) (e.g. "All good" instead of an empty table), `wwx-search` (search field), `wwx-hide`.

Components since v1.8:

* `wwx-label`: line with a caption on the left (dimmed, addition in `<i>`) and the value `<b>` on the right (unit in `<small>` as in `wwx-kpi`), e.g. above a bar or a curve.
* `wwx-range`: bar with a marker for the current value and an optional target range (ok color `--wwx-ok`), positions in percent via `--wwx-range-from`, `--wwx-range-to`, `--wwx-range-value`.
  `warn` colors the marker in the warning color `--wwx-warning` (value outside the target range), `novalue` hides it, `accent` shows the range in the accent color. Values outside the scale stay at the edge.
  Own colors per element: `--wwx-range-band` (range), `--wwx-range-mark` (marker).
* `wwx-spark`: small history curve as SVG (`viewBox="0 0 300 40"`, y between 2 and 38) with `band` (target range), `grid` (grid line) and `line` (history in the content color); with `accent` history and range in the color of the visu charts (`--chart-color` of the design, since v1.12; otherwise the accent color).
  Own colors per element: `--wwx-spark-line`, `--wwx-spark-band`, e.g. `style="--wwx-spark-line: var(--accent-color)"`.

Components since v1.9:

* `wwx-timeline`: timeline with periods per row (bars `<i>` with `--wwx-timeline-from`, `--wwx-timeline-to`, optional `--wwx-timeline-size`), grid `--wwx-timeline-grid`, axis `wwx-timeline-axis` (`--wwx-timeline-at`), legend `wwx-timeline-key`.
  Palette colors and `accent` on a bar, `now` hatched (still running), hint via `data-tip` + `tabindex="0"`. In tables `th.wwx-timeline-col` (60 % of the width).

Components since v1.10:

* `wwx-fix1` (on `<table class="wwx tiles">`): the first column stays in place when the table scrolls sideways and is a little stronger; cells with `colspan` (e.g. note rows) are left out.
  Content scrolling under it fades out at its edge (a fade in the color of the row, no shadow).
* `wwx-scroll`: scroll pane for a table. Directly in `<body>` it fills the remaining tile height, only the table scrolls, lines above and below it (`wwx-sub`, `wwx-foot`) stay in place.

Components since v1.11:

* `wwx-form`: form rows, caption on the left like the rows of the visu, controls on the right; all rows have the same height and gap: `<div class="wwx-form"><div><span>Floor</span><div class="wwx-pick">…</div></div></div>`.
  Controls that do not fit next to the caption move below it and wrap, always right-aligned; `fill` on the row puts them below the caption into columns of equal width over the full width, all rows use the same columns (as many as fit, so it adapts to the device by itself; column at least `--wwx-form-min`, default 72 px).
* `wwx-check`: multiple choice, toggles (`wwx-toggle`) in this group show a check mark when on. Unlike `wwx-pick` (exactly one, no check mark) this shows that several can be selected.
* Elements with `data-refresh` and the class `disabled` no longer call the webhook.

New in v1.12:

* Role colors: `--wwx-all`, `--wwx-error`, `--wwx-event`, `--wwx-warning`, `--wwx-info`, `--wwx-ok`, `--wwx-neutral` with the classes `is-all` … `is-neutral` for badges, buttons and the timeline. By default they point to the palette colors (error = red …), change them e.g. with `<style>:root { --wwx-event: #1abc9c; }</style>`. The color classes (`red` …) stay unchanged.
* Readability: the text on solid badges and buttons follows the color (dark on light colors such as yellow and orange), with `tint` it is mixed from the color and the content color. "Increase contrast": `<style>:root { --wwx-contrast-l: .6; }</style>`. Also adjustable: `--wwx-tint-mix` (light, default 45 %) and `--wwx-tint-mix-dark` (dark, default 60 %).
* `wwx.js` sets `wwx-dark` on `<html>` when the theme is dark (`wwx.theme()` checks again).
* When an HTML box reloads, its content stays invisible until `wwx.css` is loaded (at most 1.5 s), so icons and buttons no longer jump around unstyled for a moment.
* `wwx-spark accent` uses `--chart-color` of the visu design, otherwise the accent color as before.
* Clicks go through `wwx.send(key, args)` (default as before `./hook/refresh`, result `{ok, skipped, message}`), replaceable for other ways. `wwx.init()` applies filters and relative times again after the content was replaced.
* Margin of `body` via `--wwx-body-margin`, default still 0 (the visu sets the margins of an HTML box outside). A module tile uses it for the margins of Symcon: `:root { --wwx-body-margin: var(--margin-top) var(--margin-side) var(--margin-bottom); }`.

New in v1.13:

* `wwx-run`: round start button like for scripts in the visu (requested by bumaas). While running, an arc spins around the button, at least one turn.
* `wwx.version` and `wwx.api`, plus `@version` in the header of `wwx.js` and `wwx.css`. Every release carries `wwx.js`, `wwx.css` and the manifest `wwx.json`.

New in v1.14:

* States follow the role colors: error (`error` on buttons and badges, `wwx-alert`) in `--wwx-error`, ok (`wwx-state`, target range of `wwx-range` and `wwx-spark`) in `--wwx-ok`, `wwx-range warn` in `--wwx-warning`.

New in v1.15 (wish of bumaas):

* `wwx-progress`: progress bar with the text inside, `<div class="wwx-progress" style="--wwx-progress-value: 98%"><span>0:01 h left</span><b>98 %</b></div>`.
  The text changes its color at the edge of the fill and stays readable on both sides. Fill in the accent color, a palette color or a role (`is-ok` …), `off` = device off (gray, `--disabled-color` of the visu), `novalue` = no reading.
  Own colors per element: `--wwx-progress-fill` (fill), `--wwx-progress-text` (text on the fill).
* `wwx-device`: device picture on the left, content on the right with a dividing line: `<div class="wwx-device"><img src="…" alt=""><div>…</div></div>`. The server chooses the picture by the state, `off` shows it gray and dimmed. Width via `--wwx-device-size` (default 72 px), on narrow tiles (below 280 px) the picture moves above the content.
* `data-open="key"`: a click opens the object as maximized tile, e.g. a variable with an enumeration as list ("choose program"). Built like the clicks: `data-open` → `wwx.open(key)`, the default looks the key up in `wwx.objects` (`<script>wwx.objects = {program: 12345};</script>`) and calls `openObject(id)` of the HTML-SDK.
  A number without an entry is taken as the ID itself (short form). `openObject()` only exists in module tiles (Symcon 8.2 or newer); without it (e.g. in an HTML box) or with an unknown key `wwx.js` marks the element `disabled` with a hint. If the mapping changes, replace `wwx.objects` and call `wwx.init()`. Replaceable like `wwx.send` via `wwx.open = function (key) { … }`.
* `wwx-slide`: slider that snaps to steps (native `<input type="range">` with `step`), e.g. the target temperature of an oven (wish of bumaas):
  `<div class="wwx-slide" data-refresh="oven" data-name="temp" data-unit=" °C"><span class="wwx-btn" data-step="-1">&minus;</span><input type="range" min="50" max="275" step="5" value="180"><span class="wwx-btn" data-step="1">+</span><b>180 °C</b></div>`.
  While dragging only the value `<b>` and the fill change, `data-name=value` is sent via `wwx.send` on release; −/+ and the keyboard send like the stepper `data-delay` ms (default 800) after the last change. −/+ (fine steps) and `<b>` are optional, an unchanged value is not sent.
  `ticks` shows a mark per step (up to 40 steps), color like `wwx-progress` (accent, palette color, role, own via `--wwx-slide-fill`), states `disabled`, `busy`, `error` on the box.

New in v1.16:

* The margins of a module tile (`--wwx-body-margin`) are now the padding of `<html>` (`box-sizing: border-box`) instead of the margin of `<body>`. As in an HTML box, `html, body { height: 100% }` is then the visible height within the margins, not 100% plus the margins. This also applies to `wwx-scroll`, which was too high by the margins in module tiles so far.
  Not covered: `position: absolute` without a positioned ancestor and `vh`/`vw` still refer to the whole tile without margins. Remedy in the content, e.g. `body { position: relative; min-height: 100%; }` or `%` instead of `vh`.

New in v1.17 (feedback from bumaas):

* `data-wwx-number`: numbers in the language of the page or browser (decimal and thousands separator), `<span data-wwx-number="1950.5" data-wwx-digits="1">1,950.5</span> W`. Raw value with a dot, `data-wwx-digits` optional (otherwise the digits of the raw value), after replacing the content `wwx.numbers()` or `wwx.init()`.
* Error hint on touch devices (`wwx-hint`): there is no tooltip there, so a rejected click shows the message for a few seconds next to the element; a tap anywhere closes it. With the mouse the error color and tooltip stay. Own messages: `wwx.hint('Text', element)`.
* Design guide: section 5.1 about the Visu Tile of the VisuToolkit (clicks without a webhook).

New in v1.18 (feedback from bumaas):

* `wwx-dir`: direction arrow turned by `--wwx-dir` (e.g. `248deg`), for wind direction or sun position. `from` turns it by 180° (wind direction = where it comes from), `ring` with a circle and a north mark, `accent`, own color via `--wwx-dir-color`, size via `--wwx-dir-size`.
* `wwx-spark` with columns: `<rect class="bar" …>` instead of or next to the line, e.g. rain or PV yield per hour; colors like the line.
* `data-confirm="Shut off the water?"`: confirmation before clicks with consequences on elements with `data-refresh`. The first click shows the question next to the element, a second one within 4 s sends.
* `--wwx-device-max`: highest height for the picture of `wwx-device` (narrow, tall devices).
* `wwx-spark` keeps 8 px space below (like `wwx-kpi`), in `wwx-kpi` the unit sits on the baseline like in `wwx-label`.

New in v1.19:

* **Change in behavior: everything with `is-info` or `--wwx-info` is now green instead of blue** (badges, buttons, start buttons, sliders, timeline, progress bars). The color class `blue` stays blue.
  Back to blue: `<style>:root { --wwx-info: var(--wwx-blue); }</style>`. If you used `is-info` for a task so far, use `is-task` now.
* Role task `is-task` / `--wwx-task` (blue): something has to be done. Info (green) is a message that needs no action, OK (`is-ok`, green as well) a checked state (check mark, target range, "done").
* Palette color brown `--wwx-brown` with the class `brown` for badges, buttons, start buttons, sliders, timeline and progress bars, without a fixed role.

New in v1.20:

* `<select class="wwx-btn" data-refresh="…" data-name="…">`: choice from a longer list right in the tile. The value is sent right after the choice, on an error the old value returns.
* `wwx-section`: box over the full width for a section, with an optional head `wwx-section-head` (caption on the left, button on the right).
* Arrow at the lower edge if the content does not fit into the tile or into `wwx-scroll`. Switch off: `<style>:root { --wwx-more: none; }</style>`.
* `data-confirm`: a double click no longer confirms, the two clicks must be at least 0.5 s apart.
* `wwx-kpi`: the unit stays next to the value in narrow cards as well, only cards with a badge wrap. Components inside a card (e.g. `wwx-slide`) keep their normal look.
* Design guide: which role a device state gets (section 2.1).

New in v1.21:

* `wwx-fill`: the content fills the height of the tile, without your own `height: 100%` in the script. `<div class="wwx-kpi wwx-fill">` shares the height equally between the cards, otherwise everything stands one below the other with `wwx-foot` at the lower edge.
* `wwx-center`: icon, value and text in the middle of a small tile.
* Both are placed directly in `<body>`. If the content does not fit, the tile scrolls as usual.

New in v1.22:

* Scrollbar like in the lists of Symcon: if the content does not fit, only the arrow at the lower edge is visible at first. A click on it or scrolling with the wheel or the keyboard replaces it with the bar. 2 seconds after the mouse has left the tile the arrow returns.
* The bar lies at the outer right edge in the margin of the tile, is pale and can be dragged with the mouse. It takes no space, the right margin always keeps its width.
* It only appears when a mouse is used. On phones and tablets the scrollbar of the browser is now hidden as well (it was black on Android). A tap on the arrow scrolls on by one page there, as it does in tables with `wwx-scroll`.
* Switch off: `<style>:root { --wwx-scrollbar: none; }</style>`. Tables in `wwx-scroll` keep their scrollbar.
* `wwx-btn big`: big button for touch displays (40 px high, 14 px font), with an icon beside the text: `<button class="wwx-btn big accent"><svg …></svg>Smart</button>`. Colors and states as for every button, also for `select`.
* Gray texts (`wwx-sub`, `wwx-dim`, `wwx-time`, `wwx-note`, `wwx-label`, table head, card captions, neutral badge) are stronger and the same everywhere: 65 % of the content color instead of 45 to 55 %.

General:

* Palette colors as CSS variables, overridable per tile: `--wwx-green`, `--wwx-blue`, `--wwx-yellow`, `--wwx-orange`, `--wwx-red`, `--wwx-violet`, `--wwx-gray`, `--wwx-brown`, e.g. `<style>:root { --wwx-red: #e53935; }</style>` (shade only; a different hue goes through the role colors).
  The accent color always comes from the TileVisu theme (`--accent-color`).
* Only the tile margins (padding of `<html>`, 0, adjustable via `--wwx-body-margin`) and the scrollbar of the tile (mouse only) apply globally, plus the height layout of `<html>` and `<body>` when a `wwx-scroll`, `wwx-fill` or `wwx-center` sits directly in `<body>`; all components use the prefix `wwx-`.
* `wwx.js` runs in its own scope and only adds `wwxFilter()` and `wwx` (`{filter, times, theme, init, send, text, version, api}`) as globals. The stylesheet is loaded from the same folder as `wwx.js`.
* `wwx.version` is the version of `wwx.js` and `wwx.css` (also `@version` in the header of both files), `wwx.api` the major version of the interface (`wwx`, the `wwx-…` classes, the answer `{ok, skipped, message}`). It only changes on incompatible changes.
* Every release carries `wwx.js`, `wwx.css` and the manifest `wwx.json` (version, API, checksums) under [Releases](https://github.com/Wilkware/WwxTileVisu/releases).
* Component texts ("Error", "Not reachable", "2 of 5", "5 min ago" …) exist in German and English, chosen by `<html lang>` or the browser language (default English). Override single texts: `<script>wwx.text.of = 'from';</script>`.

### 2. Requirements

* Symcon version 8.1 or higher
* A current browser or app supporting relative CSS colors (`rgb(from …)`) and `color-mix()`, otherwise backgrounds and tints are missing:

  | Browser | Minimum version |
  | ------- | --------------- |
  | Chrome / Edge / Android WebView | 122 |
  | Firefox | 128 |
  | Safari / iOS / iPadOS | 18 |

* Colors are taken from the TileVisu theme variables (`--content-color`, `--card-color`, `--accent-color`)

### 3. Installation

1. Check out the repository `https://github.com/Wilkware/WwxTileVisu`.
2. Copy the files `wwx.css` and `wwx.js` into the Symcon `user` folder. It is served under `./user/` and survives Symcon updates.
    Both files must be in the same folder, `wwx.js` loads the stylesheet from there.

    | System | Folder |
    | ------ | ------ |
    | Linux, Raspberry Pi, SymBox | `/var/lib/symcon/user/` |
    | Windows | `C:\ProgramData\Symcon\user\` |

    The Symcon folder itself can be queried with `IPS_GetKernelDir()`, `user` is located directly below it.
3. Insert the following line before your existing HTML code ...  
    `<script type="application/javascript" src="./user/wwx.js"></script>`  
    ... or, if you use my [Pitti's script library](https://community.symcon.de/t/pittis-skript-bibliothek/131876):  
    `$html = __TILE_VISU_SCRIPT; // write as first line of the HTML definition`
4. Optional against the browser cache: append a version to the script, e.g. `src="./user/wwx.js?v=1.22.20261230"`.  
    `wwx.js` then loads the stylesheet with the same version (`wwx.css?v=…`). After changing the stylesheet, just increase the version.

> [!NOTE]
> Previously the tile directory `/usr/share/symcon/tile/` (call `./tile/wwx.js`) was recommended. This still works, but it belongs to the Symcon installation
> and may be lost on an update. When moving to `user`, adjust the path in the `<script>` tag.

#### Set up the webhook

Only required if you use the refresh button `wwx-refresh`, action badges/buttons with `data-refresh` or the stepper `wwx-step`.

1. Create a new script and paste the following code. In the array `$hooks`, enter for each key (`data-refresh`) the ID of the script that rewrites the tile's HTML variable.
   If the tile uses `data-args` or a stepper, list the allowed values per parameter name under `args`.
2. In the instance _WebHook Control_ (core instances), add a hook `/hook/refresh` and select this script as target. The path is fixed in `wwx.js`.
3. Output the button with the matching key in the tile's HTML, e.g. `<button type="button" class="wwx-refresh" data-refresh="weather"></button>`
   or `<span class="wwx-badge is-error tint" data-refresh="messages" data-args="filter=1">Error</span>`.

```php
<?php

declare(strict_types=1);

// Webhook /hook/refresh for wwx-refresh buttons, action badges and steppers.
// Key (data-refresh) => target script and allowed arguments (name => allowed values)
$hooks = [
    'weather' => ['script' => 12345],
    'messages' => ['script' => 23456, 'args' => ['filter' => ['0', '1', '2']]],
    'heating' => ['script' => 34567, 'args' => ['temp' => ['18', '19', '20', '21', '22']]],
];
// Lock time per key in seconds (only for calls without arguments)
$cooldown = 30;

header('Content-Type: application/json');
$key = (string) ($_GET['key'] ?? '');
$hook = $hooks[$key] ?? null;
if ($hook === null || !IPS_ScriptExists($hook['script'])) {
    echo json_encode(['ok' => false, 'skipped' => false, 'message' => 'Unknown key']);
    return;
}
$args = [];
foreach ($hook['args'] ?? [] as $name => $allowed) {
    if (!isset($_GET[$name])) {
        continue;
    }
    $value = $_GET[$name];
    if (!is_string($value) || !in_array($value, $allowed, true)) {
        echo json_encode(['ok' => false, 'skipped' => false, 'message' => 'Invalid value']);
        return;
    }
    $args[$name] = $value;
}
if ($args === [] && (time() - IPS_GetScript($hook['script'])['ScriptExecuted']) < $cooldown) {
    echo json_encode(['ok' => true, 'skipped' => true, 'message' => 'Just updated']);
    return;
}
IPS_RunScriptWaitEx($hook['script'], ['ARGS' => json_encode($args)]);
echo json_encode(['ok' => true, 'skipped' => false, 'message' => 'Updated']);
```

The target script receives the checked values as JSON in `$_IPS['ARGS']`. When run by timer or without arguments, the list is empty:

```php
$args = json_decode($_IPS['ARGS'] ?? '[]', true) ?: [];
$filter = (int) ($args['filter'] ?? 0);
```

Response to `wwx.js`:

| Field     | Meaning |
| --------- | ------- |
| `ok`      | `false` shows the button in the error color (`--wwx-error`), `message` is shown as tooltip. |
| `skipped` | `true` if the script was not started because of the lock time. This is not an error, the data is fresh anyway (`ok` stays `true`). |
| `message` | Short text, e.g. for the tooltip on error. |

> [!IMPORTANT]
> A webhook is reachable without login, also via Symcon Connect. That is why the script only accepts the keys and values stored in the array and never runs a script ID taken from the URL.
> Parameters not listed are ignored, a value that is not allowed is rejected.
> The lock time prevents double clicks, several devices or repeated calls from starting the target script multiple times and polling external services every second.
> It is based on the last run of the target script, so a run by timer counts as well.
> Calls with arguments (selection, toggle, stepper) always run, otherwise a change shortly after the last run would be lost.

A detailed description of the technique and background can be found on my [blog](https://wilkware.de) on the page [WwxTileVisu](https://wilkware.de/skins/wwx-tile-visu/) (German).

### 4. Changelog

v1.22.20261230

* _NEW_: Scrollbar at the outer right edge of the tile like in the lists of Symcon, mouse only (switch off with `--wwx-scrollbar: none`)
* _NEW_: The arrow at the lower edge can be clicked: it shows the scrollbar or scrolls on by one page (touch, `wwx-scroll`)
* _NEW_: `wwx-btn big`, big button for touch displays
* _FIX_: Gray texts were hard to read, especially in the light theme (now 65 % of the content color everywhere)
* _FIX_: If the content did not fit into the tile, the right margin was 4 pixels wider (Chrome)
* _FIX_: A black scrollbar appeared while scrolling on a phone (Android)

v1.21.20261229

* _NEW_: `wwx-fill` fills the height of the tile (cards or list), `wwx-center` puts the content of a small tile in the middle

v1.20.20261228

* _NEW_: Choice from a list with `<select class="wwx-btn" data-refresh data-name>`
* _NEW_: Section `wwx-section` with an optional head `wwx-section-head`
* _NEW_: Arrow at the lower edge if the content does not fit into the tile or into `wwx-scroll` (switch off with `--wwx-more: none`)
* _FIX_: A double click confirmed the question of `data-confirm` at once
* _FIX_: After an error the message stayed as tooltip, even if the next try succeeded
* _FIX_: In narrow `wwx-kpi` cards the unit moved below the number
* _FIX_: `wwx-kpi` changed components inside a card, e.g. the value of `wwx-slide`; the rules now only apply to `<b>` and `<i>` directly in the card
* _CHG_: Design guide with device states (2.1) and the sections 4.25 to 4.27, demo with choice and section

v1.19.20261223

* _NEW_: Role task `is-task` / `--wwx-task` (blue) for "something has to be done"
* _NEW_: Palette color brown `--wwx-brown` with the class `brown` (badge, button, start button, slider, timeline, progress bar)
* _CHG_: **Info (`is-info`, `--wwx-info`) is green instead of blue** – existing tiles with `is-info` turn green, old color via `--wwx-info: var(--wwx-blue)`
* _CHG_: Design guide with the role task and when to use info or OK, demo with brown, task and the message list using roles

v1.18.20261221

* _NEW_: Direction arrow `wwx-dir` (`--wwx-dir`, `from`, `ring`, `accent`) for wind direction and sun position (wish of bumaas)
* _NEW_: Columns in `wwx-spark` (`rect.bar`), e.g. rain per hour (wish of bumaas)
* _NEW_: Confirmation `data-confirm` before clicks with consequences, a second click within 4 s sends (wish of bumaas)
* _NEW_: Highest height for the device picture via `--wwx-device-max` (wish of bumaas)
* _CHG_: Unit in `wwx-kpi` on the baseline like in `wwx-label`, badges stay centered and move to the next line in narrow cards instead of leaving the card
* _FIX_: Space below `wwx-spark` was missing, a following `wwx-kpi` touched the curve
* _CHG_: Design guide with section 4.23 Direction and 4.24 Confirmation, weather tile in the demo

v1.17.20261213

* _NEW_: `data-wwx-number` (optional `data-wwx-digits`) formats numbers according to the language, `wwx.numbers()` for reloaded content
* _NEW_: Error hint on touch devices (`wwx-hint`): a rejected click shows the message for a few seconds next to the element instead of only in the tooltip, also for `data-open` without a target; `wwx.hint(text, el)` for your own messages
* _CHG_: Design guide with section 4.22 Numbers and 5.1 Visu Tile (VisuToolkit), example in the demo

v1.16.20261211

* _CHG_: Margins of a module tile (`--wwx-body-margin`) as padding of `<html>` instead of margin of `<body>`; `height: 100%` on `<body>` is then the visible height as in the HTML box
* _FIX_: `wwx-scroll` was too high by the margins in module tiles

v1.15.20261210

* _NEW_: Progress bar `wwx-progress` with the text inside, colors, roles, `off` and `novalue` (wish of bumaas)
* _NEW_: Device picture `wwx-device`, gray with `off` (wish of bumaas)
* _NEW_: `data-open` opens an object of the visu via `openObject()` in module tiles, mapping key → ID via `wwx.objects`, replaceable via `wwx.open` (wish of bumaas)
* _NEW_: Slider `wwx-slide`, snaps to steps, sends on release, optional −/+ and tick marks (wish of bumaas)
* _CHG_: Demo with a device tile, sliders and progress bars

v1.14.20261210

* _CHG_: Error states (`error`) of the refresh button, badge, button and start button as well as `wwx-alert` in the error role color (`--wwx-error`)
* _CHG_: `wwx-state`, target range of `wwx-range` and `wwx-spark` in the ok role color (`--wwx-ok`), marker `warn` in the warning role color (`--wwx-warning`)
* _CHG_: Demo with a switch to test the role colors, filters with roles instead of colors
* _FIX_: Check mark of `wwx-state` follows the color palette (was fixed in the SVG)

v1.13.20261209

* _NEW_: Round start button `wwx-run` like for scripts in the visu (play, `stop`, `pause`, own sign via `--wwx-run-icon`); while running, an arc spins around the button, at least one turn (requested by bumaas)
* _NEW_: Version and interface available via `wwx.version` and `wwx.api`, `@version` in the header of `wwx.js` and `wwx.css`
* _NEW_: Every GitHub release carries `wwx.js`, `wwx.css` and the manifest `wwx.json` (version, API, checksums) for automatic updates
* _CHG_: Design guide: main action as round start button
* _CHG_: Demo with start button in the form tile

v1.12.20261207

* _NEW_: Role colors `--wwx-all`, `--wwx-error`, `--wwx-event`, `--wwx-warning`, `--wwx-info`, `--wwx-ok`, `--wwx-neutral` with the classes `is-…` for badges, buttons and the timeline; meanings can be changed without changing the palette
* _NEW_: Readability: the text on solid badges and buttons follows the color, with `tint` it is mixed from the color and the content color; "increase contrast" via `--wwx-contrast-l`; on accent the "content on accent" of the design if present (rules by bumaas)
* _NEW_: `wwx.send` for all clicks (default `./hook/refresh`), `wwx.init()` after the content was replaced, `wwx.theme()` and class `wwx-dark`
* _NEW_: Margin of `body` adjustable via `--wwx-body-margin` (default still 0)
* _CHG_: When an HTML box reloads, its content stays invisible until `wwx.css` is loaded – no more huge icons and no scrollbar
* _CHG_: `wwx-spark accent` uses the chart color of the design (`--chart-color`) if present
* _CHG_: Design guide: meanings through roles instead of colors
* _CHG_: Demo with role colors and a contrast slider

v1.11.20261205

* _NEW_: Form rows `wwx-form` (suggested by bumaas): caption on the left like in the visu, controls on the right, wrapping right-aligned; plus `fill` for columns of equal width
* _NEW_: Multiple choice `wwx-check`: toggles that are on show a check mark (suggested by bumaas)
* _CHG_: Refresh button turns at least one full turn, stops at once on error (thanks to bumaas)
* _CHG_: Design guide: filters without a meaning of their own in the accent color
* _FIX_: Elements with `data-refresh` and `disabled` still called the webhook

v1.10.20261204

* _NEW_: Digits of equal width in `wwx-num` and `wwx-tr1…10`: the digits 0 to 9 come from Roboto, which the TileVisu ships as well, everything else stays Poppins; base font via `--wwx-font` (thanks to bumaas)
* _NEW_: Helper class `wwx-digits` for digits of equal width without other alignment, e.g. for times
* _NEW_: Fixed first column `wwx-fix1` and scroll pane `wwx-scroll` for wide tables in narrow tiles (thanks to bumaas)
* _CHG_: Demo with the fonts of the visu (Poppins, digits from Roboto) via Google Fonts

v1.9.20261204

* _NEW_: Timeline `wwx-timeline` with periods per row, axis `wwx-timeline-axis`, legend `wwx-timeline-key`, running periods hatched (`now`), hint via `data-tip` without JavaScript (thanks to bumaas)
* _CHG_: Number cell `wwx-num` in the docs with version

v1.8.20261203

* _NEW_: Number cell `wwx-num` (right-aligned, no wrapping, digits of equal width), independent of the column number
* _CHG_: Alignment `wwx-tr1…10` with digits of equal width (`tabular-nums`)
* _CHG_: Installation in the `user` folder (survives updates), paths for Linux and Windows
* _NEW_: Label line `wwx-label`, range bar `wwx-range` (`warn`, `novalue`, `accent`) and sparkline `wwx-spark` (`accent`), colors adjustable via CSS variables (thanks to bumaas)
* _CHG_: Sticky table head stays above positioned content of the rows (`z-index: 1`)

v1.7.20261202

* _NEW_: Button `wwx-btn` in visu size with colors `accent` and palette, `tint` = not selected, states `disabled`, `busy`, `error`
* _NEW_: Bar `wwx-bar` (optionally `sticky`), choice group `wwx-pick`, switch `wwx-toggle`
* _NEW_: Action badges/buttons: every element with `data-refresh` and optional `data-args` calls the switch, immediate feedback in groups and toggles
* _NEW_: Stepper `wwx-step` (− value +, sends delayed after the last click, optional off/on via `data-off`/`data-on`)
* _NEW_: Browser filter with search field `wwx-search`, counter, empty hint, `wwx-hide` and `wwxFilter()`
* _NEW_: Key figure grid `wwx-kpi` (label with icon, value, sub line)
* _NEW_: Relative times `data-wwx-ago`, `data-wwx-until`, `data-wwx-since` (updated every minute)
* _NEW_: Status hint `wwx-state`, badge colors `gray` and `accent`
* _NEW_: Palette colors as CSS variables `--wwx-…`, alignment also as `wwx-tc1…10`/`wwx-tr1…10`
* _NEW_: Texts de/en via `wwx.text`
* _NEW_: Design guide (`docs/en/DESIGN.md`) and demo of all components (`examples/demo.html`)
* _CHG_: `wwx.js` runs in its own scope (only `wwxFilter` and `wwx` global), stylesheet is loaded from the script's folder
* _CHG_: Webhook example checks allowed values per key (`data-args`, stepper) and passes them to the target script as `ARGS`
* _CHG_: Short description and features aligned with the TileVisu, WebFront compatibility as a separate paragraph
* _FIX_: Tiles with their own global names (e.g. `const root`) no longer break

v1.6.20261130

* _NEW_: Badge color `violet` (e.g. 'All' in filters)
* _NEW_: Badge variant `tint` (colored text on a light tint, slightly lighter font weight), e.g. for unselected filters – selected solid, otherwise `tint`

v1.5.20261128

* _NEW_: Refresh button `wwx-refresh` (circular arrow as CSS mask, no SVG in the HTML), states `busy` (spinning arrow) and `error` (red, message as tooltip)
* _NEW_: Click handling in `wwx.js`: calls `./hook/refresh?key=…` (from `data-refresh`), evaluates the JSON response; a running request is not started twice
* _NEW_: Footer `wwx-foot` (sticky bottom, tile background): timestamp `wwx-time` left, small button right – default place for the button
* _NEW_: Header `wwx-head` with `wwx-title` (sticky top) for tiles with their own controls at the top
* _NEW_: Example script for the webhook `/hook/refresh` with lock time per key in the documentation

v1.4.20261104

* _NEW_: Table style `tiles` (rows as tiles, sort arrow via `sel`/`asc`, selected row)
* _NEW_: Version from `wwx.js?v=…` is passed on to `wwx.css` (against the browser cache)
* _NEW_: Helper classes `wwx-sub`, `wwx-dim`, `wwx-nowrap`, `wwx-alert`, `wwx-note`, `wwx-time`, `wwx-badge` and column class `fit`
* _CHG_: Default table: alternating row background instead of separator lines, slightly dimmed cells, rounded header
* _FIX_: Documentation of the table styles

v1.3.20250829

* _FIX_: Small adjustment to the table header of `lines`
* _FIX_: Documentation updated

v1.2.20250721

* _FIX_: CSS is now loaded via `/tile`
* _FIX_: Scrollbar thumb set to transparent by default
* _FIX_: Documentation adjusted

v1.1.20241221

* _NEW_: Table style `theme` (head), table header color matches the theme color
* _NEW_: Sticky table header
* _FIX_: Table style `lines` (head) now works correctly when scrolling
* _FIX_: Meta tag is now delivered/provided by Symcon

v1.0.20240702

* _NEW_: Initial version

## 👨‍💻 Developer

For more than 10 years now, I have been fascinated by the topic of home automation. In recent years, I have also been intensively involved in the Symcon community and contribute various scripts and modules there. You can find me there under the name @pitti ;-)

[![GitHub](https://img.shields.io/badge/GitHub-@wilkware-181717.svg?style=for-the-badge&logo=github)](https://wilkware.github.io/)

## 💰 Donations

The software is free for non-commercial use, I would appreciate a donation if you like the skin.

[![PayPal](https://img.shields.io/badge/PayPal-donate-00457C.svg?style=for-the-badge&logo=paypal)](https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=8816166)

## ©️ License

Attribution - NonCommercial - ShareAlike 4.0 International

[![License](https://img.shields.io/badge/License-CC_BY--NC--SA_4.0-EF9421.svg?style=for-the-badge&logo=creativecommons)](https://creativecommons.org/licenses/by-nc-sa/4.0/)
