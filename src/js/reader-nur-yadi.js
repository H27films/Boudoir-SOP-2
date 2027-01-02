(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const hero = document.getElementById('edition-hero');
  const stickyBar = document.getElementById('reader-bar');
  const scrollSection = document.getElementById('scroll-edition');
  const flipbookSection = document.getElementById('flipbook-edition');
  const overviewSection = document.getElementById('overview-edition');
  const editionButtons = document.querySelectorAll('[data-select-edition]');
  const scrollTopButtons = document.querySelectorAll('[data-scroll-top]');
  const printButtons = document.querySelectorAll('[data-action-print]');

  let activeEdition = 'scroll';
  let currentLeaf = 0;
  let totalLeaves = 0;
  let totalPages = 0;
  let isTurning = false;
  let flipTimer = null;
  let activeScrollRaf = null;
  let leafEls = [];
  let flipbookBuilt = false;
  let overviewBuilt = false;

  const CHAPTER_STOPS = [
    {label:'Cover',leaf:0},{label:'Contents',leaf:1},{label:'About',leaf:2},
    {label:'I. Employee Rules',leaf:4},{label:'II. Front Desk',leaf:10},
    {label:'III. Inventory',leaf:17},{label:'IV. Sales & Cash',leaf:20},
    {label:'V. Therapist Standards',leaf:24},{label:'VI. Menu & Services',leaf:28},{ label: 'Index', leaf: 61 },
    { label: 'Back', leaf: 63 }
  ];

  // Smooth gradual animated scroll with cubic ease-in-out
  function smoothScrollTo(targetY, duration = 900) {
    if (activeScrollRaf) {
      cancelAnimationFrame(activeScrollRaf);
      activeScrollRaf = null;
    }

    const startY = window.scrollY;
    const distance = targetY - startY;

    if (prefersReducedMotion || Math.abs(distance) < 4) {
      window.scrollTo(0, targetY);
      return;
    }

    const startTime = performance.now();
    const easeInOutCubic = (t) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      window.scrollTo(0, startY + distance * easeInOutCubic(progress));
      if (progress < 1) {
        activeScrollRaf = requestAnimationFrame(step);
      } else {
        activeScrollRaf = null;
      }
    }

    activeScrollRaf = requestAnimationFrame(step);
  }

  // Cancel scripted scroll if user manually scrolls
  window.addEventListener(
    'wheel',
    () => {
      if (activeScrollRaf) {
        cancelAnimationFrame(activeScrollRaf);
        activeScrollRaf = null;
      }
    },
    { passive: true }
  );

  function initPageCount() {
    const sourcePages = scrollSection ? scrollSection.querySelectorAll('.page') : [];
    totalPages = sourcePages.length;
    totalLeaves = Math.ceil(totalPages / 2);
    document.querySelectorAll('[data-page-count]').forEach((el) => {
      el.textContent = `${totalPages} ${totalPages === 1 ? 'Page' : 'Pages'}`;
    });
    const scrubber = document.getElementById('flipbook-range');
    if (scrubber) {
      scrubber.min = '0';
      scrubber.max = String(totalLeaves);
      scrubber.value = String(currentLeaf);
    }
    const status = document.getElementById('flipbook-status');
    if (status && currentLeaf === 0) {
      status.innerHTML = `Cover <span>01 of ${totalPages}</span>`;
    }
  }

  function optimizeClonedImages(root) {
    root.querySelectorAll('img').forEach((img) => {
      img.loading = 'lazy';
      img.decoding = 'async';
    });
  }

  function hydrateLeafImages(leaf, load) {
    if (!leaf) return;
    leaf.querySelectorAll('img').forEach((img) => {
      if (load) {
        const deferred = img.getAttribute('data-fb-src');
        if (deferred) {
          img.setAttribute('src', deferred);
          img.removeAttribute('data-fb-src');
        }
        img.decoding = 'async';
      } else {
        const src = img.getAttribute('src');
        if (src) {
          img.setAttribute('data-fb-src', src);
          img.removeAttribute('src');
        }
        img.loading = 'lazy';
        img.decoding = 'async';
      }
    });
  }

  // Build double-sided flipbook leaves directly from the authentic publication pages
  function buildFlipbook() {
    if (flipbookBuilt) return;
    const sourcePages = Array.from(scrollSection.querySelectorAll('.page'));
    const leavesHost = document.getElementById('book-leaves');
    const scrubber = document.getElementById('flipbook-range');
    if (!leavesHost || sourcePages.length === 0) return;

    totalPages = sourcePages.length;
    document.querySelectorAll('[data-page-count]').forEach((el) => {
      el.textContent = `${totalPages} ${totalPages === 1 ? 'Page' : 'Pages'}`;
    });
    // Physical leaves: front of Leaf 0 is Cover (page 0), back of Leaf 0 is page 1 (folio 02), etc.
    totalLeaves = Math.ceil(totalPages / 2);
    leavesHost.innerHTML = '';
    leafEls = [];

    for (let i = 0; i < totalLeaves; i++) {
      const leaf = document.createElement('div');
      leaf.className = 'book-leaf';
      leaf.dataset.leaf = String(i);

      // Front face (right page when unflipped)
      const front = document.createElement('div');
      front.className = 'book-face book-face--front';
      front.setAttribute('role', 'button');
      front.setAttribute('tabindex', '-1');
      front.setAttribute('aria-label', 'Turn to next page');
      const frontSource = sourcePages[i * 2];
      if (frontSource) {
        const clone = frontSource.cloneNode(true);
        sanitizeClonedSvgIds(clone, `fb-f${i}-`);
        hydrateLeafImages(clone, false);
        front.appendChild(clone);
      }
      const frontShade = document.createElement('div');
      frontShade.className = 'turn-shade';
      front.appendChild(frontShade);
      front.addEventListener('click', () => {
        if (i === currentLeaf) nextSpread();
      });

      // Back face (left page once flipped)
      const back = document.createElement('div');
      back.className = 'book-face book-face--back';
      back.setAttribute('role', 'button');
      back.setAttribute('tabindex', '-1');
      back.setAttribute('aria-label', 'Turn to previous page');
      const backSource = sourcePages[i * 2 + 1];
      if (backSource) {
        const clone = backSource.cloneNode(true);
        sanitizeClonedSvgIds(clone, `fb-b${i}-`);
        hydrateLeafImages(clone, false);
        back.appendChild(clone);
      } else {
        const endpaper = document.createElement('div');
        endpaper.className = 'book-back-cover';
        endpaper.innerHTML =
          '<p class="book-back-cover__mark">Nur Yadi</p>' +
          '<p class="book-back-cover__sub">Standard Operating Procedure · 2027</p>';
        back.appendChild(endpaper);
      }
      const backShade = document.createElement('div');
      backShade.className = 'turn-shade';
      back.appendChild(backShade);
      back.addEventListener('click', () => {
        if (i === currentLeaf - 1) prevSpread();
      });

      leaf.appendChild(front);
      leaf.appendChild(back);
      leavesHost.appendChild(leaf);
      leafEls.push(leaf);
    }

    if (scrubber) {
      scrubber.min = '0';
      scrubber.max = String(totalLeaves);
      scrubber.value = String(currentLeaf);
    }

    flipbookBuilt = true;
    updateFlipbookVisuals(true);
  }

  function ensureFlipbookBuilt() {
    if (!flipbookBuilt) buildFlipbook();
  }

  function teardownFlipbook() {
    clearTimeout(flipTimer);
    flipTimer = null;
    isTurning = false;
    const rig = document.getElementById('book-rig');
    rig?.classList.remove('is-flipping-forward', 'is-flipping-back');
    const leavesHost = document.getElementById('book-leaves');
    if (leavesHost) {
      leavesHost.querySelectorAll('img').forEach((img) => {
        img.removeAttribute('src');
        img.removeAttribute('data-fb-src');
      });
      leavesHost.innerHTML = '';
    }
    leafEls = [];
    flipbookBuilt = false;
  }

  function teardownOverview() {
    const host = document.getElementById('overview-stream');
    if (host) {
      host.querySelectorAll('img').forEach((img) => {
        img.removeAttribute('src');
      });
      host.innerHTML = '';
    }
    overviewBuilt = false;
  }

  // Avoid duplicate SVG <marker> IDs when cloning pages from the scroll view
  function sanitizeClonedSvgIds(root, prefix) {
    const idMap = new Map();
    root.querySelectorAll('svg [id]').forEach((el) => {
      const oldId = el.getAttribute('id');
      const newId = prefix + oldId;
      idMap.set(oldId, newId);
      el.setAttribute('id', newId);
    });
    if (idMap.size === 0) return;
    root.querySelectorAll('svg [marker-end], svg [marker-start], svg [fill], svg [clip-path]').forEach((el) => {
      ['marker-end', 'marker-start', 'fill', 'clip-path'].forEach((attr) => {
        const val = el.getAttribute(attr);
        if (!val) return;
        idMap.forEach((newId, oldId) => {
          if (val.includes(`#${oldId}`)) {
            el.setAttribute(attr, val.replaceAll(`#${oldId}`, `#${newId}`));
          }
        });
      });
    });
  }

  function updateFlipbookVisuals(immediate = false) {
    const rig = document.getElementById('book-rig');
    const status = document.getElementById('flipbook-status');
    const scrubber = document.getElementById('flipbook-range');
    const prevBtn = document.getElementById('flipbook-prev');
    const nextBtn = document.getElementById('flipbook-next');
    const edgePrev = document.getElementById('edge-prev');
    const edgeNext = document.getElementById('edge-next');

    if (!rig) return;

    // Book open/closed centering
    rig.classList.remove('is-cover-front', 'is-cover-back', 'is-open');
    if (currentLeaf === 0) {
      rig.classList.add('is-cover-front');
    } else if (currentLeaf >= totalLeaves) {
      rig.classList.add('is-cover-back');
    } else {
      rig.classList.add('is-open');
    }

    // Dynamic realistic fore-edge stacked paper thickness (in mm)
    const maxThicknessMm = 6.5;
    const leftThickness = (currentLeaf / Math.max(totalLeaves, 1)) * maxThicknessMm;
    const rightThickness = ((totalLeaves - currentLeaf) / Math.max(totalLeaves, 1)) * maxThicknessMm;
    rig.style.setProperty('--stack-left', `${leftThickness.toFixed(2)}mm`);
    rig.style.setProperty('--stack-right', `${rightThickness.toFixed(2)}mm`);

    // Update each leaf's 3D angle, z-index, and render culling
    leafEls.forEach((leaf, idx) => {
      const flipped = idx < currentLeaf;
      const distance = Math.min(Math.abs(idx - currentLeaf), Math.abs(idx - (currentLeaf - 1)));

      if (immediate) {
        leaf.style.transitionDuration = '0ms';
      } else {
        leaf.style.transitionDuration = '';
      }

      const isFar = distance > 2;
      leaf.classList.toggle('is-flipped', flipped);
      leaf.classList.toggle('is-far', isFar);
      hydrateLeafImages(leaf, !isFar);

      // Proper physical stacking order
      if (flipped) {
        leaf.style.zIndex = String(10 + idx);
      } else {
        leaf.style.zIndex = String(10 + (totalLeaves - idx));
      }
    });

    if (immediate) {
      // Force reflow once before restoring transition duration
      void rig.offsetWidth;
      leafEls.forEach((leaf) => {
        leaf.style.transitionDuration = '';
      });
    }

    // Status label
    if (status) {
      if (currentLeaf === 0) {
        status.innerHTML = `Cover <span>01 of ${totalPages}</span>`;
      } else if (currentLeaf >= totalLeaves) {
        status.innerHTML = `Back Cover <span>${totalPages} pages</span>`;
      } else {
        const leftPage = String(currentLeaf * 2).padStart(2, '0');
        const rightNum = currentLeaf * 2 + 1;
        const rightLabel = rightNum <= totalPages ? String(rightNum).padStart(2, '0') : 'End';
        status.innerHTML = `${leftPage}–${rightLabel} <span>of ${totalPages}</span>`;
      }
    }

    if (scrubber) scrubber.value = String(currentLeaf);

    const atStart = currentLeaf <= 0;
    const atEnd = currentLeaf >= totalLeaves;
    if (prevBtn) prevBtn.disabled = atStart;
    if (edgePrev) edgePrev.disabled = atStart;
    if (nextBtn) nextBtn.disabled = atEnd;
    if (edgeNext) edgeNext.disabled = atEnd;

    // Highlight active chapter link
    const chaptersBar = document.querySelector('.flipbook-chapters');
    let activeChapterBtn = null;
    document.querySelectorAll('.flipbook-chapter-btn').forEach((btn) => {
      const target = Number(btn.dataset.targetLeaf);
      let isCurrent = false;
      const idx = CHAPTER_STOPS.findIndex((s) => s.leaf === target);
      if (idx !== -1) {
        const nextStop = CHAPTER_STOPS[idx + 1];
        isCurrent = nextStop
          ? currentLeaf >= target && currentLeaf < nextStop.leaf
          : currentLeaf >= target;
      }
      btn.classList.toggle('is-active', isCurrent);
      if (isCurrent) activeChapterBtn = btn;
    });

    if (chaptersBar && activeChapterBtn && chaptersBar.scrollWidth > chaptersBar.clientWidth + 4) {
      const targetLeft =
        activeChapterBtn.offsetLeft -
        (chaptersBar.clientWidth - activeChapterBtn.offsetWidth) / 2;
      chaptersBar.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: immediate || prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  }

  function animateTurn(targetLeaf, direction) {
    const rig = document.getElementById('book-rig');
    if (!rig) return;

    const clamped = Math.max(0, Math.min(totalLeaves, targetLeaf));
    if (clamped === currentLeaf) return;

    const turningIndex = direction === 'forward' ? currentLeaf : currentLeaf - 1;
    const turningLeaf = leafEls[turningIndex];

    // Raise turning leaf cleanly above both stacks while animating
    if (turningLeaf) {
      turningLeaf.classList.remove('is-far');
      turningLeaf.classList.add('is-turning');
      turningLeaf.style.zIndex = '58';
    }

    isTurning = true;
    rig.classList.add(direction === 'forward' ? 'is-flipping-forward' : 'is-flipping-back');

    currentLeaf = clamped;
    updateFlipbookVisuals(false);

    if (turningLeaf) {
      turningLeaf.style.zIndex = '58';
    }

    clearTimeout(flipTimer);
    flipTimer = setTimeout(() => {
      isTurning = false;
      rig.classList.remove('is-flipping-forward', 'is-flipping-back');
      leafEls.forEach((leaf) => leaf.classList.remove('is-turning'));
      updateFlipbookVisuals(true);
    }, prefersReducedMotion ? 20 : 840);
  }

  function nextSpread() {
    if (isTurning || currentLeaf >= totalLeaves) return;
    animateTurn(currentLeaf + 1, 'forward');
  }

  function prevSpread() {
    if (isTurning || currentLeaf <= 0) return;
    animateTurn(currentLeaf - 1, 'back');
  }

  function goToLeaf(targetLeaf) {
    ensureFlipbookBuilt();
    const clamped = Math.max(0, Math.min(totalLeaves, targetLeaf));
    if (clamped === currentLeaf && !isTurning) return;

    clearTimeout(flipTimer);
    if (isTurning) {
      const rig = document.getElementById('book-rig');
      isTurning = false;
      rig?.classList.remove('is-flipping-forward', 'is-flipping-back');
      leafEls.forEach((leaf) => leaf.classList.remove('is-turning'));
    }

    const delta = Math.abs(clamped - currentLeaf);
    if (delta === 0) {
      updateFlipbookVisuals(true);
      return;
    }
    if (delta === 1) {
      animateTurn(clamped, clamped > currentLeaf ? 'forward' : 'back');
      return;
    }

    // Immediate clean jump with a tactile single final flip for multi-spread chapter jumps
    const direction = clamped > currentLeaf ? 'forward' : 'back';
    currentLeaf = direction === 'forward' ? clamped - 1 : clamped + 1;
    updateFlipbookVisuals(true);
    requestAnimationFrame(() => {
      animateTurn(clamped, direction);
    });
  }

  // Exact uniform scale keeping native 296mm x 210mm A5 spread crisp inside any viewport
  function scaleFlipbook() {
    const stage = document.getElementById('flipbook-stage');
    const scaler = document.getElementById('book-scaler');
    if (!stage || !scaler) return;

    const spreadNativeW = 296 * 3.7795275591; // ~1118.74px
    const spreadNativeH = 210 * 3.7795275591; // ~793.70px

    const stageW = stage.clientWidth;
    const isMobile = window.innerWidth <= 780;
    const horizontalPadding = isMobile ? 24 : 140;
    const availW = Math.max(260, stageW - horizontalPadding);
    const maxStageH = Math.max(300, window.innerHeight - (isMobile ? 250 : 230));

    const scale = Math.min(availW / spreadNativeW, maxStageH / spreadNativeH, 1.05);
    scaler.style.transform = `scale(${scale.toFixed(4)})`;
    stage.style.height = `${Math.ceil(spreadNativeH * scale + 28)}px`;
  }

  // Build zoomed-out vertical stack of every opened double-page spread on plaster
  function buildOverview() {
    if (overviewBuilt) return;
    const host = document.getElementById('overview-stream');
    if (!host) return;

    const coverEl = scrollSection.querySelector('.single');
    const spreadEls = Array.from(scrollSection.querySelectorAll('.spread'));
    host.innerHTML = '';

    // Front and back covers side by side in the top row, so row 0 matches leaf 0
    const backCoverEl = scrollSection.querySelector('.single.back-cover');
    const coverEls = [coverEl, backCoverEl].filter(Boolean);
    if (coverEls.length) {
      const row = document.createElement('div');
      row.className = 'overview-row';

      coverEls.forEach((el) => {
        const isBack = el === backCoverEl;

        const slot = document.createElement('button');
        slot.type = 'button';
        slot.className = 'overview-slot';
        slot.dataset.kind = 'cover';
        slot.setAttribute('aria-label', isBack
          ? 'Open back cover in Flipbook Edition'
          : 'Open cover in Flipbook Edition');

        const scaler = document.createElement('div');
        scaler.className = 'overview-scaler';

        const book = document.createElement('div');
        book.className = isBack
          ? 'overview-book overview-book--cover overview-book--back'
          : 'overview-book overview-book--cover';
        book.style.setProperty(isBack ? '--ov-left' : '--ov-right', '2mm');

        const clone = el.cloneNode(true);
        clone.classList.remove('single');
        sanitizeClonedSvgIds(clone, isBack ? 'ov-back-' : 'ov-cover-');
        book.appendChild(clone);

        if (!isBack) {
          const hinge = document.createElement('div');
          hinge.className = 'overview-hinge';
          book.appendChild(hinge);
        }

        scaler.appendChild(book);
        slot.appendChild(scaler);
        slot.addEventListener('click', () => {
          currentLeaf = isBack ? totalLeaves : 0;
          ensureFlipbookBuilt();
          updateFlipbookVisuals(true);
          selectEdition('flipbook', true);
        });
        row.appendChild(slot);
      });

      host.appendChild(row);

      // Flat spine (option C), shown under the two covers in Spread Overview only
      const spine = document.createElement('div');
      spine.className = 'overview-spine';
      spine.setAttribute('role', 'img');
      spine.setAttribute('aria-label', 'Book spine: S.O.P., Nur Yadi 2027');
      spine.innerHTML = '<div class="overview-spine__face">'
        + '<span class="overview-spine__title">S.O.P.</span>'
        + '<span class="overview-spine__end">Nur Yadi // 2027</span></div>';
      host.appendChild(spine);
    }

    // Each interior spread is shown as two single pages side by side
    spreadEls.forEach((spreadEl, idx) => {
      const leafIndex = idx + 1; // Spread 02-03 -> leaf 1, Spread 04-05 -> leaf 2, etc.
      const row = document.createElement('div');
      row.className = 'overview-row';

      const pages = Array.from(spreadEl.querySelectorAll('.page'));
      pages.forEach((pageEl, pIdx) => {
        const isLeftPage = pIdx === 0;
        const folio = String(leafIndex * 2 + pIdx).padStart(2, '0');

        const slot = document.createElement('button');
        slot.type = 'button';
        slot.className = 'overview-slot';
        slot.dataset.kind = 'page';
        slot.setAttribute('aria-label', `Open page ${folio} in Flipbook Edition`);

        const scaler = document.createElement('div');
        scaler.className = 'overview-scaler';

        const book = document.createElement('div');
        book.className = 'overview-book overview-book--cover overview-book--page'
          + (isLeftPage ? ' overview-book--page-left' : '');

        const clone = pageEl.cloneNode(true);
        sanitizeClonedSvgIds(clone, `ov-s${idx}-p${pIdx}-`);
        optimizeClonedImages(clone);
        clone.querySelectorAll('button[data-index-folio]').forEach((ref) => {
          const span = document.createElement('span');
          span.className = 'index-ref';
          span.textContent = ref.textContent;
          ref.replaceWith(span);
        });
        book.appendChild(clone);

        scaler.appendChild(book);
        slot.appendChild(scaler);
        slot.addEventListener('click', () => {
          currentLeaf = Math.min(leafIndex, totalLeaves);
          ensureFlipbookBuilt();
          updateFlipbookVisuals(true);
          selectEdition('flipbook', true);
        });
        row.appendChild(slot);
      });

      host.appendChild(row);
    });

    overviewBuilt = true;
    scaleOverview();
  }

  function scaleOverview() {
    const host = document.getElementById('overview-stream');
    if (!host) return;

    const pxPerMm = 3.7795275591;
    const spreadNativeW = 296 * pxPerMm;
    const coverNativeW = 148 * pxPerMm;
    const nativeH = 210 * pxPerMm;

    const isMobile = window.innerWidth <= 780;
    const maxSpreadW = Math.min(
      window.innerWidth - (isMobile ? 48 : 140),
      isMobile ? 540 : 620
    );
    const scale = Math.max(0.24, Math.min(maxSpreadW / spreadNativeW, 0.56));

    host.style.setProperty('--ov-scale', scale.toFixed(4));

    host.querySelectorAll('.overview-slot').forEach((slot) => {
      const w = coverNativeW * scale;
      const h = nativeH * scale;
      slot.style.width = `${Math.round(w)}px`;
      slot.style.height = `${Math.round(h)}px`;

      const scaler = slot.querySelector('.overview-scaler');
      if (scaler) {
        scaler.style.transform = `scale(${scale.toFixed(4)})`;
      }
    });
  }

  // Switch active reading edition and smoothly scroll down to it
  function selectEdition(edition, shouldScroll = true) {
    if (edition === 'flipbook' || edition === 'overview') {
      activeEdition = edition;
    } else {
      activeEdition = 'scroll';
    }

    scrollSection.classList.toggle('is-active', activeEdition === 'scroll');
    flipbookSection.classList.toggle('is-active', activeEdition === 'flipbook');
    if (overviewSection) {
      overviewSection.classList.toggle('is-active', activeEdition === 'overview');
    }

    editionButtons.forEach((btn) => {
      const target = btn.dataset.selectEdition;
      const isActive = target === activeEdition;
      if (btn.classList.contains('edition-choice')) {
        btn.classList.toggle('is-selected', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      } else {
        btn.classList.toggle('is-active', isActive);
      }
    });

    const isCompactViewport = window.innerWidth <= 780;
    if (activeEdition !== 'flipbook') {
      clearTimeout(flipTimer);
      flipTimer = null;
      isTurning = false;
      if (isCompactViewport && flipbookBuilt) teardownFlipbook();
    }
    if (activeEdition !== 'overview' && isCompactViewport && overviewBuilt) {
      teardownOverview();
    }

    if (activeEdition === 'flipbook') {
      ensureFlipbookBuilt();
      requestAnimationFrame(() => {
        scaleFlipbook();
        if (shouldScroll) {
          const top = flipbookSection.getBoundingClientRect().top + window.scrollY;
          smoothScrollTo(top, 920);
        }
      });
    } else if (activeEdition === 'overview' && overviewSection) {
      buildOverview();
      requestAnimationFrame(() => {
        scaleOverview();
        if (shouldScroll) {
          const top = overviewSection.getBoundingClientRect().top + window.scrollY;
          smoothScrollTo(top, 920);
        }
      });
    } else if (shouldScroll) {
      const top = scrollSection.getBoundingClientRect().top + window.scrollY;
      smoothScrollTo(top, 920);
    }
  }

  // Populate resting front cover + hover-activated animated previews inside the hero collage
  function buildHeroPreviews() {
    const coverEl = scrollSection.querySelector('.single');
    const spreadEls = Array.from(scrollSection.querySelectorAll('.spread'));

    // Resting frame 01: exact front cover edge-to-edge
    const staticScrollHost = document.getElementById('static-preview-scroll');
    if (staticScrollHost && coverEl) {
      const covClone = coverEl.cloneNode(true);
      covClone.classList.remove('single');
      covClone.classList.add('static-cover-page');
      sanitizeClonedSvgIds(covClone, 'st-cov-');
      covClone.querySelectorAll('img').forEach((img) => {
        img.loading = 'eager';
        img.decoding = 'async';
      });
      staticScrollHost.innerHTML = '';
      staticScrollHost.appendChild(covClone);
    }

    // 01 hover animation: Scroll Edition vertical stream (cover + Contents + About + Front Desk)
    const scrollCanvas = document.getElementById('preview-canvas-scroll');
    if (scrollCanvas && spreadEls.length > 0) {
      const col = document.createElement('div');
      col.className = 'mini-scroll-col';

      if (coverEl) {
        const cov = coverEl.cloneNode(true);
        cov.classList.remove('single');
        cov.classList.add('mini-cover');
        sanitizeClonedSvgIds(cov, 'pv-sc-cov-');
        col.appendChild(cov);
      }

      spreadEls.slice(0, 3).forEach((sp, i) => {
        const wrap = document.createElement('div');
        wrap.className = 'mini-spread';
        sp.querySelectorAll('.page').forEach((p, pIdx) => {
          const clone = p.cloneNode(true);
          sanitizeClonedSvgIds(clone, `pv-sc-${i}-${pIdx}-`);
          wrap.appendChild(clone);
        });
        col.appendChild(wrap);
      });

      optimizeClonedImages(col);
      scrollCanvas.innerHTML = '';
      scrollCanvas.appendChild(col);
    }

    // 02 hover animation: Flipbook Edition open spread on marble with two turning 3D leaves
    const flipCanvas = document.getElementById('preview-canvas-flipbook');
    if (flipCanvas && spreadEls.length > 0) {
      const wrap = document.createElement('div');
      wrap.className = 'mini-flip-wrap';

      const book = document.createElement('div');
      book.className = 'mini-flip-book';

      const s0 = Array.from(spreadEls[0].querySelectorAll('.page')); // 02, 03
      const s1 = spreadEls[1] ? Array.from(spreadEls[1].querySelectorAll('.page')) : s0; // 04, 05
      const s2 = spreadEls[2] ? Array.from(spreadEls[2].querySelectorAll('.page')) : s1; // 06, 07

      // Base left (02) and base right (07)
      if (s0[0]) {
        const left = s0[0].cloneNode(true);
        sanitizeClonedSvgIds(left, 'pv-fb-base-l-');
        book.appendChild(left);
      }
      if (s2[1]) {
        const right = s2[1].cloneNode(true);
        sanitizeClonedSvgIds(right, 'pv-fb-base-r-');
        book.appendChild(right);
      }

      // Turning leaf 1 (front: 03, back: 04)
      if (s0[1] && s1[0]) {
        const leaf1 = document.createElement('div');
        leaf1.className = 'mini-flip-leaf mini-flip-leaf--1';

        const f1 = document.createElement('div');
        f1.className = 'mini-flip-face mini-flip-face--front';
        const f1p = s0[1].cloneNode(true);
        sanitizeClonedSvgIds(f1p, 'pv-fb-l1f-');
        f1.appendChild(f1p);

        const b1 = document.createElement('div');
        b1.className = 'mini-flip-face mini-flip-face--back';
        const b1p = s1[0].cloneNode(true);
        sanitizeClonedSvgIds(b1p, 'pv-fb-l1b-');
        b1.appendChild(b1p);

        leaf1.appendChild(f1);
        leaf1.appendChild(b1);
        book.appendChild(leaf1);
      }

      // Turning leaf 2 (front: 05, back: 06)
      if (s1[1] && s2[0]) {
        const leaf2 = document.createElement('div');
        leaf2.className = 'mini-flip-leaf mini-flip-leaf--2';

        const f2 = document.createElement('div');
        f2.className = 'mini-flip-face mini-flip-face--front';
        const f2p = s1[1].cloneNode(true);
        sanitizeClonedSvgIds(f2p, 'pv-fb-l2f-');
        f2.appendChild(f2p);

        const b2 = document.createElement('div');
        b2.className = 'mini-flip-face mini-flip-face--back';
        const b2p = s2[0].cloneNode(true);
        sanitizeClonedSvgIds(b2p, 'pv-fb-l2b-');
        b2.appendChild(b2p);

        leaf2.appendChild(f2);
        leaf2.appendChild(b2);
        book.appendChild(leaf2);
      }

      const gutter = document.createElement('div');
      gutter.className = 'mini-flip-gutter';
      book.appendChild(gutter);

      wrap.appendChild(book);
      optimizeClonedImages(wrap);
      flipCanvas.innerHTML = '';
      flipCanvas.appendChild(wrap);
    }

    // 03 hover animation: Spread Overview full vertical outlay gliding on limewash plaster
    const ovCanvas = document.getElementById('preview-canvas-overview');
    if (ovCanvas && spreadEls.length > 0) {
      const col = document.createElement('div');
      col.className = 'mini-overview-col';

      if (coverEl) {
        const cov = coverEl.cloneNode(true);
        cov.classList.remove('single');
        cov.classList.add('mini-ov-cover');
        sanitizeClonedSvgIds(cov, 'pv-ov-cov-');
        col.appendChild(cov);
      }

      const sampleIndices = [0, 1, 2, 7, 8, 9].filter((idx) => idx < spreadEls.length);
      sampleIndices.forEach((idx) => {
        const sp = document.createElement('div');
        sp.className = 'mini-ov-spread';
        spreadEls[idx].querySelectorAll('.page').forEach((p, pIdx) => {
          const clone = p.cloneNode(true);
          sanitizeClonedSvgIds(clone, `pv-ov-${idx}-${pIdx}-`);
          sp.appendChild(clone);
        });
        col.appendChild(sp);
      });

      optimizeClonedImages(col);
      ovCanvas.innerHTML = '';
      ovCanvas.appendChild(col);
    }
  }

  // Event bindings
  const heroCollage = document.querySelector('.hero-collage');
  const scrollPreviewCard = document.querySelector('.collage-preview--scroll');
  const flipPreviewCard = document.querySelector('.collage-preview--flipbook');
  const scrollPreviewCanvas = document.getElementById('preview-canvas-scroll');
  const overviewPreviewCanvas = document.getElementById('preview-canvas-overview');
  const mobileHeroQuery = window.matchMedia('(max-width: 640px)');

  const syncMobilePreviewHost = () => {
    const targetCard = mobileHeroQuery.matches ? flipPreviewCard : scrollPreviewCard;
    if (!targetCard) return;
    if (scrollPreviewCanvas && scrollPreviewCanvas.parentElement !== targetCard) {
      targetCard.appendChild(scrollPreviewCanvas);
    }
    if (overviewPreviewCanvas && overviewPreviewCanvas.parentElement !== targetCard) {
      targetCard.appendChild(overviewPreviewCanvas);
    }
  };
  syncMobilePreviewHost();
  mobileHeroQuery.addEventListener?.('change', () => {
    syncMobilePreviewHost();
    setSpotlight(null);
  });

  const setSpotlight = (target) => {
    if (!heroCollage) return;
    scrollPreviewCard?.classList.remove('is-spotlight', 'is-mode-scroll', 'is-mode-overview');
    flipPreviewCard?.classList.remove('is-spotlight', 'is-mode-scroll', 'is-mode-overview');

    if (!target) {
      heroCollage.classList.remove('has-hover');
      heroCollage.removeAttribute('data-spotlight');
      return;
    }

    heroCollage.classList.add('has-hover');
    heroCollage.dataset.spotlight = target;

    if (mobileHeroQuery.matches) {
      if (target === 'flipbook') {
        flipPreviewCard?.classList.add('is-spotlight');
      } else if (target === 'overview') {
        flipPreviewCard?.classList.add('is-spotlight', 'is-mode-overview');
      } else {
        flipPreviewCard?.classList.add('is-spotlight', 'is-mode-scroll');
      }
      return;
    }

    if (target === 'flipbook') {
      flipPreviewCard?.classList.add('is-spotlight');
    } else if (target === 'overview') {
      scrollPreviewCard?.classList.add('is-spotlight', 'is-mode-overview');
    } else {
      scrollPreviewCard?.classList.add('is-spotlight', 'is-mode-scroll');
    }
  };

  editionButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectEdition(btn.dataset.selectEdition, true);
    });
    if (btn.classList.contains('edition-choice')) {
      const target = btn.dataset.selectEdition;
      btn.addEventListener('mouseenter', () => setSpotlight(target));
      btn.addEventListener('focus', () => setSpotlight(target));
      btn.addEventListener('mouseleave', () => setSpotlight(null));
      btn.addEventListener('blur', () => setSpotlight(null));
    }
  });

  document.querySelectorAll('[data-preview-edition]').forEach((previewBtn) => {
    const target = previewBtn.dataset.previewEdition;
    previewBtn.addEventListener('click', () => selectEdition(target, true));
    previewBtn.addEventListener('mouseenter', () => setSpotlight(target));
    previewBtn.addEventListener('focus', () => setSpotlight(target));
    previewBtn.addEventListener('mouseleave', () => setSpotlight(null));
    previewBtn.addEventListener('blur', () => setSpotlight(null));
  });

  scrollTopButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      smoothScrollTo(0, 820);
    });
  });

  printButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelector('[data-printing-open="export"]')?.click();
    });
  });

  // ---------- Chapter menu overlay: full-screen frosted navigation built from the Contents list ----------
  const menuRoot = document.querySelector('[data-reader-menu]');
  const menuToggle = menuRoot?.querySelector('.reader-menu__toggle');
  const menuOpenButtons = document.querySelectorAll('[data-menu-open]');
  const menuOverlay = document.querySelector('[data-reader-menu-overlay]');
  const menuCloseBtn = menuOverlay?.querySelector('[data-menu-close]');
  const menuList = menuOverlay?.querySelector('[data-chapter-list]');
  let lastMenuTrigger = menuToggle || null;

  // Each thumbnail is the chapter's own intro page image
  const chapterThumbs = {
    About: '../assets/illustrations/nur-yadi-floor-plan-01-transparent.png',
    I: '../assets/illustrations/nur-yadi-employee-standards-watercolour-01.png',
    II: '../assets/illustrations/nur-yadi-front-desk-watercolour-01.png',
    III: '../assets/illustrations/inventory-management-watercolour-01-cutout.png',
    IV: '../assets/illustrations/nur-yadi-cash-management-watercolour-01.png',
    V: '../assets/illustrations/nur-yadi-therapist-standards-watercolour-01.png',
    VI: '../assets/illustrations/nur-yadi-menu-services-01.jpeg',
  };

  function setChapterMenu(open) {
    if (!menuOverlay) return;
    menuRoot?.classList.toggle('is-open', open);
    menuOverlay.classList.toggle('is-open', open);
    document.body.classList.toggle('is-menu-open', open);
    menuOpenButtons.forEach((btn) => btn.setAttribute('aria-expanded', String(open)));
    menuOverlay.inert = !open;
    if (open) {
      menuCloseBtn?.focus({ preventScroll: true });
    }
  }

  function closeChapterMenu() {
    setChapterMenu(false);
  }

  function findPageSection(folioNum) {
    const want = String(folioNum).padStart(2, '0');
    return Array.from(scrollSection.querySelectorAll('section.page'))
      .find((s) => s.querySelector('p.folio')?.textContent.trim() === want) || null;
  }

  function goToChapter(folioNum) {
    closeChapterMenu();
    const leaf = Math.floor(folioNum / 2); // even folio = left page; flipbook leaf k shows folios 2k / 2k+1
    const headerOffset = (stickyBar?.offsetHeight || 48) + 12;
    const slow = 1800;

    if (activeEdition === 'flipbook') {
      const top = flipbookSection.getBoundingClientRect().top + window.scrollY;
      const inView = Math.abs(window.scrollY - top) < window.innerHeight * 0.5;
      if (inView) {
        goToLeaf(leaf);
      } else {
        smoothScrollTo(top - headerOffset, slow);
        setTimeout(() => goToLeaf(leaf), slow + 120);
      }
      return;
    }

    if (activeEdition === 'overview' && overviewSection) {
      buildOverview();
      const slot = document.getElementById('overview-stream')?.children[leaf];
      if (slot) {
        const top = slot.getBoundingClientRect().top + window.scrollY;
        smoothScrollTo(top - headerOffset, slow);
      }
      return;
    }

    const page = findPageSection(folioNum);
    const target = page?.closest('.spread') || page;
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY;
    smoothScrollTo(top - headerOffset, slow);
  }

  function buildChapterMenu() {
    if (!menuList || !scrollSection) return;
    menuList.innerHTML = '';
    let chapterNo = 0;
    // Each Contents group (About, Section 1, Section 2) is separated by a thin line
    scrollSection.querySelectorAll('.toc').forEach((group, groupIdx) => {
      if (group.classList.contains('chap') && groupIdx > 1) {
        const divider = document.createElement('li');
        divider.className = 'reader-menu__divider';
        divider.setAttribute('aria-hidden', 'true');
        menuList.appendChild(divider);
      }
      group.querySelectorAll('li').forEach((li) => {
        const rn = li.querySelector('.rn')?.textContent.trim() ?? '';
        const tt = li.querySelector('.tt')?.textContent.trim() ?? '';
        const pg = parseInt(li.querySelector('.pg')?.textContent ?? '', 10);
        if (Number.isNaN(pg)) return;
        const thumbKey = rn || 'About';
        const index = rn ? chapterNo++ : -1;

        const item = document.createElement('li');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'reader-menu__item';

        const thumbSrc = chapterThumbs[thumbKey];
        if (thumbSrc) {
          const thumb = document.createElement('span');
          thumb.className = 'reader-menu__thumb';
          thumb.setAttribute('aria-hidden', 'true');
          const img = document.createElement('img');
          img.src = thumbSrc;
          img.alt = '';
          img.loading = 'lazy';
          thumb.appendChild(img);
          btn.appendChild(thumb);
        }

        const textWrap = document.createElement('span');
        textWrap.className = 'reader-menu__text';
        const t = document.createElement('span');
        t.className = 'reader-menu__tt';
        const tRoman = document.createElement('span');
        tRoman.className = 'reader-menu__tt-roman';
        tRoman.textContent = tt;
        const tItalic = document.createElement('span');
        tItalic.className = 'reader-menu__tt-italic';
        tItalic.setAttribute('aria-hidden', 'true');
        tItalic.textContent = tt;
        t.append(tRoman, tItalic);
        const meta = document.createElement('span');
        meta.className = 'reader-menu__meta';
        const ch = document.createElement('span');
        ch.className = 'reader-menu__ch';
        ch.textContent = `Chapter ${index + 1}`;
        const pgEl = document.createElement('span');
        pgEl.className = 'reader-menu__pg';
        pgEl.textContent = String(pg).padStart(2, '0');
        meta.append(...(index >= 0 ? [ch] : []), pgEl);
        textWrap.append(t, meta);
        btn.appendChild(textWrap);

        btn.addEventListener('click', () => goToChapter(pg));
        item.appendChild(btn);
        menuList.appendChild(item);
      });
    });
  }

  menuOpenButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      lastMenuTrigger = btn;
      setChapterMenu(!menuOverlay?.classList.contains('is-open'));
    });
  });
  menuCloseBtn?.addEventListener('click', closeChapterMenu);
  menuOverlay?.addEventListener('click', (e) => {
    if (e.target === menuOverlay || e.target.classList.contains('reader-menu-overlay__main')) {
      closeChapterMenu();
    }
  });
  menuOverlay?.querySelectorAll('[data-menu-dismiss]').forEach((el) => {
    el.addEventListener('click', closeChapterMenu);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuOverlay?.classList.contains('is-open')) {
      closeChapterMenu();
      lastMenuTrigger?.focus({ preventScroll: true });
    }
  });
  setChapterMenu(false);
  buildChapterMenu();

  document.getElementById('flipbook-prev')?.addEventListener('click', prevSpread);
  document.getElementById('flipbook-next')?.addEventListener('click', nextSpread);
  document.getElementById('edge-prev')?.addEventListener('click', prevSpread);
  document.getElementById('edge-next')?.addEventListener('click', nextSpread);

  document.getElementById('flipbook-range')?.addEventListener('input', (e) => {
    const val = Number(e.target.value);
    if (!Number.isNaN(val) && val !== currentLeaf) {
      currentLeaf = val;
      updateFlipbookVisuals(true);
    }
  });

  document.querySelectorAll('.flipbook-chapter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = Number(btn.dataset.targetLeaf);
      if (!Number.isNaN(target)) goToLeaf(target);
    });
  });

  // Keyboard navigation when viewing Flipbook Edition
  document.addEventListener('keydown', (e) => {
    if (activeEdition !== 'flipbook') return;
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextSpread();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevSpread();
    }
  });

  // Touch swipe support on flipbook stage
  const stageEl = document.getElementById('flipbook-stage');
  if (stageEl) {
    let startX = null;
    stageEl.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length === 1) startX = e.touches[0].clientX;
      },
      { passive: true }
    );
    stageEl.addEventListener(
      'touchend',
      (e) => {
        if (startX === null || e.changedTouches.length === 0) return;
        const dx = e.changedTouches[0].clientX - startX;
        startX = null;
        if (dx < -44) nextSpread();
        else if (dx > 44) prevSpread();
      },
      { passive: true }
    );
  }

  // Reveal quiet sticky top bar only after scrolling past the hero selector
  if (hero && stickyBar && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          stickyBar.classList.toggle('is-visible', !entry.isIntersecting);
        });
      },
      { threshold: 0.14 }
    );
    observer.observe(hero);
  }

  // Position faint horizontal connecting lines strictly between Treatment Steps circles
  function layoutTreatmentSteps(scope = document) {
    scope.querySelectorAll('.tsteps').forEach((list) => {
      const listRect = list.getBoundingClientRect();
      if (!listRect.width || !list.offsetWidth) return;
      const scale = list.offsetWidth / listRect.width;
      const circles = Array.from(list.querySelectorAll('.tsteps__n'));
      list.querySelectorAll('.tsteps__line').forEach((el) => el.remove());
      if (circles.length < 2) return;
      const gap = list.offsetWidth * (3.8 / 111); // ~3.8mm clear gap around each circle

      for (let i = 0; i < circles.length - 1; i++) {
        const a = circles[i].getBoundingClientRect();
        const b = circles[i + 1].getBoundingClientRect();
        const startX = (a.right - listRect.left) * scale + gap;
        const endX = (b.left - listRect.left) * scale - gap;
        const centerY = ((a.top + a.bottom) / 2 - listRect.top) * scale;
        if (endX <= startX) continue;
        const line = document.createElement('span');
        line.className = 'tsteps__line';
        line.setAttribute('aria-hidden', 'true');
        line.style.left = `${startX.toFixed(2)}px`;
        line.style.width = `${(endX - startX).toFixed(2)}px`;
        line.style.top = `${centerY.toFixed(2)}px`;
        list.appendChild(line);
      }
    });
  }

  // Responsive resizing
  window.addEventListener('resize', () => {
    if (activeEdition === 'flipbook') scaleFlipbook();
    if (activeEdition === 'overview') scaleOverview();
  });

  // Index page references work in scroll and flipbook editions. A range opens its first page.
  document.addEventListener('click', (event) => {
    const ref = event.target.closest?.('button[data-index-folio]');
    if (!ref) return;
    const folio = Number(ref.dataset.indexFolio);
    if (!Number.isInteger(folio) || !findPageSection(folio)) return;
    event.preventDefault();
    event.stopPropagation();
    goToChapter(folio);
  }, true);

  // Initialize
  initPageCount();
  layoutTreatmentSteps(scrollSection);
  buildHeroPreviews();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      layoutTreatmentSteps(document);
    });
  }
})();
