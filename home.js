/* ============ HOME — small touches ============ */
(function () {
  /* greeting that walks across my languages */
  const words = ["Hello", "नमस्ते", "こんにちは", "السلام علیکم", "Hola", "Bonjour", "안녕하세요", "Merhaba", "Olá", "你好"];
  const g = document.getElementById("greet");
  let i = 0;
  if (g && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(() => {
      g.style.opacity = 0;
      setTimeout(() => { i = (i + 1) % words.length; g.textContent = words[i]; g.style.opacity = 1; }, 400);
    }, 2200);
  }

  /* videos load and play only while on screen */
  const vio = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) { if (!v.src && v.dataset.src) v.src = v.dataset.src; v.play().catch(() => {}); }
    else if (v.src) v.pause();
  }), { rootMargin: "200px" });
  document.querySelectorAll("video[data-src]").forEach(v => vio.observe(v));

  /* pause looping animations when they're off screen */
  const pause = (sel, cls) => {
    const el = document.querySelector(sel); if (!el) return;
    new IntersectionObserver(([e]) => document.body.classList.toggle(cls, !e.isIntersecting)).observe(el);
  };
  pause(".hero", "paused-hero");
  pause(".road", "paused-road");

  /* gentle reveal as you scroll the story */
  const targets = document.querySelectorAll(".trio article, .os-intro, .node, .stops li, .olo-band, .invite, .manifesto");
  const rio = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); rio.unobserve(e.target); }
  }), { threshold: 0.12 });
  targets.forEach(t => { t.classList.add("reveal"); rio.observe(t); });
})();
