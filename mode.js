// Cute / Brutal switch: the choice is kept in this browser only (localStorage), nothing is sent anywhere.
(function () {
  var root = document.documentElement;
  function apply(mode) {
    root.setAttribute('data-mode', mode);
    var buttons = document.querySelectorAll('[data-set-mode]');
    for (var i = 0; i < buttons.length; i++) buttons[i].setAttribute('aria-pressed', String(buttons[i].getAttribute('data-set-mode') === mode));
  }
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-set-mode]') : null;
    if (!el) return;
    var mode = el.getAttribute('data-set-mode');
    try { localStorage.setItem('dd-mode', mode); } catch (err) {}
    apply(mode);
  });
  apply(root.getAttribute('data-mode') || 'cute');
  // Copyright year in the footer follows the visitor's clock; the page's own text is the fallback.
  var years = document.querySelectorAll('[data-year]');
  for (var y = 0; y < years.length; y++) years[y].textContent = String(new Date().getFullYear());
})();
