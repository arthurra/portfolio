// Scroll-triggered settles: elements marked [data-settle] wait out of place
// until they are mostly in view, then play their entrance once
// (see .cube__unit in _cube.scss). Without this script, or with reduced
// motion, nothing waits: the elements just show.
(function () {
  if (!("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var els = document.querySelectorAll("[data-settle]");
  if (!els.length) return;

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove("is-waiting");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.5 }
  );

  els.forEach(function (el) {
    el.classList.add("is-waiting");
    observer.observe(el);
  });
})();
