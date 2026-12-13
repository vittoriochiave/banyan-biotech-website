/* ==========================================================================
   Banyan Biotech homepage: three small behaviours.

     1. switchLanguage  swaps every English sentence for its Italian one
     2. highlightMenu   underlines the menu item for the section you are in
     3. backToTop       shows the round button once you have scrolled a while

   Each one is wrapped in a try/catch so a problem in one cannot stop the
   others, and the page works without any of them.
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. Language

   On load we walk the whole page once and remember, for every piece of text
   whose English appears in BANYAN_ITALIAN, both versions of it. Switching
   language then just writes the stored version back. Nothing in the markup is
   tagged or duplicated, and any sentence we do not have a translation for is
   left exactly as it is.
   -------------------------------------------------------------------------- */
function setUpLanguage() {
  var words = window.BANYAN_ITALIAN || {};
  var page = document.querySelector('.bb-root');
  if (!page) { return; }

  // the attributes that hold text a reader can see or hear
  var textAttributes = ['alt', 'aria-label', 'placeholder', 'title'];
  var swappable = [];

  function tidy(text) {
    return text.replace(/\s+/g, ' ').trim();
  }

  // put the Italian in place of the English, keeping the spaces around it
  function replace(whole, english, italian) {
    var at = whole.indexOf(english);
    return at < 0 ? italian : whole.slice(0, at) + italian + whole.slice(at + english.length);
  }

  function collect(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      var raw = node.nodeValue;
      var english = raw.trim();
      var italian = words[tidy(raw)];
      if (english && italian) {
        swappable.push({
          apply: function (value) { node.nodeValue = value; },
          en: raw,
          it: replace(raw, english, italian)
        });
      }
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) { return; }

    var tag = node.tagName.toLowerCase();
    if (tag === 'script' || tag === 'style' || tag === 'svg') { return; }

    textAttributes.forEach(function (name) {
      if (!node.hasAttribute(name)) { return; }
      var value = node.getAttribute(name);
      var italian = words[tidy(value)];
      if (!italian) { return; }
      swappable.push({
        apply: function (v) { node.setAttribute(name, v); },
        en: value,
        it: italian
      });
    });

    for (var child = node.firstChild; child; child = child.nextSibling) { collect(child); }
  }

  collect(page);

  var picker = document.querySelector('.bb-lang');
  var button = document.querySelector('.bb-lang-btn');
  var current = document.querySelector('.bb-lang-cur');
  var options = Array.prototype.slice.call(document.querySelectorAll('.bb-lang-opt'));

  function show(language) {
    var italian = language === 'it';
    var code = italian ? 'it' : 'en';

    swappable.forEach(function (item) { item.apply(italian ? item.it : item.en); });
    page.setAttribute('lang', code);
    if (current) { current.textContent = italian ? 'IT' : 'EN'; }
    options.forEach(function (option) {
      option.setAttribute('aria-checked', option.getAttribute('data-lang') === code ? 'true' : 'false');
    });

    var meta = window.BANYAN_META && window.BANYAN_META[code];
    if (meta) {
      document.documentElement.setAttribute('lang', code);
      document.title = meta.title;
      var description = document.querySelector('meta[name="description"]');
      if (description) { description.setAttribute('content', meta.desc); }
    }

    // remember the choice; a browser with storage switched off just forgets it
    try { localStorage.setItem('bb-lang', code); } catch (e) {}
  }

  function openPicker(open) {
    if (!picker || !button) { return; }
    if (open) { picker.classList.add('is-open'); } else { picker.classList.remove('is-open'); }
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (button) {
    button.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopPropagation();
      openPicker(picker.className.indexOf('is-open') < 0);
    });
  }

  options.forEach(function (option) {
    option.addEventListener('click', function (event) {
      event.preventDefault();
      show(option.getAttribute('data-lang'));
      openPicker(false);
      if (button) { button.focus(); }
    });
  });

  document.addEventListener('click', function (event) {
    if (picker && !picker.contains(event.target)) { openPicker(false); }
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' || event.keyCode === 27) { openPicker(false); }
  });

  // English unless this visitor chose Italian last time
  var remembered = null;
  try { remembered = localStorage.getItem('bb-lang'); } catch (e) {}
  show(remembered === 'it' ? 'it' : 'en');
}

/* --------------------------------------------------------------------------
   2. Menu highlighting

   Each section reports when it crosses the middle of the window, and the menu
   item pointing at it gets the is-active class, which draws the underline.
   -------------------------------------------------------------------------- */
function setUpMenuHighlight() {
  var links = Array.prototype.slice.call(document.querySelectorAll('.bb-nav a[href^="#"]'));
  var sections = Array.prototype.slice.call(document.querySelectorAll('main > section[id]'));
  if (!window.IntersectionObserver || !sections.length) { return; }

  function markCurrent(id) {
    links.forEach(function (link) { link.classList.remove('is-active'); });
    for (var i = 0; i < links.length; i++) {
      if (links[i].getAttribute('href') === '#' + id) {
        links[i].classList.add('is-active');
        return;
      }
    }
  }

  var watcher = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) { markCurrent(entry.target.id); }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  sections.forEach(function (section) { watcher.observe(section); });
}

/* --------------------------------------------------------------------------
   3. Back to top
   -------------------------------------------------------------------------- */
function setUpBackToTop() {
  var button = document.querySelector('.bb-top');
  if (!button) { return; }

  function update() { button.classList.toggle('is-on', window.scrollY > 700); }

  window.addEventListener('scroll', update, { passive: true });
  update();
}

document.addEventListener('DOMContentLoaded', function () {
  [setUpLanguage, setUpMenuHighlight, setUpBackToTop].forEach(function (start) {
    try { start(); } catch (error) {}
  });
});
