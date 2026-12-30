# 🎨 WwxTileVisu – Design guide for your own tiles

This guide describes how to build your own HTML tiles (variable with the presentation _web content_) with `wwx.css`/`wwx.js` so that they fit together and look like the standard elements of the tile visualization.
All components can be seen in [`examples/demo.html`](../../examples/demo.html). Installation and webhook: see [README](README.md). With the Visu Tile of the VisuToolkit clicks work without a webhook, see [5.1](#51-with-the-visu-tile-visutoolkit).

## 1. Principles

1. **Symcon look first:** tiles should look like the standard elements of the visu (buttons, switches, lists). When in doubt, measure against the Symcon buttons.
2. **One source:** styling and recurring behavior (buttons, filter, search, stepper, refresh, relative times) come from `wwx.css`/`wwx.js`.
   Own CSS/JS in a tile only for truly special elements – with your own prefix (e.g. `epg-`) and wrapped in a function so that no global names are created.
3. **Theme-proof:** only theme variables (`--content-color`, `--card-color`, `--accent-color`) and palette colors (`--wwx-…`), no fixed grays. Check every tile in light **and** dark.
4. **Calm:** bold only for labels, values and state badges. No borders (except input fields), no shadows, no colored stripes.
5. **One control size:** all controls of a tile have the same height (22 px), input and search fields too. Exception since v1.22: `big` (40 px) for the main actions of a tile on a touch display, do not mix sizes within a row.
6. **No own title:** Symcon shows the tile title. A bar at the top only if the tile needs controls there.

## 2. Colors – meaning or control

The most important rule: **role colors show a state or a meaning, the accent color shows control.** An OK state is green, not accent.

| Role | Class / variable (since v1.12) | Default color | Examples |
| ---- | ------------------------------ | ------------- | -------- |
| Control on / selected | `accent` | accent | switch on, selected tab, stepper value, "Now" |
| Control off / not selected | `accent tint` | accent | switch off, other tab, stepper "Off" |
| Error | `is-error` / `--wwx-error` | red | error, alarm, blocked |
| Warning | `is-warning` / `--wwx-warning` | yellow | warning, roadworks |
| Event / urgent hint | `is-event` / `--wwx-event` | orange | event, "Today" |
| Success / OK | `is-ok` / `--wwx-ok` | green | success, "All good" |
| Task (since v1.19) | `is-task` / `--wwx-task` | blue | something has to be done: change the filter, put out the bin |
| Info | `is-info` / `--wwx-info` | green (blue up to v1.18) | message that needs no action: hint, update available |
| Neutral | `is-neutral` / `--wwx-neutral` | gray | waiting, user, undetermined |
| "All" in filters | `is-all` / `--wwx-all` | violet | always "All" |
| Past / unimportant | no color + `wwx-dim` | – | over, open |

* **Role instead of color:** for a state use the role class (`is-error`), not the color (`red`). If someone changes the meaning, the tile follows. The color classes (`red`, `green` …) stay for free design without a fixed meaning, e.g. the frost zone of `wwx-range` or "shorter than usual" in `wwx-timeline`.
* **Info or OK:** both are green, but they mean different things. Info is a message (something to know), OK a checked state (check mark, target range, "done", "All good"). If someone has to act, it is a task (`is-task`). Choose the role by its meaning, then the tile still fits when someone changes a color.
* **Palette:** green, blue, yellow, orange, red, violet, gray and brown (`brown`, since v1.19, without a fixed role). Turquoise is deliberately not a palette color, it is the default accent color of Symcon.
* **Control with meaning** may use a role color (filter "Error" `is-error`, group "Vehicles" `is-ok`): selected solid, otherwise the same role `tint`.
* `tint` = colored text on a light tint.
* **Text color:** it follows the background. On solid colors it is dark or white depending on the lightness of the color; on accent the visu's "content on accent" from the design applies (`--on-accent-color`, in an HTML box with newer Symcon versions), otherwise the same rule. With `tint` it is mixed from the color and the content color, with more color in the dark theme. Own colors therefore need no own text color.
* **Increase contrast:** `<style>:root { --wwx-contrast-l: .6; }</style>` gives red, green, blue and gray dark text as well.
* If your accent color is close to red or orange, control and state differ by shape: control = button (`wwx-btn`, normal weight, 22 px high), state = badge (bold, small).
* **Customizing:** change a meaning through its role, e.g. events in turquoise: `<style>:root { --wwx-event: #1abc9c; }</style>`. Change palette colors (`--wwx-red` …) only in shade, not in hue, otherwise the HTML says `red` and shows something else. Never map a role to the accent color. The accent color always comes from the visu theme.

### 2.1 State of a device (since v1.20)

Which role a device gets in its state badge (`wwx-badge`):

| State of the device | Role | Example |
| ------------------- | ---- | ------- |
| running, charging | `is-info` | "Running" |
| done, everything is fine (also continuous operation) | `is-ok` | "Done" |
| done, still has to be unloaded | `is-task` | "Done" |
| paused | `is-warning` | "Paused" |
| waits for somebody to act | `is-task` | "Action needed" |
| fault | `is-error` | "Fault" |
| delayed start, waits for power, no connection | `is-neutral` | "Waiting" |
| ready, off, standby | no badge, only text | "Ready" |

* "Running" and "Done" are both green, the text makes the difference. If somebody has to do something, it is always `is-task`.
* No `accent tint` for a state: it means "control off" and looks like a switch.

## 3. Font and texts

* Bars, buttons and badges: **11 px**. Controls never inherit the larger base font of the tile.
* **Controls are not bold** (like the standard visu buttons). State badges bold, input values bold, search text normal.
* Sub line: `wwx-sub` (small, dimmed). Times and timestamp: `wwx-time`. Past items: `wwx-dim`. Highlight in the error color: `wwx-alert`.
* Texts from `wwx.js` come from `wwx.text` (de/en by `<html lang>` or browser language) and can be overridden (`wwx.text.of = 'from';`). The tile's own texts are written by the script.

## 4. Components

### 4.1 Bar at the top – `wwx-bar`

```html
<div class="wwx-bar">
  <div class="wwx-pick">…choice…</div>
  <div>…buttons/switches…</div>
</div>
```

Label, search field or choice group on the left, buttons on the right. Gap to the list 6 px (built in). `wwx-bar sticky` stays at the top while scrolling (for lists without a sticky table header).

Several rows with a caption and controls (settings, controlling a device): `wwx-form` instead of stacked bars.

```html
<div class="wwx-form">
  <div><span>Floor</span><div class="wwx-pick">…</div></div>
  <div class="fill"><span>Rooms</span><div class="wwx-check">…</div></div>
  <div><span>Command</span><div>…buttons…</div></div>
</div>
```

* Caption in normal size like the rows of the visu, controls on the right; all rows have the same height and gap.
* Controls that do not fit next to the caption move below it and wrap, always right-aligned (one line on a tablet, two on a phone).
* `fill`: for many entries (rooms) columns of equal width below the caption over the full width, the rows line up, the number of columns follows from the width (fewer on a phone, more on a tablet). Wider columns for long captions via `--wwx-form-min` (default 72 px). Good for captions of similar length, captions that are too long end with "…".

### 4.2 Buttons – `wwx-btn`

```html
<button type="button" class="wwx-btn">&#9664;</button>
<button type="button" class="wwx-btn accent">Now</button>
<span class="wwx-btn accent tint">Table</span>
```

* Size of the visu buttons: padding 4/10 px, radius 6 px, 11 px, normal weight, 22 px high.
* Big for the finger (since v1.22): `<button class="wwx-btn big accent"><svg …></svg>Smart</button>`, 40 px high, 14 px font, icon (20 px) beside the text. Colors and states as usual, also for `select` and the buttons of a stepper. Do not add `<big>` as well.
* `accent`, a role (`is-…`) or a palette color = selected/on, plus `tint` = not selected/off. Without color = neutral action.
* `disabled` (attribute or class): 30 %, `busy`: running, `error`: outline in the error color (`--wwx-error`) + tooltip. Touch devices have no tooltip, there wwx.js shows the message for a few seconds as a hint (`wwx-hint`) next to the element; a tap anywhere closes it. For errors of your own script: `wwx.hint('Text', element)`.
* Hover like the refresh button: everything clickable (buttons, filter and action badges) gets a stronger background (`tint` 22 % instead of 16 %, neutral 14 % instead of 8 %). No hover on selected (full color), disabled and busy elements – even if they are still clickable (switch on, stepper value).
* The hover rule applies to controls (buttons, badges). Clickable table rows (expand, open) get no hover, otherwise a list becomes restless when moving the mouse over it.
* **Pure actions** (◀ ▶ paging, − +) stay neutral and are disabled at the end.
* **Buttons with a state** (e.g. "Now"): state reached = `accent`, otherwise `accent tint`.
* **Main action** (e.g. start cleaning): round start button `wwx-run` like for scripts in the visu, at most one per tile. Further commands (pause, stop …) stay `wwx-btn`. If starting is not possible yet (e.g. no room selected), `disabled`.

### 4.3 Switches (on/off)

* Alone: `wwx-btn accent` (on) / `wwx-btn accent tint` (off).
* In a row with filter badges: `<span class="wwx-badge accent wwx-toggle" data-refresh="…">Auto</span>`, off with `tint` – same height as the badges.
* **Multiple choice** (several toggles of a group, e.g. rooms): group with `wwx-check`, toggles that are on show a check mark. No hint text "several selectable" needed.
* Disabled (`disabled`) also means: no call of the webhook.

### 4.4 Tabs (switch the view)

`wwx-btn accent` for the selected tab, `wwx-btn accent tint` for the others.

### 4.5 Choice and filter

* **Filter with meaning** (badges in `wwx-pick`): selected = meaning color solid, otherwise `tint`; "All" violet. Optionally with a count ("Error 3").
* **Filter without a meaning of its own** (e.g. windows, doors, rooms): plain operation as in section 2, so selected `accent`, otherwise `accent tint`; "All" stays violet.
* **Value / quick choice** (e.g. mixing ratios): `wwx-btn accent`, not selected `tint`.
* **Filter in the browser** – all data is in the tile: always use the browser filter of `wwx.js`, no own filter script:

```html
<div class="wwx-bar">
  <input class="wwx-search" type="search" data-filter="msg" placeholder="Search …">
  <div class="wwx-pick" data-filter="msg">
    <span class="wwx-badge is-all" data-v="">All 5</span>
    <span class="wwx-badge is-error tint" data-v="1" data-none="No errors">Error 2</span>
  </div>
</div>
<table class="wwx tiles" data-filter-list="msg"> … <tr data-f="1" data-q="search text"> … </table>
<div class="wwx-note" data-filter-none="msg">No messages</div>
<div class="wwx-foot"><span class="wwx-time"><span data-filter-count="msg" data-unit="messages"></span> · Updated 14:05</span></div>
```

  Rows may have several values (`data-f="1 3"`). The choice is kept per device, Escape clears the search. Rows loaded later: call `wwxFilter('msg')` afterwards.
* **Filter on the server** (the server has to do something, e.g. search a log): badges with `data-refresh`/`data-args` via the webhook.

### 4.6 Stepper – `wwx-step`

```html
<span class="wwx-step" data-refresh="timer" data-name="pre" data-values="-1,0,5,10"
      data-labels='["Off","Start","5 min","10 min"]' data-value="5" data-off="-1">
  <span class="wwx-btn" data-step="-1">&minus;</span>
  <span class="wwx-btn accent wwx-step-value">5 min</span>
  <span class="wwx-btn" data-step="1">+</span>
</span>
```

− and + are neutral buttons, the value is `accent` (off = `tint`). The value is sent 0.8 s after the last click only – quick clicks cause a single call. The tile already renders the initial state (disabled ends) correctly.

### 4.7 Input and search fields

* Search field: `wwx-search` – 22 px high, 1 px border, radius 6 px, focus in the accent color, grows inside the bar.
* Own input fields (e.g. a number with −/+) with the same size: 22 px high, `box-sizing: border-box`, 1 px border `--content-color` 30 %, radius 6 px, value bold.

### 4.8 State badges – `wwx-badge`

`wwx-badge` + palette color, bold. `fixed` for equally wide values in a column (column then `th.fit`), `small` for small tags (LIVE).

### 4.9 Tables and lists

* `<table class="wwx tiles">` with `<thead>`: rows as tiles. Badge, time and number columns `th.fit`, cells without wrapping `wwx-nowrap`.
* Sorted column `th.sel` (or `th.sel asc`), selected row `tr.sel`, past items `wwx-dim`.
* Alignment on the table: `wwx-tc1…10` (centered), `wwx-tr1…10` (right).
* Numbers on the cell: `wwx-num` (right, digits of equal width) – more robust than `wwx-trN`, as it does not depend on the column number.
  The digits there come from Roboto, because Poppins has no digits of equal width; this way the decimal separators line up.
* Times and other numbers that are not right-aligned: `wwx-digits` (only digits of equal width, alignment stays), e.g. on the time column or on the whole table.
* Wide tables that scroll sideways in narrow tiles: `wwx-fix1` on the table keeps the first column (time, name) in place.
  Put the table into `<div class="wwx-scroll">`, then only the table scrolls and lines above and below it (`wwx-sub`, `wwx-foot`) stay in place.

### 4.10 Key figures – `wwx-kpi`

```html
<div class="wwx-kpi">
  <div title="Tooltip">
    <span class="wwx-kpi-label"><svg viewBox="0 0 24 24">…</svg>Modules</span>
    <b>42 <small>/ 45</small></b>
    <i>3 disabled</i>
  </div>
</div>
```

* For overview tiles (system, integrity, counters). Label on top (upper case, dimmed) with a 24×24 line icon – the `stroke` is drawn in the accent color, no fill.
* Value `<b>`: `<small>` sticks to the value (unit, "/ 45") and sits on the baseline like in `wwx-label` (since v1.18), badges keep their gap, stay centered and move to the next line in narrow cards. Sub line `<i>` optional.
* Without a badge the unit always stays next to the value (since v1.20). If values are too long for the card, increase the minimum width.
* For whole sections with controls use `wwx-section` (4.27), not `wwx-kpi`.
* Minimum card width: `style="--wwx-kpi-min: 100px"` (default 120 px), the grid wraps by itself.

### 4.11 Empty states

* **Status tiles** (batteries, service messages …): `<div class="wwx-state"><span>All good</span><span class="wwx-sub">No messages</span></div>`.
* **Lists** (log, calendar …): `<div class="wwx-note">No entries</div>`; with filters via `data-filter-none`.

### 4.12 Footer – `wwx-foot`

```html
<div class="wwx-foot">
  <span class="wwx-time">5 entries · Updated 12/02/2026 14:05</span>
  <button type="button" class="wwx-refresh" data-refresh="weather" title="Refresh"></button>
</div>
```

Count and timestamp on the left, ↻ on the right. Sticks to the bottom. With filters, `data-filter-count` counts along ("2 of 5 …").

### 4.13 Times and dates

* Relative times are written once by the tile as a fallback text, `wwx.js` keeps them current every minute:

| Attribute | Output (English) |
| --------- | ---------------- |
| `data-wwx-ago` | just now · 5 min ago · 3 h ago · Today 14:05 · Yesterday 20:04 · Sat 28.11. 05:30 |
| `data-wwx-until` | in 5 min · in 3 h · today 18:00 · tomorrow 06:00 · Sat 28.11. 05:30 |
| `data-wwx-since` | 12 min · 4 h 10 min · 3 days 4 h (duration, e.g. uptime) |

Values are unix timestamps in seconds, e.g. in PHP `'<span data-wwx-ago="' . $ts . '">' . date('H:i', $ts) . '</span>'`.

### 4.14 Label line – `wwx-label`

```html
<div class="wwx-label"><span>Soil moisture <i>14 days</i></span><b>24<small> %</small></b></div>
```

* Caption on the left (small, dimmed, upper case) like `wwx-kpi-label`, value on the right in `<b>` like the value of a `wwx-kpi` card, the unit in `<small>`. An addition such as the period goes in `<i>`.
* Meant as the heading of a `wwx-range` or `wwx-spark`, but fits above any block with a value.

### 4.15 Range bar – `wwx-range`

```html
<div class="wwx-range" style="--wwx-range-from: 12%; --wwx-range-to: 67%; --wwx-range-value: 24%"></div>
```

* For a measured value with a target range (soil moisture, fertilizer, humidity, state of charge). The server converts value and limits into percent of its scale, always with `%`.
* The target range is a state and therefore in the ok color (`--wwx-ok`), the marker uses the content color. `warn`: value outside the target range, marker in the warning color (`--wwx-warning`). Values outside the scale stay at the edge.
* `accent`: range in the accent color when it does not show an ok state but e.g. a configured time window or a selected range.
* Own colors per element via `--wwx-range-band` and `--wwx-range-mark`, e.g. a danger zone (frost, overheating) in red: `style="… --wwx-range-band: rgb(from var(--wwx-red) r g b / 35%)"`. The rules from section 2 still apply.
* `--wwx-range-from` and `--wwx-range-to` belong together; without both the bar only shows the marker. Without a reading set `novalue`, otherwise the marker sits at 0.
* Caption and value go above it in a `wwx-label` line.

### 4.16 Sparkline – `wwx-spark`

```html
<svg class="wwx-spark" viewBox="0 0 300 40" preserveAspectRatio="none">
  <rect class="band" x="0" y="8" width="300" height="14"/>
  <line class="grid" x1="100" y1="0" x2="100" y2="40"/>
  <polyline class="line" fill="none" points="0,20 150,10 300,12"/>
</svg>
```

* Small history (e.g. the last 14 days) without axes. The server scales the points to the viewBox 300 × 40 with y between 2 and 38, so the line is not clipped at the edge. The SVG stretches to the width of the tile.
* `band` (target range in the ok color), `grid` (thin line, e.g. start of a week) and `line` (history in the content color). Only the line is required.
* Columns instead of the line (since v1.18), e.g. rain, consumption or PV yield per hour: one `<rect class="bar" x="…" y="…" width="9" height="…"/>` per value, the server computes position and size in the viewBox (bottom at y = 40, a small gap between the columns; for 24 hours e.g. 12.5 wide each with a 9 wide column). Colors like the line, `accent` is recommended. Simply leave out empty values.
* Below the curve follows a gap of 8 px like below `wwx-kpi` (since v1.18), none as the last element.
* `accent` on the SVG: history and range in the color of the visu charts (`--chart-color` of the design, otherwise the accent color). Individually via `--wwx-spark-line` and `--wwx-spark-band`, e.g. only the line: `style="--wwx-spark-line: var(--accent-color)"`.
* No colors in the SVG, they come from `wwx.css`. The one exception is `fill="none"` on the line, so it is not filled black when the CSS is not loaded.

### 4.17 Timeline – `wwx-timeline`
```html
<table class="wwx tiles">
  <thead><tr><th>Device</th>
    <th class="wwx-timeline-col"><div class="wwx-timeline-axis"><span style="--wwx-timeline-at: 0%">2018</span><span style="--wwx-timeline-at: 37.5%">2021</span><span style="--wwx-timeline-at: 75%">2024</span></div></th>
    <th class="fit wwx-num">Current</th></tr></thead>
  <tbody><tr><td>Thermostat<span class="wwx-sub">Bath</span></td>
    <td><div class="wwx-timeline" style="--wwx-timeline-grid: 37.5%">
      <i class="green" style="--wwx-timeline-from: 30%; --wwx-timeline-to: 62%; --wwx-timeline-size: 80%" tabindex="0" data-tip="2020-05-20 to 2022-07-15: 786 days"></i>
      <i class="gray now" style="--wwx-timeline-from: 62%; --wwx-timeline-to: 100%; --wwx-timeline-size: 70%" tabindex="0" data-tip="since 2022-07-15: 1,235 days"></i>
    </div></td>
    <td class="wwx-num"><b>1,235 d</b></td></tr></tbody>
</table>
```

* Periods on a shared axis, one track per row: e.g. the batteries of a device over years or the run times of a heat pump over a day. The server converts the position to percent of the axis, always with `%`: bars `--wwx-timeline-from` and `--wwx-timeline-to`, captions `--wwx-timeline-at`.
* Grid: `--wwx-timeline-grid` is the distance of the vertical lines, the axis starts on a line. Grid and captions are independent. In narrow tiles the track is only about 80 px wide, use at most three short captions there (e.g. grid every 6 hours, times every 12).
* Bars in the dimmed content color. A role (`is-…`) or palette color only for a state or meaning (e.g. `is-ok` normal, orange clearly shorter than usual), `accent` as in `wwx-spark`, own color via `--wwx-timeline-color`. `now`: the period is still running (hatched).
* Height optional via `--wwx-timeline-size` (e.g. by run time), otherwise full height. Every bar is at least 3 px high and wide, so very short events stay visible.
* Hint: `data-tip` with `tabindex="0"` shows the text on hover and on tap, without JavaScript. It moves with the position of the bar so it stays inside the tile.
* In a table, put `th.wwx-timeline-col` on the column of the timeline: it gets 60 % of the width, otherwise long names take the space.
* Legend: `<span class="wwx-timeline-key green">Run time</span>`, e.g. in the footer. Explain color and hatching separately: one entry per color without `now`, plus once `<span class="wwx-timeline-key now">still running</span>`.

### 4.18 Progress bar – `wwx-progress`

```html
<div class="wwx-progress" style="--wwx-progress-value: 98%"><span>0:01 h left</span><b>98 %</b></div>
```

* For a process with an end (program of a washing machine, charging, download). For a reading with a target range keep `wwx-range`.
* Text inside the bar: `<span>` on the left, `<b>` on the right, both optional. The text changes its color at the edge of the fill, readable on the fill color, beside it in the content color.
* Fill in the accent color (progress is operation, not a state). A role only when the value means something, e.g. `is-ok` for "done" or `is-warning` for an almost empty battery. Own colors via `--wwx-progress-fill` and `--wwx-progress-text`.
* `off`: the device is off, the bar turns gray (`--disabled-color` of the visu), the last value stays. `novalue`: no value, bar empty, text dimmed.
* The value is a percentage with `%`, values outside 0 … 100 % stay at the edge.

### 4.19 Device picture – `wwx-device`

```html
<div class="wwx-device off">
  <img src="/user/washer.png" alt="">
  <div> … wwx-form, wwx-progress, wwx-kpi … </div>
</div>
```

* Picture on the left, content on the right with a thin dividing line. On narrow tiles (below 280 px) the picture moves above the content.
* The server chooses the picture by the state (`src`). `off` shows it gray and dimmed, so one picture per device is usually enough.
* In an HTML box the picture must be reachable via a URL (e.g. below `/user/`) or embedded as data URI.
* Width via `--wwx-device-size` (default 72 px). For narrow, tall devices (water softener, fridge) `--wwx-device-max` limits the height (since v1.18, default no limit), e.g. `style="--wwx-device-max: 160px"`; the picture keeps its proportions and gets narrower.

### 4.20 Open an object – `data-open`

```html
<script>wwx.objects = {program: 12345};</script>
<span class="wwx-btn" data-open="program">Quick/Mix</span>
```

* Opens the object as maximized tile, for a variable with an enumeration the list like "choose program". The button shows the current value.
* Built like the clicks: the HTML holds keys, the mapping to the ID lives where the default runs – for `data-refresh` in the webhook on the server, for `data-open` in `wwx.objects` in the browser (`openObject()` is a function of the visu). The module writes the mapping in `GetVisualizationTile()`, e.g. from properties or idents.
* A number without an entry is taken as the ID itself; keys are still the normal case, then the HTML stays the same when only the mapping changes.
* Only in module tiles (HTML-SDK `openObject()`, Symcon 8.2 or newer), the object must be reachable from the start category of the visu. Otherwise and with an unknown key `wwx.js` marks the element `disabled` with a hint.

### 4.21 Slider – `wwx-slide`

```html
<div class="wwx-slide" data-refresh="oven" data-name="temp" data-unit=" °C">
  <span class="wwx-btn" data-step="-1">&minus;</span>
  <input type="range" min="50" max="275" step="5" value="180">
  <span class="wwx-btn" data-step="1">+</span>
  <b>180 °C</b>
</div>
```

* For a value from a range with a fixed step (target temperature, brightness, volume). For a short list of single values or texts ("off", "5 min") keep the stepper `wwx-step`.
* The slider snaps to `step`. While dragging `<b>` shows the value, it is only sent on release – no call per intermediate value.
* Many steps on little width are hard to hit with a finger: then add −/+ for the fine work (drag roughly, one tap to be exact). They share `data-delay` with the stepper.
* `ticks` only for a few steps (up to 40, e.g. fan levels 0 … 5), otherwise the marks are left out.
* Fill in the accent color (operation); a role or palette color only when the value means something.
* In `wwx-form` the slider grows within the row (at most 360 px). The value has a fixed width (`--wwx-slide-value`, default 4.5em), so the slider does not jump while dragging.

### 4.22 Numbers – `data-wwx-number`

```html
<b><span data-wwx-number="1950.5" data-wwx-digits="1">1,950.5</span><small> W</small></b>
```

* The server does not know the language of the viewer. Instead of `number_format` with a fixed comma it writes the raw value (dot as decimal separator) and a fallback text; `wwx.js` formats the number in the language of the page or browser, with the matching decimal and thousands separator – like the value of the slider.
* `data-wwx-digits` sets the fraction digits (optional, otherwise as many as in the raw value).
* The unit stays outside, e.g. in `<small>`. If the value is not a number, the fallback text stays.
* Formatted on load and after every exchange of the content (`wwx.init()`), on its own via `wwx.numbers()`.

### 4.23 Direction – `wwx-dir`

```html
<b>0.3<small> m/s</small><i class="wwx-dir from" style="--wwx-dir: 248deg" title="WSW"></i></b>
<i class="wwx-dir ring accent" style="--wwx-dir: 135deg" title="Sun 135°"></i>
```

* Small arrow turned by `--wwx-dir` (`0deg` = up/north, clockwise), e.g. for wind direction or sun position. CSS only, the server writes the angle.
* `from`: the angle says where something comes from – that is how wind direction is given (248° = wind from WSW). The arrow then points the other way, where the wind blows. For the sun position (azimuth) without `from`.
* Without a class it has the line height (1em) and fits next to a value in `wwx-kpi`, `wwx-label` or a table cell. `ring` shows it in a small circle with a mark at the top for north (2em); compass points as text stay with the tile (language), e.g. in the sub line or the `title`.
* Arrow in the content color, `accent` like `wwx-spark`, own color via `--wwx-dir-color`, size via `--wwx-dir-size`.

### 4.24 Confirmation – `data-confirm`

```html
<span class="wwx-btn red" data-refresh="water" data-args="stop=1" data-confirm="Shut off the water?">Shut off</span>
```

* For clicks with consequences (shut off the water, arm the alarm, restart). The first click shows the question as a hint next to the element and highlights it with an outline, only a second click within 4 s sends. A tap elsewhere or the time running out cancels. A double click does not confirm: clicks less than 0.5 s apart only ask again (since v1.20).
* Works on every element with `data-refresh` (badge, button, `wwx-run`, refresh button), not on the stepper and the slider.
* Deliberately no browser dialog (`confirm()`): the apps and the frame of a tile do not show it reliably.
* Use it sparingly – what can easily be switched back needs no question.

### 4.25 More content below (since v1.20)

* If the content does not fit into the tile, `wwx.js` shows a small arrow at the lower edge like the lists of Symcon. It disappears at the end of the content. The HTML needs nothing for it.
* It works for the whole tile and for tables in `wwx-scroll`.
* Since v1.22 it can be clicked: with a mouse the scrollbar (4.29) appears instead of the arrow. Where there is none (touch, `wwx-scroll`, switched off), a click scrolls on by one page. So do not place buttons exactly in the middle of the lower edge.
* No arrow if only a few pixels are missing or if the tile switches scrolling off itself (`overflow: hidden`).
* Switch off: `<style>:root { --wwx-more: none; }</style>`

### 4.26 Choice from a list – `<select>` (since v1.20)

```html
<select class="wwx-btn" data-refresh="oven" data-name="program">
  <option value="0">Hot air</option>
  <option value="1" selected>Pizza</option>
</select>
```

* For longer lists, e.g. the programs of an oven. For two to five options `wwx-pick` is better, it shows all of them at a glance.
* On a PC with Chrome or Edge (version 135 or later) the list appears in the colors of the visu. It stays inside the tile and scrolls if there is not enough space. Otherwise the browser or the phone draws its own list with a fixed highlight color (e.g. blue). The chosen entry is marked. The tile outputs the current value with `selected`.
* `data-name=value` is sent right after the choice, with the keyboard 0.8 s after the last change like the stepper (`data-delay`). If it fails, the old value returns, outlined in the error color.
* Disabled: `disabled` (attribute or class). `data-confirm` has no effect here.
* In an HTML box new content closes an open list. The Visu Tile (VisuToolkit since v1.4) waits until the list is closed.

### 4.27 Section – `wwx-section` (since v1.20)

```html
<div class="wwx-section">
  <div class="wwx-section-head"><span>Lights</span><span class="wwx-btn" data-refresh="light" data-args="all=0">All off</span></div>
  … wwx-form, wwx-slide, wwx-kpi, wwx-progress …
</div>
```

* Groups controls and values in a box over the full width, e.g. per device or topic. Sections always stand one below the other.
* The head is optional: the caption on the left (`<span>` without a class), a button, badge or value on the right.
* Single numbers stay in `wwx-kpi`, which can also be placed inside a section.

### 4.28 Filling the tile height – `wwx-fill`, `wwx-center` (since v1.21)

```html
<div class="wwx-kpi wwx-fill">…</div>

<div class="wwx-fill">
  <table class="wwx tiles">…</table>
  <div class="wwx-foot">…</div>
</div>

<div class="wwx-center"><svg …></svg><b>No mail</b><span class="wwx-sub">last yesterday 10:12</span></div>
```

* Both classes belong to an element directly in `<body>`. Your own `html, body { height: 100% }` is no longer needed.
* `wwx-fill` on `wwx-kpi`: all rows have the same height, the content of the cards is centered vertically. Otherwise everything stands one below the other, `wwx-foot` at the lower edge.
* `wwx-center` is meant for small tiles with an icon, a value and a short text.
* If the content does not fit, the tile scrolls. What may disappear in low tiles is up to the script: `@media (max-height: 260px) { … }`.
* Your own layout: a single class in the script is enough to override the rules, e.g. `.fz { flex-direction: row; flex-wrap: wrap; }`.
* For long tables where only the table should scroll, use `wwx-scroll` (4.9).

### 4.29 Scrollbar of the tile (since v1.22)

* If the content does not fit into the tile, `wwx.js` draws a bar at the outer right edge like in the lists of Symcon. The HTML needs nothing for it.
* Only one of the two is visible: the arrow (4.25) at rest, the bar after a click on it or while scrolling. 2 seconds after the mouse has left the tile the arrow returns.
* 6 pixels wide, in the text color with 10 % opacity, 20 % while scrolling and under the mouse. It lies over the margin and does not move the content.
* Only when a mouse is used. On phones and tablets only the arrow (4.25) shows that there is more.
* If the tile has no margin inside (HTML box), it lies over the last 8 pixels of the content. Avoid small buttons there.
* Switch off: `<style>:root { --wwx-scrollbar: none; }</style>`. The tile then has no scrollbar at all, not even that of the browser, but can still be scrolled. With `overflow: hidden` it is gone anyway.
* No CSS of your own for `::-webkit-scrollbar` on `html` or `body`. Tables in `wwx-scroll` keep their scrollbar.

## 5. Technique

* Variable with the presentation **web content**, the HTML starts with the script tag for `wwx.js` (with a version against the browser cache).
* Only write when the HTML has changed – every change redraws the tile on all devices.
* Clicks that should do something on the server go through the webhook `/hook/refresh` (`data-refresh`, `data-args`, stepper). The webhook only accepts known keys and allowed values and never runs an ID taken from the URL.
* Whatever works without a server (filtering, searching, updating times, formatting numbers) is done by the browser.
* Check: light and dark, with your own accent color, a narrow tile (phone) and a wide tile.

### 5.1 With the Visu Tile (VisuToolkit)

The module [VisuToolkit](https://github.com/Wilkware/VisuToolkit) turns the HTML into a module tile. There the technique is:

* `wwx.js` and `wwx.css` come from the instance _Visu Core_, the script tag and copying to `/user` are not needed. Content via `WWXVT_SetContent($tile, $html)` or from an existing HTML variable.
* Clicks (`data-refresh`, `data-args`, stepper, slider) go through the visualization, secured by its password – **no webhook needed**. They start the target script of the tile with `$_IPS['KEY']` and `$_IPS['ARGS']`.
* Allowed keys, parameters and values are set in the form of the tile instead of the webhook script; you make up the keys yourself, they only have to match the HTML.
* `data-open` works, the mapping key → object is set in the form as well.
* The content is exchanged without reloading. Own JavaScript therefore has to follow a few rules, see [Best Practice](https://github.com/Wilkware/VisuToolkit/blob/main/VisuTile/BEST-PRACTICE.md) (German). Ready-made scripts to start with are set up by "Create script from template" in the tile.
