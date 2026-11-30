/**
 * wwx.js
 *
 * Injection script for loading the stylesheet for the Tile Visu.
 *
 * https://github.com/wilkware/WwxTileVisu
 *
 * @package       WwxTileView - (W)ilk(w)are E(x)tension for Tile Visu
 * @author        Heiko Wilknitz <heiko@wilkware.de>
 * @copyright     2026 Heiko Wilknitz
 * @link          https://wilkware.de
 * @license       https://creativecommons.org/licenses/by-nc-sa/4.0/ CC BY-NC-SA 4.0
 *
**/

const root = document.documentElement ;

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
    link.href = "./tile/wwx.css" + (version ? '?' + version : '');
    document.head.appendChild(link);
}

// Refresh button (since v1.5): <button class="wwx-refresh" data-refresh="key"></button>
// Calls the refresh switch ./hook/refresh?key=... and spins the icon while waiting.
// The redrawn content arrives via the variable update; errors mark the button red.
document.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('.wwx-refresh') : null;
    if (!btn || btn.classList.contains('busy')) return;
    btn.classList.remove('error');
    btn.classList.add('busy');
    fetch('./hook/refresh?key=' + encodeURIComponent(btn.getAttribute('data-refresh') || ''), {cache: 'no-cache'})
        .then(function (r) { return r.json(); })
        .then(function (d) {
            if (!d.ok) {
                btn.classList.add('error');
                btn.title = d.message || 'Fehler';
            }
        })
        .catch(function () {
            btn.classList.add('error');
            btn.title = 'Nicht erreichbar';
        })
        .finally(function () {
            btn.classList.remove('busy');
        });
});
