/* Printing menu section (website only). Adds PRINTING under CHAPTERS,
   with Export and Binding views. Not used by the print build. */
(function () {
  'use strict';

  var BASE = '../assets/photography/binding/';

  var VIEWS = {
    export: {
      title: 'Export',
      intro: 'Export options will appear here.',
      images: null
    },
    binding: {
      title: 'Binding',
      intro: 'Binding styles for the printed book. For viewing only.',
      images: [
        { file: 'binding-types-covers.jpeg', caption: 'Four binding types: covers' },
        { file: 'binding-types-open.jpeg', caption: 'Four binding types: open' },
        { file: 'binding-softcover.jpeg', caption: 'Softcover, perfect bound' },
        { file: 'binding-spiral-brass.jpeg', caption: 'Spiral-bound, brass wire-O' },
        { file: 'binding-spiral-silver.jpeg', caption: 'Spiral-bound, silver wire-O' },
        { file: 'binding-size-comparison.jpeg', caption: 'Size comparison' }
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
      if (e.key === 'Escape' && panel && panel.classList.contains('is-open')) closePanel();
    });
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

        fig.appendChild(img);
        fig.appendChild(cap);
        grid.appendChild(fig);
      });
      body.appendChild(grid);
    }

    void panel.offsetWidth;
    panel.classList.add('is-open');
    panel.scrollTop = 0;
    document.body.classList.add('printing-open');
    panel.querySelector('.printing-view__close').focus();
  }

  function closePanel() {
    if (panel) panel.classList.remove('is-open');
    document.body.classList.remove('printing-open');
  }

  function injectMenu() {
    var main = document.querySelector('.reader-menu-overlay__main');
    if (!main || main.querySelector('[data-printing-section]')) return;

    var section = document.createElement('div');
    section.className = 'printing-menu';
    section.setAttribute('data-printing-section', '');
    section.innerHTML =
      '<p class="reader-menu__label">Printing</p>' +
      '<div class="printing-menu__links">' +
      '<button type="button" class="reader-menu__item printing-menu__item" data-printing-open="export" data-menu-dismiss>Export</button>' +
      '<button type="button" class="reader-menu__item printing-menu__item" data-printing-open="binding" data-menu-dismiss>Binding</button>' +
      '</div>';
    main.appendChild(section);
  }

  document.addEventListener('click', function (e) {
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
