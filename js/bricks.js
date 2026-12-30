// Cursor effect: a hand-drawn brick wall shows softly around the cursor on plain paper.
// It is cut away around text, and never drawn over cards, photographs, buttons or the map.
{
  const W = 440,
    H = 280; // size of the lit area
  const BW = 98,
    BH = 35; // one brick
  const INK = "112,106,88",
    STRENGTH = 0.75;
  const SOLID =
    "#intro, img, picture, .card, .shot, .pub, .btn, .info, .frame, .thumbs, .tourmap, .tour, .switch, .walkstage, .trail, .metro, .guide, .xstage, .strip, .search, .note, .stops, .phases, .time .pic, .areas [data-icon]";

  const fine = matchMedia("(hover:hover) and (pointer:fine)"),
    calm = matchMedia("(prefers-reduced-motion:reduce)");
  const cv = document.createElement("canvas"),
    dpr = Math.min(devicePixelRatio || 1, 2);
  cv.id = "bricks";
  cv.setAttribute("aria-hidden", "true");
  cv.width = W * dpr;
  cv.height = H * dpr;
  document.body.append(cv);
  const c = cv.getContext("2d");

  // The same brick always gets the same small wobble, so the wall stays still while the light moves over it
  const rnd = (a, b, k) => {
    const s = Math.sin(a * 127.1 + b * 311.7 + k * 74.7) * 43758.5453;
    return s - Math.floor(s);
  };

  // Areas to keep clear, in page coordinates
  let holes = [],
    stale = true;
  function measure() {
    stale = false;
    holes = [];
    const sx = scrollX,
      sy = scrollY;
    const add = (r, pad, top = 0) => {
      if (r.width > 1 && r.height > 1) holes.push([r.left + sx - pad, r.top + sy - pad + r.height * top, r.width + pad * 2, r.height * (1 - top) + pad * 2]);
    };
    add(document.querySelector("footer").getBoundingClientRect(), 0); // no bricks anywhere in the footer
    for (const root of [document.getElementById("main-content")]) {
      root.querySelectorAll(SOLID).forEach((e) => {
        if (!e.parentElement.closest(SOLID)) add(e.getBoundingClientRect(), 6, e.matches(".hero picture") ? 0.16 : 0);
      });
      const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT),
        range = document.createRange();
      for (let n; (n = walk.nextNode());) {
        if (!n.data.trim() || n.parentElement.closest(SOLID)) continue;
        range.selectNodeContents(n);
        for (const r of range.getClientRects()) add(r, 10);
      }
    }
    // The photograph half of a split section
    document.querySelectorAll(".split").forEach((s) => {
      const a = s.getBoundingClientRect(),
        b = s.firstElementChild.getBoundingClientRect();
      if (b.right < a.right - 2) add(new DOMRect(b.right, a.top, a.right - b.right, a.height), 0);
      if (b.left > a.left + 2) add(new DOMRect(a.left, a.top, b.left - a.left, a.height), 0);
    });
  }

  let mx = 0,
    my = 0,
    x = 0,
    y = 0,
    on = 0,
    want = 0,
    raf = 0;
  function draw() {
    const ox = x + scrollX - W / 2,
      oy = y + scrollY - H / 2;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.globalCompositeOperation = "source-over";
    c.shadowBlur = 0;
    c.shadowColor = "transparent";
    c.clearRect(0, 0, W, H);
    c.translate(-ox, -oy);
    c.lineCap = "round";
    for (let r = Math.floor(oy / BH) - 1; r * BH < oy + H + BH; r++) {
      const shift = ((r & 1) * BW) / 2,
        y0 = r * BH;
      for (let k = Math.floor((ox - shift) / BW) - 1; k * BW + shift < ox + W + BW; k++) {
        const x0 = k * BW + shift,
          j = (i) => rnd(r, k, i) - 0.5;
        // bed joint: joins its neighbour, with a small gap now and then
        const end = rnd(r, k, 1) > 0.8 ? BW - 7 : BW;
        c.strokeStyle = `rgba(${INK},${0.6 + rnd(r, k, 2) * 0.4})`;
        c.lineWidth = 0.9 + rnd(r, k, 3) * 0.5;
        c.beginPath();
        c.moveTo(x0, y0 + (rnd(r, k, 4) - 0.5) * 2.4);
        c.quadraticCurveTo(x0 + BW / 2, y0 + j(5) * 3.6, x0 + end, y0 + (rnd(r, k + 1, 4) - 0.5) * 2.4);
        c.stroke();
        // upright joint
        c.lineWidth = 1 + rnd(r, k, 6) * 0.5;
        c.beginPath();
        c.moveTo(x0 + j(7) * 5, y0 + 1.5);
        c.quadraticCurveTo(x0 + j(8) * 5, y0 + BH / 2, x0 + j(9) * 7, y0 + BH - 2 - rnd(r, k, 10) * 3);
        c.stroke();
      }
    }
    // fade to nothing at the edge
    c.setTransform((dpr * W) / H, 0, 0, dpr, 0, 0);
    c.globalCompositeOperation = "destination-in";
    const g = c.createRadialGradient(H / 2, H / 2, 0, H / 2, H / 2, H / 2);
    g.addColorStop(0, "#000");
    g.addColorStop(0.35, "rgba(0,0,0,.72)");
    g.addColorStop(0.7, "rgba(0,0,0,.22)");
    g.addColorStop(1, "transparent");
    c.fillStyle = g;
    c.fillRect(0, 0, H, H);
    // clear text and solid areas, with a soft edge
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.globalCompositeOperation = "destination-out";
    c.fillStyle = "#000";
    c.shadowColor = "#000";
    c.shadowBlur = 16 * dpr;
    for (const [hx, hy, hw, hh] of holes) if (hx < ox + W && hx + hw > ox && hy < oy + H && hy + hh > oy) c.fillRect(hx - ox, hy - oy, hw, hh);
    cv.style.transform = `translate(${x - W / 2}px,${y - H / 2}px)`;
    cv.style.opacity = on * STRENGTH;
  }
  function tick() {
    raf = 0;
    if (stale) measure();
    x += (mx - x) * 0.16;
    y += (my - y) * 0.16;
    on += (want - on) * 0.1;
    draw();
    if (Math.abs(mx - x) + Math.abs(my - y) > 0.3 || Math.abs(want - on) > 0.01) wake();
    else if (!want) cv.style.opacity = 0;
  }
  const wake = () => {
    if (!raf) raf = requestAnimationFrame(tick);
  };
  const usable = () => fine.matches && !calm.matches;

  addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse" || !usable()) return;
      mx = e.clientX;
      my = e.clientY;
      if (on < 0.02) {
        x = mx;
        y = my;
      }
      want = 1;
      wake();
    },
    { passive: true },
  );
  document.documentElement.addEventListener("pointerleave", () => {
    want = 0;
    wake();
  });
  addEventListener(
    "scroll",
    () => {
      if (on > 0.01) wake();
    },
    { passive: true },
  );
  const dirty = () => {
    stale = true;
    if (on > 0.01) wake();
  };
  addEventListener("resize", dirty);
  new ResizeObserver(dirty).observe(document.getElementById("main-content"));
  new MutationObserver(dirty).observe(document.getElementById("main-content"), { childList: true, subtree: true });
  document.fonts?.ready.then(dirty);
}
