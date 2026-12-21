/* Language switch — the EN | UA buttons at the top right of every page.
   Each page comes in a pair: name.html (English) and name-ua.html (Ukrainian).
   The chosen language is remembered, and a reader who lands on the other
   language's page is sent across once per visit. */
(function () {
  // GitHub Pages also serves /team for team.html, so put the extension back
  function currentFile() {
    var name = location.pathname.split('/').pop() || 'index.html';
    return /\.html$/.test(name) ? name : name + '.html';
  }

  var file = currentFile();
  var isUA = /-ua\.html$/.test(file);

  window.switchLang = function (lang) {
    try { localStorage.setItem('zelkyr-lang', lang); } catch (e) {}
    if ((lang === 'ua') === isUA) return;   // already in that language
    var en = file.replace(/-ua\.html$/, '.html');
    location.href = lang === 'ua' ? en.replace(/\.html$/, '-ua.html') : en;
  };

  // Light up the current language's button
  var btnEn = document.getElementById('btn-en');
  var btnUa = document.getElementById('btn-ua');
  if (btnEn) btnEn.classList.toggle('active', !isUA);
  if (btnUa) btnUa.classList.toggle('active', isUA);

  // Send the reader to their saved language, once per visit so the buttons still work
  try {
    var saved = localStorage.getItem('zelkyr-lang');
    if (saved && !sessionStorage.getItem('lang-redirected') && (saved === 'ua') !== isUA) {
      sessionStorage.setItem('lang-redirected', '1');
      switchLang(saved);
    }
  } catch (e) {}
})();
