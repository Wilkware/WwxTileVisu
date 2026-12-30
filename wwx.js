/**
 * wwx.js
 *
 * Injection script for loading the stylesheet for the Tile Visu, plus small
 * helpers for tiles: refresh/action badges, stepper, slider, choice, open an object, browser filter, relative times, numbers,
 * error hints on touch, confirmation of clicks and an arrow for more content below.
 * Runs in its own scope; public API: window.wwx (filter, times, numbers, hint, theme, init, send, open, objects, text, version, api) and wwxFilter().
 *
 * https://github.com/wilkware/WwxTileVisu
 *
 * @package       WwxTileView - (W)ilk(w)are E(x)tension for Tile Visu
 * @author        Heiko Wilknitz <heiko@wilkware.de>
 * @copyright     2026 Heiko Wilknitz
 * @link          https://wilkware.de
 * @license       https://creativecommons.org/licenses/by-nc-sa/4.0/ CC BY-NC-SA 4.0
 * @version       1.22.20261230
 *
**/

(function () {

// Version of wwx.js and wwx.css (must match '@version' in both headers) and the major version of the public
// API (window.wwx, the 'wwx-' classes, the answer {ok, skipped, message}); API only changes on breaking changes.
var VERSION = '1.22.20261230';
var API = 1;

// UI texts (German or English by page/browser language), override in a tile e.g.: wwx.text.of = 'aus';
var TEXTS = {
    de: {error: 'Fehler', offline: 'Nicht erreichbar', of: 'von', noopen: 'Nur in einer Modul-Kachel', nokey: 'Kein Objekt zugeordnet',
        now: 'gerade eben', ago: 'vor %s', inn: 'in %s', today: 'Heute', yesterday: 'Gestern', tomorrow: 'morgen',
        min: 'Min.', h: 'Std.', day: 'Tag', days2: 'Tage', days: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa']},
    en: {error: 'Error', offline: 'Not reachable', of: 'of', noopen: 'Only in a module tile', nokey: 'No object assigned',
        now: 'just now', ago: '%s ago', inn: 'in %s', today: 'Today', yesterday: 'Yesterday', tomorrow: 'tomorrow',
        min: 'min', h: 'h', day: 'day', days2: 'days', days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']}
};
var T = TEXTS[String(document.documentElement.lang || navigator.language || 'en').slice(0, 2).toLowerCase()] || TEXTS.en;

var root = document.documentElement;

// Debugging:
// Add `<p id="source"></p>` in yout HTML
// Uncomment next 2 lines here 
// console.log(root.getAttribute('xmlns'));
// document.getElementById('source').innerText = root.outerHTML;

if (!root.getAttribute('xmlns')) {
    // viewport meta tag (provided by IPS)
    //    var meta=document.createElement('meta');
    //    meta.name = "viewport";
    //    meta.content = "width=device-width, initial-scale=1";
    //    document.head.appendChild(meta);
    // stylesheet
    var link = document.createElement("link");
    link.type = "text/css";
    link.rel = "stylesheet";
    // pass the version of the script URL (wwx.js?v=...) on to the stylesheet (cache busting)
    var version = (document.currentScript && document.currentScript.src.split('?')[1]) || '';
    // stylesheet from the same folder as this script (e.g. ./tile/ or ./user/...)
    var base = (document.currentScript && document.currentScript.src) ? document.currentScript.src.split('?')[0].replace(/[^\/]*$/, '') : './tile/';
    link.href = base + 'wwx.css' + (version ? '?' + version : '');
    // hide the content until wwx.css is loaded (since v1.12), otherwise the tile is drawn
    // without styles for a moment (huge icons, jumping layout, a wide scrollbar);
    // never hidden for more than 1.5 s
    var hide = document.createElement('style');
    hide.textContent = 'html { overflow: hidden; } body { visibility: hidden; }';
    document.head.appendChild(hide);
    var show = function () {
        if (hide.parentNode) hide.parentNode.removeChild(hide);
        wwxMoreSoon();
    };
    link.onload = show;
    link.onerror = show;
    setTimeout(show, 1500);
    document.head.appendChild(link);
}

// Dark theme (since v1.12): class 'wwx-dark' on <html> when the card color of the visu is dark
// (relative luminance below 0.4); wwx.css uses it for the text of tinted badges and buttons.
function wwxTheme() {
    var probe = document.createElement('i');
    probe.style.display = 'none';
    probe.style.color = 'var(--card-color, rgb(255, 255, 255))';
    root.appendChild(probe);
    var rgb = (getComputedStyle(probe).color.match(/[\d.]+/g) || ['255', '255', '255']).map(Number);
    root.removeChild(probe);
    var lin = function (c) { c /= 255; return (c <= 0.04045) ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
    var lum = 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
    root.classList.toggle('wwx-dark', lum < 0.4);
}
wwxTheme();

// Sending a click (since v1.12): every call of the refresh switch goes through wwx.send(key, args),
// args is a query string ('filter=1&auto=0'), the result a promise of {ok, skipped, message}.
// Default: the WebHook ./hook/refresh as before. A module tile or another way of delivery
// replaces it, e.g. wwx.send = function (key, args) { ... return Promise.resolve({ok: true}); };
function wwxSendHook(key, args) {
    return fetch('./hook/refresh?key=' + encodeURIComponent(key || '') + (args ? '&' + args : ''), {cache: 'no-cache'})
        .then(function (r) { return r.json(); });
}
function wwxSend(key, args) {
    var send = (window.wwx && (typeof window.wwx.send === 'function')) ? window.wwx.send : wwxSendHook;
    try {
        return Promise.resolve(send(key, args));
    } catch (x) {
        return Promise.reject(x);
    }
}

// Error hint (since v1.17): on touch there is no tooltip, so a failed click would only show the error color.
// After a touch or pen input the message (the title of the element) appears for a few seconds as a hint
// next to the element; a tap anywhere closes it. With mouse and keyboard the tooltip stays the only hint.
// wwx.hint(text, el) shows it in every case, e.g. for errors of the tile's own script (el optional).
var WWX_HINT = 3500; // ms
var wwxPointer = '';
document.addEventListener('pointerdown', function (e) {
    wwxPointer = e.pointerType || '';
    var box = document.querySelector('.wwx-hint.show');
    if (box) box.classList.remove('show');
    // a tap elsewhere cancels a pending confirmation
    document.querySelectorAll('[data-confirm].confirm').forEach(function (el) {
        if (!el.contains(e.target)) wwxConfirmEnd(el);
    });
}, true);
function wwxTouch() {
    if (wwxPointer) return wwxPointer !== 'mouse';
    return !!(window.matchMedia && window.matchMedia('(hover: none)').matches);
}
// Element that scrolls the page, its client size is that of the tile: <html>, or <body> without a doctype (as in the
// tile visualization), where the client height of <html> is that of the content
function wwxPage() {
    return document.scrollingElement || root;
}
function wwxHint(text, el) {
    wwxHintShow(text, el, false, WWX_HINT);
}
// ask = question of data-confirm (neutral colors instead of the error color)
function wwxHintShow(text, el, ask, ms) {
    if (!text || !document.body) return;
    var box = document.querySelector('.wwx-hint');
    if (!box) {
        box = document.createElement('div');
        box.className = 'wwx-hint';
        box.setAttribute('role', 'alert');
        document.body.appendChild(box);
    }
    box.textContent = text;
    box.classList.toggle('ask', !!ask);
    box.style.left = '0px';
    box.style.top = '0px';
    box.classList.add('show');
    var w = wwxPage().clientWidth, h = wwxPage().clientHeight, gap = 6;
    var b = box.getBoundingClientRect();
    var r = (el && el.getBoundingClientRect) ? el.getBoundingClientRect() : {left: 0, right: w, top: h, bottom: h};
    var x = Math.max(gap, Math.min(w - b.width - gap, (r.left + r.right - b.width) / 2));
    var y = (r.top - b.height - gap >= gap) ? r.top - b.height - gap : Math.min(h - b.height - gap, r.bottom + gap);
    box.style.left = Math.round(x) + 'px';
    box.style.top = Math.round(Math.max(gap, y)) + 'px';
    clearTimeout(box.wwxTimer);
    box.wwxTimer = setTimeout(function () { box.classList.remove('show'); }, ms);
}
// marks an element as failed: error color, message as tooltip and on touch as hint
function wwxFail(el, text) {
    wwxFailEnd(el);
    el.wwxFailed = {title: el.getAttribute('title'), text: text};
    el.classList.add('error');
    el.title = text;
    if (wwxTouch()) wwxHint(text, el);
}
// ends the error state before the next try, the element gets its own tooltip back (since v1.20)
function wwxFailEnd(el) {
    var failed = el.wwxFailed;
    el.classList.remove('error');
    el.wwxFailed = null;
    if (!failed || (el.title !== failed.text)) return; // a new tooltip of the tile stays
    if (failed.title === null) el.removeAttribute('title'); else el.title = failed.title;
}

// Confirmation (since v1.18): a click with far-reaching consequences only goes out after a second click
//   <span class="wwx-btn red" data-refresh="water" data-args="stop=1" data-confirm="Wasser absperren?">Absperren</span>
// The first click shows the question as a hint next to the element and marks it 'confirm', a second click within
// WWX_CONFIRM ms sends. A click within WWX_CONFIRM_MIN ms (double click, key held down) does not confirm but asks
// again (since v1.20). A tap elsewhere or the time running out cancels. No window.confirm(): the apps and the
// frame of a tile do not show it reliably. Works on every element with data-refresh (badges, buttons, wwx-run).
var WWX_CONFIRM = 4000; // ms
var WWX_CONFIRM_MIN = 500; // ms
function wwxConfirmEnd(el) {
    clearTimeout(el.wwxConfirm);
    el.classList.remove('confirm');
    var box = document.querySelector('.wwx-hint.ask.show');
    if (box) box.classList.remove('show');
}
// true = go on (no question or second click), false = question shown, wait for the second click
function wwxConfirm(el) {
    var text = el.getAttribute('data-confirm');
    if (!text) return true;
    var now = Date.now();
    if (el.classList.contains('confirm') && (now - el.wwxAsked >= WWX_CONFIRM_MIN)) {
        wwxConfirmEnd(el);
        return true;
    }
    el.wwxAsked = now;
    el.classList.add('confirm');
    wwxHintShow(text, el, true, WWX_CONFIRM);
    clearTimeout(el.wwxConfirm);
    el.wwxConfirm = setTimeout(function () { wwxConfirmEnd(el); }, WWX_CONFIRM);
    return false;
}

// On the refresh icon and the start button (wwx-run, since v1.13) 'busy' lasts at least one turn
// and always ends on a full turn, so a switch that answers within a few milliseconds is still seen to work.
// Badges, buttons and the stepper value do not spin: 'busy' ends with the answer.
// On error 'busy' ends at once, the error state is the feedback.
var WWX_TURN = 1000; // ms, same as the wwx-spin animation in wwx.css
function wwxBusy(el) {
    var start = Date.now();
    el.classList.add('busy');
    return function () {
        var spins = (el.classList.contains('wwx-refresh') || el.classList.contains('wwx-run')) && !el.classList.contains('error');
        setTimeout(function () {
            el.classList.remove('busy');
        }, spins ? WWX_TURN - (Date.now() - start) % WWX_TURN : 0);
    };
}

// Refresh button (since v1.5): <button class="wwx-refresh" data-refresh="key"></button>
// Calls the refresh switch (wwx.send, default ./hook/refresh?key=...) and spins the icon while waiting
// (at least one turn, see wwxBusy).
// The redrawn content arrives via the variable update; errors mark the button in the error color.
//
// Action badges (since v1.7): every element with data-refresh, optional data-args
//   <span class="wwx-badge red tint" data-refresh="key" data-args="filter=1">Fehler</span>
// data-args (query string) is appended to the call; the switch only passes values
// that are allowed for the key (see webhook example in the documentation).
// Immediate feedback before the redraw: inside a '.wwx-pick' group the clicked
// badge becomes the selected one (others 'tint'), a '.wwx-toggle' badge flips 'tint'.
// Elements with the class 'disabled' (since v1.11) do not call the switch.
// data-confirm="Question?" (since v1.18) asks first, see wwxConfirm.
document.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('[data-refresh]') : null;
    if (!btn || btn.classList.contains('busy') || btn.classList.contains('disabled') || btn.classList.contains('wwx-step') || btn.classList.contains('wwx-slide') || btn.tagName === 'SELECT') return; // stepper, slider, choice: see below
    if (!wwxConfirm(btn)) return;
    var args = btn.getAttribute('data-args') || '';
    var group = btn.closest('.wwx-pick');
    if (group) {
        group.querySelectorAll('[data-refresh]').forEach(function (b) {
            b.classList.toggle('tint', b !== btn);
        });
    } else if (btn.classList.contains('wwx-toggle')) {
        btn.classList.toggle('tint');
    }
    wwxFailEnd(btn);
    var done = wwxBusy(btn);
    wwxSend(btn.getAttribute('data-refresh') || '', args)
        .then(function (d) {
            if (!d || !d.ok) wwxFail(btn, (d && d.message) || T.error);
        })
        .catch(function () {
            wwxFail(btn, T.offline);
        })
        .finally(done);
});

// Stepper (since v1.7): − value + with delayed sending, e.g. a reminder lead time
//   <span class="wwx-step" data-refresh="key" data-name="pre" data-values="-1,0,5,10"
//         data-labels='["Aus","Start","5 min","10 min"]' data-value="5" data-off="-1" data-on="15">
//     <span class="wwx-btn" data-step="-1">&minus;</span>
//     <span class="wwx-btn accent wwx-step-value">5 min</span>
//     <span class="wwx-btn" data-step="1">+</span>
//   </span>
// −/+ move through data-values and update the badge at once; the value is sent
// (./hook/refresh?key=...&<data-name>=<value>) only data-delay ms (default 800)
// after the last click, so quick clicks cause a single call and a single redraw.
// Optional data-off: clicking the value switches off (value 'tint') or back on
// (data-on, default the value after data-off) and is sent immediately.
// data-labels (JSON array, same order as data-values) is optional.
// Ends are marked 'disabled'; the server should render the same initial state.
function wwxStepRender(box, value) {
    var values = (box.getAttribute('data-values') || '').split(',');
    var labels = [];
    try { labels = JSON.parse(box.getAttribute('data-labels') || '[]'); } catch (x) { labels = []; }
    var i = values.indexOf(value);
    var val = box.querySelector('.wwx-step-value');
    box.setAttribute('data-value', value);
    if (val) {
        val.textContent = (labels[i] !== undefined) ? labels[i] : value;
        val.classList.toggle('tint', value === box.getAttribute('data-off'));
        wwxFailEnd(val);
    }
    box.querySelectorAll('[data-step]').forEach(function (b) {
        var s = parseInt(b.getAttribute('data-step'), 10) || 0;
        b.classList.toggle('disabled', (i + s < 0) || (i + s >= values.length));
    });
}

function wwxStepSend(box) {
    var val = box.querySelector('.wwx-step-value') || box;
    var name = box.getAttribute('data-name') || 'value';
    var done = wwxBusy(val);
    wwxSend(box.getAttribute('data-refresh') || '', encodeURIComponent(name) + '=' + encodeURIComponent(box.getAttribute('data-value') || ''))
        .then(function (d) {
            if (!d || !d.ok) wwxFail(val, (d && d.message) || T.error);
        })
        .catch(function () {
            wwxFail(val, T.offline);
        })
        .finally(done);
}

document.addEventListener('click', function (e) {
    var box = e.target.closest ? e.target.closest('.wwx-step') : null;
    if (!box) return;
    var badge = e.target.closest('.wwx-badge, .wwx-btn');
    if (!badge || badge.classList.contains('disabled')) return;
    var values = (box.getAttribute('data-values') || '').split(',');
    var value = box.getAttribute('data-value') || '';
    var off = box.getAttribute('data-off');
    var step = parseInt(badge.getAttribute('data-step') || '0', 10) || 0;
    var next;
    if (step) {
        next = values[values.indexOf(value) + step];
    } else if (badge.classList.contains('wwx-step-value') && (off !== null)) {
        next = (value === off) ? (box.getAttribute('data-on') || values[values.indexOf(off) + 1]) : off;
    }
    if ((next === undefined) || (next === value)) return;
    wwxStepRender(box, next);
    clearTimeout(box.wwxTimer);
    box.wwxTimer = setTimeout(function () { wwxStepSend(box); },
        step ? (parseInt(box.getAttribute('data-delay') || '800', 10) || 0) : 0);
});

// Slider (since v1.15): native range input that snaps to its steps, e.g. the target temperature of an oven
//   <div class="wwx-slide" data-refresh="oven" data-name="temp" data-unit=" °C">
//     <span class="wwx-btn" data-step="-1">&minus;</span>
//     <input type="range" min="50" max="275" step="5" value="180">
//     <span class="wwx-btn" data-step="1">+</span>
//     <b>180 °C</b>
//   </div>
// While dragging only the value <b> and the fill change; the value is sent (wwx.send(key, '<data-name>=<value>'))
// when the finger is lifted, −/+ and the keyboard send data-delay ms (default 800) after the last change,
// like the stepper. −/+ are optional (fine steps when the finger misses), so is <b>.
// Nothing is sent when the value did not change. Ends of −/+ are marked 'disabled'.
// 'ticks' on the box draws a mark per step (only up to 40 steps).
var LANG = String(document.documentElement.lang || navigator.language || 'en');
function wwxSlideRender(box) {
    var inp = box.querySelector('input[type="range"]');
    if (!inp) return;
    var min = parseFloat(inp.min), max = parseFloat(inp.max), step = parseFloat(inp.step), v = parseFloat(inp.value);
    if (isNaN(min)) min = 0;
    if (isNaN(max)) max = 100;
    if (!(step > 0)) step = 1;
    box.style.setProperty('--wwx-slide-at', ((max > min) ? (v - min) / (max - min) * 100 : 0) + '%');
    var n = (max - min) / step;
    if (box.classList.contains('ticks')) {
        if ((n >= 1) && (n <= 40) && (Math.abs(n - Math.round(n)) < 1e-6)) {
            box.style.setProperty('--wwx-slide-ticks', (100 / Math.round(n)) + '%');
            box.style.removeProperty('--wwx-slide-tickbg');
        } else {
            box.style.setProperty('--wwx-slide-tickbg', 'linear-gradient(transparent, transparent)');
        }
    }
    var digits = (String(inp.step).split('.')[1] || '').length;
    var out = box.querySelector(':scope > b');
    if (out) {
        out.textContent = v.toLocaleString(LANG, {minimumFractionDigits: digits, maximumFractionDigits: digits}) + (box.getAttribute('data-unit') || '');
    }
    box.querySelectorAll('[data-step]').forEach(function (b) {
        var s = parseFloat(b.getAttribute('data-step')) || 0;
        b.classList.toggle('disabled', (s < 0) ? (v <= min) : (v >= max));
    });
    if (box.wwxSent === undefined) box.wwxSent = inp.value;
}
function wwxSlideSend(box) {
    box.wwxPending = false;
    var inp = box.querySelector('input[type="range"]');
    if (!inp || (inp.value === box.wwxSent)) return;
    box.wwxSent = inp.value;
    var name = box.getAttribute('data-name') || 'value';
    box.classList.remove('error');
    if (box.hasAttribute('data-error')) {
        box.removeAttribute('title');
        box.removeAttribute('data-error');
    }
    var fail = function (text) {
        box.classList.add('error');
        if (!box.title) {
            box.title = text;
            box.setAttribute('data-error', '');
        }
        if (wwxTouch()) wwxHint(text, box);
        box.wwxSent = undefined; // the same value may be sent again
    };
    var done = wwxBusy(box);
    wwxSend(box.getAttribute('data-refresh') || '', encodeURIComponent(name) + '=' + encodeURIComponent(inp.value))
        .then(function (d) {
            if (!d || !d.ok) fail((d && d.message) || T.error);
        })
        .catch(function () {
            fail(T.offline);
        })
        .finally(done);
}
function wwxSlideQueue(box, delay) {
    clearTimeout(box.wwxTimer);
    box.wwxPending = true;
    box.wwxTimer = setTimeout(function () { wwxSlideSend(box); }, delay);
}
function wwxSlideDelay(box) {
    return parseInt(box.getAttribute('data-delay') || '800', 10) || 0;
}
// (re)draw all sliders; the value from the server counts as sent, unless a change is still waiting
function wwxSlideAll() {
    document.querySelectorAll('.wwx-slide').forEach(function (box) {
        if (!box.wwxPending) box.wwxSent = undefined;
        wwxSlideRender(box);
    });
}
document.addEventListener('pointerdown', function (e) {
    var box = (e.target.matches && e.target.matches('.wwx-slide > input[type="range"]')) ? e.target.parentNode : null;
    if (box) box.wwxDrag = true;
});
document.addEventListener('input', function (e) {
    if (e.target.matches && e.target.matches('.wwx-slide > input[type="range"]')) wwxSlideRender(e.target.parentNode);
});
document.addEventListener('change', function (e) {
    if (!e.target.matches || !e.target.matches('.wwx-slide > input[type="range"]')) return;
    var box = e.target.parentNode;
    wwxSlideRender(box);
    wwxSlideQueue(box, box.wwxDrag ? 0 : wwxSlideDelay(box)); // released finger: at once, keyboard: delayed
    box.wwxDrag = false;
});
document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.wwx-slide [data-step]') : null;
    if (!b || b.classList.contains('disabled')) return;
    var box = b.closest('.wwx-slide');
    var inp = box.querySelector('input[type="range"]');
    if (!inp || inp.disabled || box.classList.contains('disabled')) return;
    var s = parseInt(b.getAttribute('data-step'), 10) || 0;
    if (s > 0) inp.stepUp(s); else if (s < 0) inp.stepDown(-s);
    wwxSlideRender(box);
    wwxSlideQueue(box, wwxSlideDelay(box));
});
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wwxSlideAll);
} else {
    wwxSlideAll();
}

// Choice (since v1.20): native select for a longer list, e.g. the programs of an oven
//   <select class="wwx-btn" data-refresh="oven" data-name="program">
//     <option value="0">Heißluft</option><option value="1" selected>Pizzastufe</option>
//   </select>
// The chosen value is sent (wwx.send(key, '<data-name>=<value>')) at once, with the keyboard data-delay ms (default
// 800) after the last change, as every arrow key changes the value. If it fails, the last value returns.
function wwxSelectSend(sel) {
    sel.wwxPending = false;
    var value = sel.value;
    if (value === sel.wwxSent) return;
    var fail = function (text) {
        if (sel.value === value) sel.value = sel.wwxSent;
        wwxFail(sel, text);
    };
    wwxFailEnd(sel);
    var done = wwxBusy(sel);
    wwxSend(sel.getAttribute('data-refresh') || '', encodeURIComponent(sel.getAttribute('data-name') || 'value') + '=' + encodeURIComponent(value))
        .then(function (d) {
            if (!d || !d.ok) fail((d && d.message) || T.error); else sel.wwxSent = value;
        })
        .catch(function () {
            fail(T.offline);
        })
        .finally(done);
}
// the value from the server counts as sent, unless a change is still waiting
function wwxSelectAll() {
    document.querySelectorAll('select[data-refresh]').forEach(function (sel) {
        if (!sel.wwxPending && !sel.classList.contains('busy')) sel.wwxSent = sel.value;
        // the class also locks the keyboard; without the class only undo what wwx.js set itself
        if (sel.classList.contains('disabled')) {
            if (!sel.disabled) sel.disabled = sel.wwxLocked = true;
        } else if (sel.wwxLocked) {
            sel.disabled = sel.wwxLocked = false;
        }
    });
}
['pointerdown', 'keydown'].forEach(function (type) {
    document.addEventListener(type, function (e) {
        if (e.target.matches && e.target.matches('select[data-refresh]')) e.target.wwxKey = (type === 'keydown');
    }, true);
});
document.addEventListener('change', function (e) {
    var sel = e.target;
    if (!sel.matches || !sel.matches('select[data-refresh]')) return;
    clearTimeout(sel.wwxTimer);
    sel.wwxPending = true;
    sel.wwxTimer = setTimeout(function () { wwxSelectSend(sel); }, sel.wwxKey ? (parseInt(sel.getAttribute('data-delay') || '800', 10) || 0) : 0);
});
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wwxSelectAll);
} else {
    wwxSelectAll();
}

// Open an object (since v1.15): opens a variable, instance or category of the visu as maximized tile,
// e.g. a variable with an enumeration shows its list like 'Programm wählen'. Built like the clicks:
//   data-refresh="key" -> wwx.send(key, args) -> the default (webhook) maps the key on the server
//   data-open="key"    -> wwx.open(key)       -> the default maps the key via wwx.objects in the browser
//   <script>wwx.objects = {program: 12345};</script>
//   <span class="wwx-btn" data-open="program">Schnell/Mix</span>
// A number without an entry in wwx.objects is taken as the object ID itself (short form).
// Default: openObject() of the HTML-SDK, only present in module tiles (Symcon 8.2 or newer), the object must be
// reachable from the start category of the visu. Without it (e.g. in an HTML box) or with an unknown key
// wwx.js marks the element 'disabled' with a hint instead of clicking into nothing.
// A module tile that changes the mapping at runtime replaces wwx.objects and calls wwx.init().
// Replaceable like wwx.send: wwx.open = function (key) { ... }; (then nothing is marked).
function wwxObjectID(key) {
    var map = (window.wwx && window.wwx.objects) || {};
    key = String(key || '');
    if (Object.prototype.hasOwnProperty.call(map, key)) return parseInt(map[key], 10) || 0;
    return /^[1-9][0-9]*$/.test(key) ? parseInt(key, 10) : 0;
}
function wwxOpenSDK(key) {
    var id = wwxObjectID(key);
    if ((id > 0) && (typeof window.openObject === 'function')) window.openObject(id);
}
// reason why an element cannot open its object, '' = it can
function wwxOpenBlock(key) {
    if (window.wwx && (window.wwx.open !== wwxOpenSDK)) return '';
    if (typeof window.openObject !== 'function') return T.noopen;
    return (wwxObjectID(key) > 0) ? '' : T.nokey;
}
function wwxOpenState() {
    document.querySelectorAll('[data-open]').forEach(function (el) {
        var block = wwxOpenBlock(el.getAttribute('data-open'));
        var own = el.hasAttribute('data-noopen');
        if (own) {
            // undo only what wwx.js set itself
            el.classList.remove('disabled');
            if (el.getAttribute('data-noopen') === 'title') el.removeAttribute('title');
            el.removeAttribute('data-noopen');
        }
        if (block && !el.classList.contains('disabled')) {
            el.classList.add('disabled');
            el.setAttribute('data-noopen', el.title ? '' : 'title');
            if (!el.title) el.title = block;
        }
    });
}
document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-open]') : null;
    if (!el) return;
    if (el.classList.contains('disabled')) {
        // on touch say why nothing opens (the reason is only in the tooltip)
        if (el.hasAttribute('data-noopen') && wwxTouch()) wwxHint(el.title, el);
        return;
    }
    var key = el.getAttribute('data-open') || '';
    if (wwxOpenBlock(key)) return;
    var open = (window.wwx && (typeof window.wwx.open === 'function')) ? window.wwx.open : wwxOpenSDK;
    try {
        open(key);
    } catch (x) {
        wwxFail(el, T.error);
    }
});
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wwxOpenState);
} else {
    setTimeout(wwxOpenState, 0); // after the tile's own script set wwx.objects or replaced wwx.open
}

// Browser filter (since v1.7): filter rows of a tile without a round trip to the server
//   <div class="wwx-bar">
//     <input class="wwx-search" type="search" data-filter="msg" placeholder="Suchen …">  (optional)
//     <div class="wwx-pick" data-filter="msg">
//       <span class="wwx-badge violet" data-v="">Alle 5</span>
//       <span class="wwx-badge red tint" data-v="1" data-none="Keine Fehler">Fehler 2</span>
//     </div>
//   </div>
//   <table class="wwx tiles" data-filter-list="msg"> … <tr data-f="1"> …       rows: values separated by spaces,
//                                                                                optional data-q = search text
//   <span data-filter-count="msg" data-unit="Meldungen"></span>                  "5 Meldungen" / "2 von 5 Meldungen"
//   <div class="wwx-note" data-filter-none="msg">Keine Meldungen</div>          shown when nothing matches
// The choice is kept per device (sessionStorage 'wwx.filter.<key>'), Escape clears the search.
// Rows loaded later (e.g. via fetch): call wwxFilter('<key>') afterwards. Every run dispatches
// the event 'wwx-filter' on document (detail: key, value, shown, total).
function wwxFilter(key, value) {
    var sel = '[data-filter="' + key + '"]';
    var store = 'wwx.filter.' + key;
    var pick = document.querySelector('.wwx-pick' + sel);
    if (value === undefined) {
        // current choice (kept on the group), on first run from sessionStorage
        value = (pick && pick.hasAttribute('data-value')) ? pick.getAttribute('data-value') : null;
        if (value === null) {
            try { value = sessionStorage.getItem(store) || ''; } catch (x) { value = ''; }
        }
    }
    var badge = null;
    if (pick) {
        pick.querySelectorAll('[data-v]').forEach(function (b) {
            if (b.getAttribute('data-v') === value) badge = b;
        });
        if (!badge) value = '';
        pick.querySelectorAll('[data-v]').forEach(function (b) {
            var on = (b.getAttribute('data-v') === value);
            b.classList.toggle('tint', !on);
            if (on) badge = b;
        });
        pick.setAttribute('data-value', value);
    }
    try { sessionStorage.setItem(store, value); } catch (x) { /* private mode */ }
    var search = document.querySelector('.wwx-search' + sel);
    var terms = search ? search.value.toLowerCase().split(/\s+/).filter(Boolean) : [];
    var shown = 0, total = 0;
    document.querySelectorAll('[data-filter-list="' + key + '"]').forEach(function (list) {
        var n = 0;
        list.querySelectorAll('[data-f]').forEach(function (r) {
            var text = (r.getAttribute('data-q') || r.textContent).toLowerCase();
            var ok = ((value === '') || ((' ' + r.getAttribute('data-f') + ' ').indexOf(' ' + value + ' ') >= 0))
                && terms.every(function (t) { return text.indexOf(t) >= 0; });
            r.classList.toggle('wwx-hide', !ok);
            total++;
            if (ok) n++;
        });
        list.classList.toggle('wwx-hide', n === 0);
        shown += n;
    });
    var all = (value === '') && (terms.length === 0);
    document.querySelectorAll('[data-filter-count="' + key + '"]').forEach(function (c) {
        var unit = c.getAttribute('data-unit') || '';
        c.textContent = (all ? total : shown + ' ' + T.of + ' ' + total) + (unit ? ' ' + unit : '');
    });
    document.querySelectorAll('[data-filter-none="' + key + '"]').forEach(function (e) {
        if (!e.hasAttribute('data-text')) e.setAttribute('data-text', e.textContent);
        e.textContent = (badge && (value !== '') && badge.getAttribute('data-none')) || e.getAttribute('data-text');
        e.classList.toggle('wwx-hide', shown > 0);
    });
    document.dispatchEvent(new CustomEvent('wwx-filter', {detail: {key: key, value: value, shown: shown, total: total}}));
}

document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.wwx-pick[data-filter] [data-v]') : null;
    if (b) wwxFilter(b.closest('.wwx-pick').getAttribute('data-filter'), b.getAttribute('data-v'));
});
document.addEventListener('input', function (e) {
    if (e.target.matches && e.target.matches('.wwx-search[data-filter]')) wwxFilter(e.target.getAttribute('data-filter'));
});
document.addEventListener('keydown', function (e) {
    if ((e.key === 'Escape') && e.target.matches && e.target.matches('.wwx-search[data-filter]')) {
        e.target.value = '';
        wwxFilter(e.target.getAttribute('data-filter'));
    }
});
function wwxFilterAll() {
    var keys = {};
    document.querySelectorAll('.wwx-pick[data-filter], .wwx-search[data-filter], [data-filter-list]').forEach(function (e) {
        keys[e.getAttribute('data-filter') || e.getAttribute('data-filter-list')] = true;
    });
    Object.keys(keys).forEach(function (k) { wwxFilter(k); });
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wwxFilterAll);
} else {
    wwxFilterAll();
}

// Relative times (since v1.7): the tile writes a fallback text, wwx.js keeps it current (every minute)
//   <span data-wwx-since="1764700000">3 Tage 4 Std.</span>      duration since (e.g. uptime)
//   <span data-wwx-ago="1764700000">vor 5 Min.</span>          gerade eben / vor n Min. / vor n Std. / Heute 14:05 / Sa 28.11. 05:30
//   <span data-wwx-until="1764700000">in 5 Min.</span>         in n Min. / in n Std. / heute 18:00 / morgen 06:00 / Sa 28.11. 05:30
// Values are unix timestamps (seconds).
function two(n) { return (n < 10 ? '0' : '') + n; }
function clock(d) { return two(d.getHours()) + ':' + two(d.getMinutes()); }
function date(d) { return T.days[d.getDay()] + ' ' + two(d.getDate()) + '.' + two(d.getMonth() + 1) + '. '; }
function dayDiff(d) {
    var a = new Date(); a.setHours(0, 0, 0, 0);
    var b = new Date(d.getTime()); b.setHours(0, 0, 0, 0);
    return Math.round((b - a) / 86400000);
}
function since(s) {
    var d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60);
    if (d > 0) return d + ' ' + (d === 1 ? T.day : T.days2) + ' ' + h + ' ' + T.h;
    if (h > 0) return h + ' ' + T.h + ' ' + m + ' ' + T.min;
    return m + ' ' + T.min;
}
function ago(ts) {
    var d = new Date(ts * 1000), s = (Date.now() - d.getTime()) / 1000, k;
    if (s < 60) return T.now;
    if (s < 3600) return T.ago.replace('%s', Math.floor(s / 60) + ' ' + T.min);
    if (s < 6 * 3600) return T.ago.replace('%s', Math.floor(s / 3600) + ' ' + T.h);
    k = dayDiff(d);
    return (k === 0 ? T.today + ' ' : (k === -1 ? T.yesterday + ' ' : date(d))) + clock(d);
}
function until(ts) {
    var d = new Date(ts * 1000), s = (d.getTime() - Date.now()) / 1000, k;
    if (s < 3570) return T.inn.replace('%s', Math.max(1, Math.ceil(s / 60)) + ' ' + T.min);
    if (s < 6 * 3600) return T.inn.replace('%s', Math.round(s / 3600) + ' ' + T.h);
    k = dayDiff(d);
    return (k === 0 ? T.today.toLowerCase() + ' ' : (k === 1 ? T.tomorrow + ' ' : date(d))) + clock(d);
}
function wwxTimes() {
    var now = Date.now() / 1000;
    document.querySelectorAll('[data-wwx-since]').forEach(function (e) { e.textContent = since(Math.max(0, now - (+e.getAttribute('data-wwx-since')))); });
    document.querySelectorAll('[data-wwx-ago]').forEach(function (e) { e.textContent = ago(+e.getAttribute('data-wwx-ago')); });
    document.querySelectorAll('[data-wwx-until]').forEach(function (e) { e.textContent = until(+e.getAttribute('data-wwx-until')); });
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wwxTimes);
} else {
    wwxTimes();
}
setInterval(wwxTimes, 60000);

// Numbers (since v1.17): the tile writes the raw value and a fallback text, wwx.js formats it in the language
// of the page/browser (decimal and thousands separator), like the value of a slider
//   <b><span data-wwx-number="1950.5" data-wwx-digits="1">1.950,5</span><small> W</small></b>
// data-wwx-number: number with a dot as decimal separator; data-wwx-digits (optional): fraction digits,
// default the digits of data-wwx-number. The unit stays outside. A value that is not a number keeps its text.
function wwxNumbers() {
    document.querySelectorAll('[data-wwx-number]').forEach(function (e) {
        var raw = String(e.getAttribute('data-wwx-number')).trim(), v = Number(raw);
        if (raw === '' || !isFinite(v)) return;
        var digits = parseInt(e.getAttribute('data-wwx-digits'), 10);
        if (isNaN(digits)) digits = (raw.split('.')[1] || '').length;
        digits = Math.max(0, Math.min(20, digits));
        e.textContent = v.toLocaleString(LANG, {minimumFractionDigits: digits, maximumFractionDigits: digits});
    });
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wwxNumbers);
} else {
    wwxNumbers();
}

// More content below (since v1.20): a small arrow at the lower edge while the tile or a scroll pane (wwx-scroll)
// can be scrolled further down, like the lists of Symcon. Since v1.22 a click on it shows the scrollbar of the tile
// instead of the arrow; where there is none (touch, wwx-scroll, switched off), it scrolls on by one page.
// Off per tile: <style>:root { --wwx-more: none; }</style>
// The arrow is a child of <html>, not of <body>: exchanging the content does not remove it and rules like
// ':last-child' still match the last element of the content.
var WWX_MORE = 8; // px that may be missing without an arrow, e.g. the gap below an inline SVG
var wwxMoreBox = null, wwxMoreWaiting = false;
function wwxMoreRest(el) {
    return el.scrollHeight - el.clientHeight - el.scrollTop;
}
// the tile switches scrolling off itself
function wwxPageFixed() {
    return [root, document.body].some(function (el) { return /hidden|clip/.test(getComputedStyle(el).overflowY); });
}
// lower edge and center of the area with more content below, null = everything is visible
function wwxMoreArea() {
    var fixed = wwxPageFixed();
    var page = wwxPage();
    // the lower margin of the tile is no content
    if (!fixed && wwxMoreRest(page) - (parseFloat(getComputedStyle(root).paddingBottom) || 0) > WWX_MORE) {
        return {el: page, x: page.clientWidth / 2, y: page.clientHeight};
    }
    var area = null;
    document.querySelectorAll('.wwx-scroll').forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (!area && r.height > 0 && r.bottom <= page.clientHeight + 1 && wwxMoreRest(el) > WWX_MORE) {
            area = {el: el, x: r.left + el.clientLeft + el.clientWidth / 2, y: r.top + el.clientTop + el.clientHeight};
        }
    });
    return area;
}
function wwxMore() {
    if (!document.body) return;
    var area = wwxMoreArea();
    // either the arrow or the scrollbar
    if (area && wwxScrollOn && area.el === wwxPage()) area = null;
    if (!wwxMoreBox) {
        if (!area) return;
        wwxMoreBox = document.createElement('div');
        wwxMoreBox.className = 'wwx-more';
        wwxMoreBox.setAttribute('aria-hidden', 'true');
        wwxMoreBox.addEventListener('click', wwxMoreClick);
        root.appendChild(wwxMoreBox);
    }
    if (area) {
        wwxMoreBox.style.left = Math.round(area.x) + 'px';
        wwxMoreBox.style.top = Math.round(area.y) + 'px';
    }
    wwxMoreBox.classList.toggle('show', !!area);
}
function wwxMoreClick(e) {
    e.stopPropagation();
    var area = wwxMoreArea();
    if (!area) return;
    if (area.el === wwxPage() && wwxScrollUsable()) {
        wwxScrollShow();
    } else {
        area.el.scrollBy({top: area.el.clientHeight * .8, behavior: 'smooth'});
    }
}

// Scrollbar of the tile (since v1.22): a bar at the outer right edge that takes no space, like in the lists of Symcon.
// At rest only the arrow is there. The bar replaces it after a click on the arrow or as soon as the tile scrolls (wheel,
// keyboard) and goes again a moment after the mouse has left the tile.
// Only the mouse sees it (wwx.css), touch and the apps scroll without one. Like the arrow it is a child of <html>.
// Off per tile: <style>:root { --wwx-scrollbar: none; }</style>
var WWX_BAR_GAP = 4, WWX_BAR_MIN = 28; // px: distance to the upper and lower edge, smallest length
var WWX_BAR_ACTIVE = 800; // ms it stays stronger after scrolling
var WWX_BAR_REST = 2000; // ms until the arrow returns after the mouse has left the tile
var wwxScrollBox = null, wwxScrollTimer = 0, wwxScrollRest = 0, wwxScrollDrag = null, wwxScrollOn = false, wwxScrollOver = false;
// length of the bar, way it can move and way the content can scroll, null = nothing to scroll
function wwxScrollSize() {
    var page = wwxPage(), view = page.clientHeight, all = page.scrollHeight;
    if (all - view <= 1 || wwxPageFixed()) return null;
    var track = view - 2 * WWX_BAR_GAP;
    var length = Math.min(track, Math.max(WWX_BAR_MIN, track * view / all));
    return {page: page, length: length, way: track - length, max: all - view};
}
function wwxScrollCreate() {
    var box = document.createElement('div');
    box.className = 'wwx-scrollbar';
    box.setAttribute('aria-hidden', 'true');
    var end = function () {
        wwxScrollDrag = null;
        box.classList.remove('drag');
        wwxScrollLater();
    };
    box.addEventListener('pointerdown', function (e) {
        if (e.button) return;
        e.preventDefault(); // no text selection
        wwxScrollDrag = {y: e.clientY, top: wwxPage().scrollTop};
        box.setPointerCapture(e.pointerId);
        box.classList.add('drag');
    });
    box.addEventListener('pointermove', function (e) {
        if (!e.buttons) end(); // released outside the tile
        var size = wwxScrollDrag && wwxScrollSize();
        if (size && size.way > 0) size.page.scrollTop = wwxScrollDrag.top + (e.clientY - wwxScrollDrag.y) * size.max / size.way;
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (name) {
        box.addEventListener(name, end);
    });
    root.appendChild(box);
    return box;
}
function wwxScroll() {
    if (!document.body) return;
    var size = wwxScrollSize();
    if (!wwxScrollBox) {
        if (!size) return;
        wwxScrollBox = wwxScrollCreate();
    }
    if (size) {
        wwxScrollBox.style.height = size.length + 'px';
        wwxScrollBox.style.transform = 'translateY(' + (WWX_BAR_GAP + size.way * size.page.scrollTop / size.max) + 'px)';
    }
    if (!size) wwxScrollOn = false;
    wwxScrollBox.classList.toggle('show', wwxScrollOn);
}
// there is a scrollbar: a mouse is used, it is not switched off and the tile can be scrolled
function wwxScrollUsable() {
    wwxScroll();
    return !!(wwxScrollBox && wwxScrollSize() && getComputedStyle(wwxScrollBox).display !== 'none');
}
function wwxScrollShow() {
    wwxScrollOn = true;
    wwxScrollLater();
    wwxMoreSoon();
}
// back to the arrow, not while the mouse is over the tile
function wwxScrollLater() {
    clearTimeout(wwxScrollRest);
    if (!wwxScrollOn || wwxScrollOver || wwxScrollDrag) return;
    wwxScrollRest = setTimeout(function () {
        wwxScrollOn = false;
        wwxMoreSoon();
    }, WWX_BAR_REST);
}
function wwxScrollMouse(over) {
    if (wwxScrollOver === over) return;
    wwxScrollOver = over;
    wwxScrollLater();
}
// stronger while the tile scrolls, not for scroll areas inside it
function wwxScrollActive(e) {
    if (e.target !== document || !wwxScrollUsable()) return;
    wwxScrollShow();
    wwxScrollBox.classList.add('active');
    clearTimeout(wwxScrollTimer);
    wwxScrollTimer = setTimeout(function () { wwxScrollBox.classList.remove('active'); }, WWX_BAR_ACTIVE);
}

// arrow and scrollbar, at most once per frame
function wwxMoreSoon() {
    if (wwxMoreWaiting) return;
    wwxMoreWaiting = true;
    requestAnimationFrame(function () {
        wwxMoreWaiting = false;
        wwxScroll();
        wwxMore();
    });
}
function wwxMoreStart() {
    // everything that changes the height: content, filters, folded parts, size of the tile, images
    new MutationObserver(wwxMoreSoon).observe(document.body, {childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class', 'style', 'hidden', 'open']});
    if (window.ResizeObserver) new ResizeObserver(wwxMoreSoon).observe(document.body);
    window.addEventListener('resize', wwxMoreSoon);
    document.addEventListener('scroll', wwxMoreSoon, {capture: true, passive: true});
    document.addEventListener('scroll', wwxScrollActive, {capture: true, passive: true});
    root.addEventListener('mousemove', function () { wwxScrollMouse(true); }, {passive: true});
    root.addEventListener('mouseleave', function () { wwxScrollMouse(false); });
    document.addEventListener('load', wwxMoreSoon, true);
    wwxMoreSoon();
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wwxMoreStart);
} else {
    wwxMoreStart();
}

// Init (since v1.12): what wwx.js does on load, again after the content of a tile was replaced
// without reloading the page (e.g. a module tile): apply the filters, update relative times,
// mark 'data-open' elements and draw the sliders (both since v1.15), format numbers (since v1.17),
// check for more content below (with the scrollbar of the tile) and take over the values of choices (both since v1.20).
function wwxInit() {
    wwxFilterAll();
    wwxTimes();
    wwxNumbers();
    wwxOpenState();
    wwxSlideAll();
    wwxSelectAll();
    wwxMoreSoon();
}

// public API
window.wwxFilter = wwxFilter;
window.wwx = {filter: wwxFilter, times: wwxTimes, numbers: wwxNumbers, hint: wwxHint, theme: wwxTheme, init: wwxInit, send: wwxSendHook, open: wwxOpenSDK, objects: {}, text: T,
    version: VERSION, api: API};

})();
