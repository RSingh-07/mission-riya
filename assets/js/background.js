/* ==========================================================================
   background.js — Riya Singh Portfolio
   Procedurally generates the ambient star-field and nebula blobs that
   sit behind all page content in a fixed SVG layer (#bg-field).
   ========================================================================== */

(function initBackground() {
  const bgSvg = document.getElementById('bg-svg');
  if (!bgSvg) return;

  /* ---------- Procedural star-field ---------- */
  // Spawn 90 circles of varying radii and opacities, each with an
  // SVG <animate> child that gently fades the star in and out.
  for (let i = 0; i < 90; i++) {
    const c   = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    const x   = Math.random() * 1600;
    const y   = Math.random() * 1200;
    const r   = Math.random() * 1.3 + 0.3;
    const op  = Math.random() * 0.5 + 0.15;
    const dur = (Math.random() * 4 + 2.5).toFixed(1);

    c.setAttribute('cx', x);
    c.setAttribute('cy', y);
    c.setAttribute('r',  r);
    c.setAttribute('fill',    '#fff');
    c.setAttribute('opacity', op);
    c.innerHTML = `<animate attributeName="opacity" values="${op};0.05;${op}" dur="${dur}s" repeatCount="indefinite"/>`;

    bgSvg.appendChild(c);
  }

  /* ---------- Nebula blobs ---------- */
  // Two large translucent ellipses in opposing corners create the
  // signature violet / cyan nebula glow.
  const neb1 = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
  neb1.setAttribute('cx', '250');  neb1.setAttribute('cy', '150');
  neb1.setAttribute('rx', '420');  neb1.setAttribute('ry', '340');
  neb1.setAttribute('fill', '#7c3aed'); neb1.setAttribute('opacity', '0.06');
  bgSvg.insertBefore(neb1, bgSvg.firstChild);

  const neb2 = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
  neb2.setAttribute('cx', '1300'); neb2.setAttribute('cy', '900');
  neb2.setAttribute('rx', '460');  neb2.setAttribute('ry', '360');
  neb2.setAttribute('fill', '#06b6d4'); neb2.setAttribute('opacity', '0.05');
  bgSvg.insertBefore(neb2, bgSvg.firstChild);
})();
