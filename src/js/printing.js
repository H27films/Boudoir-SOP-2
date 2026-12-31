/* Printing menu section (website only). Adds PRINTING under CHAPTERS,
   with Export and Binding views. Not used by the print build. */
(function () {
  'use strict';

  var BASE = '../assets/photography/binding/';

  var VIEWS = {
    export: {
      title: 'Export',
      intro: 'Save a simple PDF for reading or an office printer. Choose the paper colour to preview on screen and include in the PDF.',
      images: null
    },
    binding: {
      title: 'Binding',
      intro: 'Binding styles for the printed book. For viewing only.',
      images: [
        { file: 'binding-types-covers.jpeg', caption: 'Four binding types: covers' },
        { file: 'binding-types-open.jpeg', caption: 'Four binding types: open' },
        { file: 'binding-softcover.jpeg', caption: 'Spiral-bound, silver wire-O', wide: true },
        { file: 'binding-size-comparison.jpeg', caption: 'Size comparison', wide: true },
        { file: 'binding-spiral-brass.jpeg', caption: 'Spiral-bound, brass wire-O' },
        { file: 'binding-spiral-silver.jpeg', caption: 'Softcover, perfect bound' }
      ]
    }
  };

  var panel = null;

  function buildPanel() {
    panel = document.createElement('section');
    panel.className = 'printing-view';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'true');
    panel.setAttribute('aria-label', 'Printing');

    var head = document.createElement('header');
    head.className = 'printing-view__head';
    var label = document.createElement('p');
    label.className = 'printing-view__label';
    label.textContent = 'Printing';
    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'printing-view__close';
    close.textContent = 'Close';
    close.addEventListener('click', closePanel);
    head.appendChild(label);
    head.appendChild(close);

    var body = document.createElement('div');
    body.className = 'printing-view__body';

    panel.appendChild(head);
    panel.appendChild(body);
    document.body.appendChild(panel);

    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || !panel || !panel.classList.contains('is-open')) return;
      var zoom = panel.querySelector('.printing-zoom');
      if (zoom) zoom.remove(); else closePanel();
    });
  }

  function enlarge(source) {
    var box = document.createElement('button');
    box.type = 'button';
    box.className = 'printing-zoom';
    box.setAttribute('aria-label', 'Close enlarged picture');
    var img = document.createElement('img');
    img.src = source.src;
    img.alt = source.alt;
    box.appendChild(img);
    box.addEventListener('click', function () { box.remove(); source.focus(); });
    panel.appendChild(box);
    box.focus();
  }

  function openView(key) {
    var view = VIEWS[key];
    if (!view) return;
    if (!panel) buildPanel();

    var body = panel.querySelector('.printing-view__body');
    body.innerHTML = '';

    var title = document.createElement('h2');
    title.className = 'printing-view__title';
    title.textContent = view.title;
    body.appendChild(title);

    var intro = document.createElement('p');
    intro.className = 'printing-view__intro';
    intro.textContent = view.intro;
    body.appendChild(intro);

    if (view.images) {
      var grid = document.createElement('div');
      grid.className = 'printing-grid';
      var stack = null;
      view.images.forEach(function (item, i) {
        var fig = document.createElement('figure');
        fig.className = 'printing-fig';
        fig.style.setProperty('--i', i);

        var img = document.createElement('img');
        img.src = BASE + item.file;
        img.alt = item.caption;
        img.loading = 'lazy';
        img.decoding = 'async';

        var cap = document.createElement('figcaption');
        cap.textContent = item.caption;

        img.tabIndex = 0;
        img.setAttribute('role', 'button');
        img.addEventListener('click', function () { enlarge(img); });
        img.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); enlarge(img); }
        });

        fig.appendChild(img);
        fig.appendChild(cap);
        if (item.wide) {
          if (!stack) {
            stack = document.createElement('div');
            stack.className = 'printing-stack';
            grid.appendChild(stack);
          }
          stack.appendChild(fig);
        } else {
          grid.appendChild(fig);
        }
      });
      body.appendChild(grid);
    }

    if (key === 'export') body.appendChild(buildExport());

    void panel.offsetWidth;
    panel.classList.add('is-open');
    panel.scrollTop = 0;
    document.body.classList.add('printing-open');
    panel.querySelector('.printing-view__close').focus();
  }

  // k scales the 148 x 210mm page; rounded down so a page never spills onto a second sheet
  var SIZES = {
    a4: { label: 'A4 · 210 × 297 mm', page: '210mm 297mm', k: 1.4142 },
    b5: { label: 'B5 · 176 × 250 mm', page: '176mm 250mm', k: 1.189 }
  };

  // Shared paper preview for both publications. The default remains the approved ivory.
  var PAPERS = [
    { key: 'pure-white', label: 'Pure White', hex: '#FFFFFF', rgb: '255, 255, 255' },
    { key: 'soft-white', label: 'Soft White', hex: '#FCFBFA', rgb: '252, 251, 250' },
    { key: 'natural-white', label: 'Natural White', hex: '#F8F7F4', rgb: '248, 247, 244' },
    { key: 'ivory', label: 'Current Ivory', hex: '#F4F2EE', rgb: '244, 242, 238' }
  ];
  var PAPER_KEY = 'sop-paper-colour';
  var selectedPaper = PAPERS[3];

  function applyPaper(key, remember) {
    var paper = PAPERS.find(function (item) { return item.key === key; });
    if (!paper) return;
    selectedPaper = paper;
    document.documentElement.style.setProperty('--paper', paper.hex);
    if (remember) {
      try { window.localStorage.setItem(PAPER_KEY, paper.key); } catch (e) { /* File previews may restrict storage. */ }
    }
    if (panel) {
      var radio = panel.querySelector('input[name="paper-colour"][value="' + paper.key + '"]');
      if (radio) radio.checked = true;
      var detail = panel.querySelector('.printing-paper__detail');
      if (detail) detail.textContent = paper.label + ' · ' + paper.hex + ' · RGB ' + paper.rgb;
    }
  }

  try { applyPaper(window.localStorage.getItem(PAPER_KEY), false); } catch (e) { /* Keep the default. */ }
  window.addEventListener('storage', function (e) {
    if (e.key === PAPER_KEY) applyPaper(e.newValue || 'ivory', false);
  });

  function buildExport() {
    var box = document.createElement('div');
    box.className = 'printing-export';
    box.innerHTML =
      '<div class="printing-export__settings">' +
      '<p class="printing-view__label">Size</p>' +
      '<label><input type="radio" name="size" value="a4" checked> ' + SIZES.a4.label + '</label>' +
      '<label><input type="radio" name="size" value="b5"> ' + SIZES.b5.label + '</label>' +
      '<label class="is-soon"><input type="radio" disabled> 210 × 274 mm (coming soon)</label>' +
      '<p class="printing-view__label">Type</p>' +
      '<label><input type="radio" name="pdf-type" checked> Simple PDF</label>' +
      '<label class="is-soon"><input type="radio" name="pdf-type" disabled> Printer PDF (coming soon)</label>' +
      '<button type="button" class="printing-export__save">Save PDF</button>' +
      '<p class="printing-export__hint">In the print window, choose “Save as PDF”.</p>' +
      '</div>' +
      '<fieldset class="printing-paper"><legend class="printing-view__label">Colour</legend>' +
      '<div class="printing-paper__swatches">' +
      PAPERS.map(function (paper) {
        return '<label class="printing-paper__option">' +
          '<input type="radio" name="paper-colour" value="' + paper.key + '"' +
          (paper.key === selectedPaper.key ? ' checked' : '') + '>' +
          '<span class="printing-paper__swatch" style="--swatch:' + paper.hex + '" aria-hidden="true"></span>' +
          '<span class="printing-paper__name">' + paper.label + '</span>' +
          '<span class="printing-paper__hex">' + paper.hex + '</span></label>';
      }).join('') +
      '</div><p class="printing-paper__detail" aria-live="polite">' +
      selectedPaper.label + ' · ' + selectedPaper.hex + ' · RGB ' + selectedPaper.rgb + '</p>' +
      '<p class="printing-export__hint">Changes the booklet on screen and in Simple PDF. Close Export to view the pages. For professional printing, choose a physical paper sample; the future Printer PDF will omit the background colour.</p>' +
      '</fieldset>';
    box.querySelectorAll('input[name="paper-colour"]').forEach(function (input) {
      input.addEventListener('change', function () { if (input.checked) applyPaper(input.value, true); });
    });
    box.querySelector('.printing-export__save').addEventListener('click', function () {
      savePdf(SIZES[box.querySelector('input[name="size"]:checked').value]);
    });
    return box;
  }

  function savePdf(size) {
    var style = document.getElementById('print-size');
    if (!style) {
      style = document.createElement('style');
      style.id = 'print-size';
      document.head.appendChild(style);
    }
    style.textContent = '@media print {' +
      '@page { size: ' + size.page + '; margin: 0; }' +
      '* { -webkit-print-color-adjust: exact; print-color-adjust: exact; }' +
      'html, body { margin: 0 !important; padding: 0 !important; background: var(--paper, #f3f2ef) !important; }' +
      '.printing-view { display: none !important; }' +
      '.scroll-edition { background: var(--paper) !important; }' +
      '.scroll-edition, .scroll-edition * { animation: none !important; transition: none !important; }' +
      '.scroll-edition .spread { display: block !important; page-break-after: auto !important; }' +
      '.scroll-edition .page { zoom: ' + size.k + '; margin: 0 auto !important; box-shadow: none !important;' +
      ' opacity: 1 !important; transform: none !important; break-after: page; }' +
      '}';

    var images = Array.prototype.slice.call(document.querySelectorAll('.scroll-edition img'));
    Promise.all(images.map(function (img) {
      img.loading = 'eager';
      return img.decode().catch(function () {});
    })).then(function () { window.print(); });
  }

  function closePanel() {
    if (panel) panel.classList.remove('is-open');
    document.body.classList.remove('printing-open');
  }

  // Same text structure as the chapter items, so the hover animation matches
  function menuItem(key, label) {
    return '<button type="button" class="reader-menu__item printing-menu__item" data-printing-open="' + key + '" data-menu-dismiss>' +
      '<span class="reader-menu__text"><span class="reader-menu__tt">' +
      '<span class="reader-menu__tt-roman">' + label + '</span>' +
      '<span class="reader-menu__tt-italic" aria-hidden="true">' + label + '</span>' +
      '</span></span></button>';
  }

  // Investor Relations: opens the password-protected booklet
  function investorItem() {
    return '<button type="button" class="reader-menu__item printing-menu__item" data-investor-open data-menu-dismiss>' +
      '<span class="reader-menu__text"><span class="reader-menu__tt">' +
      '<span class="reader-menu__tt-roman">Investor Relations</span>' +
      '<span class="reader-menu__tt-italic" aria-hidden="true">Investor Relations</span>' +
      '</span></span></button>';
  }

  var gate = null;

  function hexToBytes(h) {
    var a = new Uint8Array(h.length / 2);
    for (var i = 0; i < a.length; i++) a[i] = parseInt(h.substr(i * 2, 2), 16);
    return a;
  }

  function b64ToBytes(s) {
    var bin = atob(s);
    var a = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
    return a;
  }

  function loadLockedBooklet(done) {
    if (window.INVESTOR_LOCKED) { done(null); return; }
    var script = document.createElement('script');
    script.src = '../booklet/investor-locked.js';
    script.onload = function () { done(window.INVESTOR_LOCKED ? null : new Error('missing')); };
    script.onerror = function () { done(new Error('missing')); };
    document.head.appendChild(script);
  }

  function decryptBooklet(password) {
    var p = window.INVESTOR_LOCKED;
    var enc = new TextEncoder();
    return crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveKey'])
      .then(function (k) {
        return crypto.subtle.deriveKey(
          { name: 'PBKDF2', salt: hexToBytes(p.s), iterations: p.n, hash: 'SHA-256' },
          k, { name: 'AES-CBC', length: 256 }, false, ['decrypt']);
      })
      .then(function (key) {
        return crypto.subtle.decrypt({ name: 'AES-CBC', iv: hexToBytes(p.i) }, key, b64ToBytes(p.d));
      })
      .then(function (buf) { return new TextDecoder().decode(buf); });
  }

  function closeGate() {
    if (gate) { gate.remove(); gate = null; }
  }

  function openGate() {
    if (gate) return;
    gate = document.createElement('div');
    gate.className = 'inv-gate';
    gate.innerHTML =
      '<form class="inv-gate__box" novalidate>' +
      '<p class="inv-gate__title">Investor Relations</p>' +
      '<p class="inv-gate__text">Enter the password to open the booklet.</p>' +
      '<input class="inv-gate__input" type="password" autocomplete="off" aria-label="Password">' +
      '<p class="inv-gate__error" aria-live="polite"></p>' +
      '<div class="inv-gate__actions"><button type="button" class="inv-gate__cancel">Cancel</button>' +
      '<button type="submit" class="inv-gate__ok">Open</button></div>' +
      '</form>';
    document.body.appendChild(gate);

    var form = gate.querySelector('form');
    var input = gate.querySelector('input');
    var error = gate.querySelector('.inv-gate__error');
    input.focus();

    gate.querySelector('.inv-gate__cancel').addEventListener('click', closeGate);
    gate.addEventListener('click', function (e) { if (e.target === gate) closeGate(); });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var password = input.value;
      error.textContent = '';
      // Open the tab now, while the click is still a user gesture, so pop-up blockers allow it
      var win = window.open('', '_blank');
      loadLockedBooklet(function (loadError) {
        if (loadError) {
          if (win) win.close();
          error.textContent = 'The booklet could not be loaded.';
          return;
        }
        decryptBooklet(password).then(function (html) {
          var url = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
          if (win) { win.location.href = url; } else { window.location.href = url; }
          closeGate();
        }, function () {
          if (win) win.close();
          error.textContent = 'Incorrect password. Please try again.';
          input.select();
        });
      });
    });
  }

  function injectMenu() {
    var main = document.querySelector('.reader-menu-overlay__main');
    if (!main || main.querySelector('[data-printing-section]')) return;

    var section = document.createElement('div');
    section.className = 'printing-menu';
    section.setAttribute('data-printing-section', '');
    section.innerHTML =
      '<p class="reader-menu__label">Documents</p>' +
      '<div class="printing-menu__links">' +
      menuItem('export', 'Export') +
      menuItem('binding', 'Binding') +
      investorItem() +
      '</div>';
    main.appendChild(section);
  }

  document.addEventListener('click', function (e) {
    var investor = e.target.closest ? e.target.closest('[data-investor-open]') : null;
    if (investor) { e.preventDefault(); openGate(); return; }
    var target = e.target.closest ? e.target.closest('[data-printing-open]') : null;
    if (!target) return;
    e.preventDefault();
    openView(target.getAttribute('data-printing-open'));
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectMenu);
  } else {
    injectMenu();
  }
})();
