/* ==========================================================================
   scroll-reveal.js — Riya Singh Portfolio
   Uses IntersectionObserver to add the `.in-view` class to every
   `.reveal` element as it enters the viewport, triggering the CSS
   fade-up transition defined in main.css.

   Elements with the `.reveal` class start as:
     opacity: 0; transform: translateY(28px);
   and transition to:
     opacity: 1; transform: translateY(0);
   once `.in-view` is applied.
   ========================================================================== */

(function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          // Un-observe once revealed — no need to watch further
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 } // trigger when 15 % of element is visible
  );

  reveals.forEach(el => observer.observe(el));
})();
