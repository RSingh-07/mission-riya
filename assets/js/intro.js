/* ==========================================================================
   intro.js — Riya Singh Portfolio
   Controls the full intro animation sequence:
     1. Procedurally fills the intro star-field SVG
     2. Runs the airlock-door opening, UFO descent, beam, girl reveal,
        and name-plate animation
     3. Fades the overlay out once the sequence completes (or on skip)
   ========================================================================== */

(function initIntro() {

  /* ---------- Intro star-field ---------- */
  // Separate from the ambient background — this fills the full-screen
  // #stars-svg inside the intro overlay.
  const starfield = document.getElementById('starfield');
  if (!starfield) return;

  for (let i = 0; i < 140; i++) {
    const c   = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    const x   = Math.random() * 800;
    const y   = Math.random() * 520;
    const r   = Math.random() * 1.3 + 0.3;
    const op  = Math.random() * 0.6 + 0.2;
    const dur = (Math.random() * 3 + 2).toFixed(1);

    c.setAttribute('cx', x);  c.setAttribute('cy', y);
    c.setAttribute('r',  r);  c.setAttribute('fill', '#fff');
    c.setAttribute('opacity', op);
    c.innerHTML = `<animate attributeName="opacity" values="${op};0.1;${op}" dur="${dur}s" repeatCount="indefinite"/>`;
    starfield.appendChild(c);
  }

  /* ---------- Element references ---------- */
  let skipped = false;

  const doorLeft       = document.getElementById('doorLeft');
  const doorRight      = document.getElementById('doorRight');
  const doorGlowCircle = document.getElementById('doorGlowCircle');
  const ufoGroup       = document.getElementById('ufoGroup');
  const beam           = document.getElementById('beam');
  const girlGroup      = document.getElementById('girlGroup');
  const nameReveal     = document.getElementById('nameReveal');
  const skipBtn        = document.getElementById('skipBtn');

  /* ---------- Easing helpers ---------- */

  /**
   * Tweens SVG element attributes (or opacity) using a cubic ease-out curve.
   * @param {Element} el        - Target SVG element
   * @param {Object}  attrs     - Map of attribute/style key → target numeric value
   * @param {number}  duration  - Duration in ms
   * @param {Function} [cb]     - Optional callback on completion
   */
  function ease(el, attrs, duration, cb) {
    const start   = performance.now();
    const initial = {};

    Object.keys(attrs).forEach(k => {
      initial[k] = parseFloat(getComputedStyle(el).getPropertyValue(k))
                || parseFloat(el.getAttribute(k))
                || 0;
    });

    function frame(now) {
      if (skipped) return;
      const t = Math.min((now - start) / duration, 1);
      const e = 1 - Math.pow(1 - t, 3); // cubic ease-out

      Object.keys(attrs).forEach(k => {
        const val = initial[k] + (attrs[k] - initial[k]) * e;
        if (k === 'opacity') el.style.opacity = val;
        else el.setAttribute(k, val);
      });

      if (t < 1) requestAnimationFrame(frame);
      else if (cb) cb();
    }
    requestAnimationFrame(frame);
  }

  /**
   * Horizontally slides an SVG group element via its transform attribute.
   * @param {Element} el       - Target SVG <g> element
   * @param {number}  fromX    - Starting X translation
   * @param {number}  toX      - Ending X translation
   * @param {number}  duration - Duration in ms
   */
  function slideDoor(el, fromX, toX, duration) {
    const start = performance.now();

    function frame(now) {
      if (skipped) return;
      const t = Math.min((now - start) / duration, 1);
      const e = 1 - Math.pow(1 - t, 3); // cubic ease-out
      const x = fromX + (toX - fromX) * e;
      el.setAttribute('transform', `translate(${x},0)`);
      if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ---------- Finalise intro ---------- */
  /**
   * Removes the intro-active class, adds intro-done (reveals nav),
   * and fades out the overlay element.
   */
  function finishIntro() {
    document.body.classList.remove('intro-active');
    document.body.classList.add('intro-done');
    const overlay = document.getElementById('intro-overlay');
    overlay.style.transition = 'opacity 0.7s ease';
    overlay.style.opacity    = '0';
    setTimeout(() => { overlay.style.display = 'none'; }, 750);
  }

  /* ---------- Animation sequence ---------- */
  function runSequence() {

    // Step 1 — Airlock doors slide apart; glow circle expands
    setTimeout(() => {
      if (skipped) return;
      slideDoor(doorLeft,  0,    -400, 900);
      slideDoor(doorRight, 400,   800, 900);
      ease(doorGlowCircle, { r: 260, opacity: 0.9 }, 1000);
    }, 400);

    // Step 2 — Glow fades
    setTimeout(() => {
      if (skipped) return;
      ease(doorGlowCircle, { opacity: 0 }, 600);
    }, 1500);

    // Step 3 — UFO scales up from a small speck
    setTimeout(() => {
      if (skipped) return;
      ufoGroup.style.opacity = 1;
      let s = 0.2;
      const start = performance.now();
      function grow(now) {
        if (skipped) return;
        const t = Math.min((now - start) / 900, 1);
        const e = 1 - Math.pow(1 - t, 3);
        s = 0.2 + e * 0.8;
        ufoGroup.setAttribute('transform', `translate(400,260) scale(${s})`);
        if (t < 1) requestAnimationFrame(grow);
      }
      requestAnimationFrame(grow);
    }, 1400);

    // Step 4 — Tractor beam appears
    setTimeout(() => {
      if (skipped) return;
      beam.style.opacity = 0.45;
    }, 2400);

    // Step 5 — Girl character descends on the beam
    setTimeout(() => {
      if (skipped) return;
      girlGroup.style.opacity = 1;
      let y = 260;
      const start = performance.now();
      function descend(now) {
        if (skipped) return;
        const t = Math.min((now - start) / 1200, 1);
        const e = t * t * (3 - 2 * t); // smoothstep
        y = 260 + e * 70;
        girlGroup.setAttribute('transform', `translate(400,${y}) scale(0.7)`);
        if (t < 1) requestAnimationFrame(descend);
      }
      requestAnimationFrame(descend);
    }, 2600);

    // Step 6 — Beam fades; UFO dims
    setTimeout(() => {
      if (skipped) return;
      beam.style.opacity = 0;
      ease(ufoGroup, { opacity: 0.15 }, 800);
    }, 3900);

    // Step 7 — Name plate appears; skip button disappears
    setTimeout(() => {
      if (skipped) return;
      nameReveal.style.opacity = 1;
      skipBtn.style.opacity    = 0;
    }, 4300);

    // Step 8 — Auto-finish
    setTimeout(() => {
      if (skipped) return;
      finishIntro();
    }, 5800);
  }

  /* ---------- Skip button ---------- */
  skipBtn.addEventListener('click', () => {
    skipped = true;
    finishIntro();
  });

  /* ---------- Kick off the sequence ---------- */
  runSequence();

})();
