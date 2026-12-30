// Shared by every page: helpers, menu, messages, tooltip, narration and the pull-up sheet of the tour maps.
const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const main = $("#main-content");
const ROOT = document.body.dataset.root; // '' or '../', the way back to the folder with index.html
// The file of a page: project, exhibition, resources, gallery, visit, story, or photo-<id>
const pageOf = (name) =>
  ROOT +
  (name === "project"
    ? "index.html"
    : !name.startsWith("photo-")
      ? name + ".html"
      : ((n) =>
          n.startsWith("painting-") ? `paintings/${n.slice(9)}.html` : n.startsWith("archive-") ? `gallery/${n.slice(8)}.html` : `photographs/${n}.html`)(
          name.slice(6),
        ));
const icon = (n) => `<span data-icon="${n}" aria-hidden="true">${ICONS[n] || ""}</span>`;
const img = (n, alt = "", extra = "") => `<img src="${ROOT}img/${n.endsWith(".svg") ? n : n + ".jpg"}" alt="${alt}" ${extra}>`;
// Credits: large photographs carry CREDIT inside the image, photograph pages show it in the panel, grids carry one CREDIT_ALL line at the top.
// Theme cards and map photographs carry none, as each is credited on its own page.
// A photograph or gallery image from another source: give its entry credit:'Name'. It then shows under the card title and on the photograph page.
const CREDIT = '<span class="by">Credit: German Development Cooperation – GIZ</span>';
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("on"), 3200);
}

const CREDIT_ALL = '<p class="by all">All photographs: German Development Cooperation – GIZ, unless stated otherwise.</p>';
// Phones and upright tablets: the tour maps work like a maps app. The map fills the screen and the places sit in a sheet to pull up
const sheetMode = matchMedia("(max-width:599.98px),(max-width:860px) and (max-aspect-ratio:13/9)");
const appFrame = (frame) => {
  const fit = () => {
    if (!frame.isConnected) return removeEventListener("resize", fit);
    frame.style.setProperty("--top", frame.getBoundingClientRect().top + scrollY + "px");
  };
  addEventListener("resize", fit);
  fit();
};
// The sheet rests at three heights: peek, mid and full. peek() and mid() measure what should show; moved() runs when it covers more or less of the map
function pullSheet(frame, sheet, { peek, mid, moved, shut }) {
  const grip = $(".grip", sheet);
  let at = "mid",
    h = 0,
    over = 0,
    d = null,
    slid = false;
  const rests = () => {
    const H = frame.clientHeight,
      m = Math.min(mid(), H * 0.6),
      was = sheet.style.height;
    sheet.style.height = "0px";
    const all = sheet.scrollHeight;
    sheet.style.height = was;
    return { peek: Math.min(peek(), m), mid: m, full: Math.max(m, Math.min(H - 12, all)) };
  };
  const size = (v) => {
    h = v;
    sheet.style.height = v + "px";
  };
  const to = (name, tell = true) => {
    at = name;
    sheet.classList.remove("pull");
    if (!sheetMode.matches) {
      sheet.style.height = "";
      over = 0;
      frame.style.removeProperty("--sh");
      delete sheet.dataset.at;
      return;
    }
    const top = sheet.scrollTop,
      r = rests();
    size(r[name]);
    sheet.scrollTop = name === "full" ? top : 0;
    sheet.dataset.at = name;
    grip.setAttribute("aria-expanded", name === "full");
    grip.setAttribute("aria-label", name === "full" ? "Show the map" : "Show the whole list");
    if (shut && name === "peek") shut();
    const o = Math.min(h, r.mid);
    frame.style.setProperty("--sh", o + "px");
    if (o !== over) {
      over = o;
      if (tell) moved?.();
    }
  };
  const begin = (x, y, on) => {
    d = { x, y, h, on, r: rests(), t: performance.now(), ly: y, v: 0, mode: "" };
  };
  const pull = (x, y, e) => {
    if (!d) return;
    const up = d.y - y;
    if (!d.mode) {
      if (Math.hypot(up, x - d.x) < 6) return;
      d.mode = Math.abs(x - d.x) > Math.abs(up) ? "side" : d.on || at !== "full" || (up < 0 && sheet.scrollTop <= 0) ? "pull" : "read";
      if (d.mode === "pull") {
        sheet.classList.add("pull");
        d.y = y;
        return void (e.cancelable && e.preventDefault());
      }
    }
    if (d.mode !== "pull") return;
    if (e.cancelable) e.preventDefault();
    const n = performance.now();
    d.v = (d.ly - y) / Math.max(1, n - d.t);
    d.t = n;
    d.ly = y;
    size(Math.min(d.r.full, Math.max(d.r.peek, d.h + d.y - y)));
  };
  const end = () => {
    if (!d) return;
    const { mode, r, v } = d;
    d = null;
    if (mode !== "pull") return;
    slid = true;
    setTimeout(() => (slid = false), 50);
    const names = ["peek", "mid", "full"];
    if (Math.abs(v) > 0.35) {
      const next = v > 0 ? names.find((n) => r[n] > h - 1) : names.toReversed().find((n) => r[n] < h + 1);
      return to(next || (v > 0 ? "full" : "peek"));
    }
    to(names.reduce((a, b) => (Math.abs(r[b] - h) < Math.abs(r[a] - h) ? b : a)));
  };
  sheet.addEventListener(
    "touchstart",
    (e) => {
      if (sheetMode.matches && e.touches.length === 1) begin(e.touches[0].clientX, e.touches[0].clientY, !!e.target.closest(".grip, .sheethead, .xtop"));
    },
    { passive: true },
  );
  sheet.addEventListener("touchmove", (e) => pull(e.touches[0].clientX, e.touches[0].clientY, e), { passive: false });
  sheet.addEventListener("touchend", end);
  sheet.addEventListener("touchcancel", end);
  grip.onpointerdown = (e) => {
    if (e.pointerType === "mouse" && sheetMode.matches) {
      begin(e.clientX, e.clientY, true);
      grip.setPointerCapture(e.pointerId);
    }
  };
  grip.onpointermove = (e) => {
    if (e.pointerType === "mouse") pull(e.clientX, e.clientY, e);
  };
  grip.onpointerup = (e) => {
    if (e.pointerType === "mouse") end();
  };
  grip.onclick = (e) => {
    e.stopPropagation();
    if (slid) return;
    const r = rests();
    to(shut && (at === "full" || r.full - r.mid < 8) ? "peek" : at === "mid" ? "full" : "mid");
  };
  sheet.addEventListener("focusin", (e) => {
    if (
      sheetMode.matches &&
      at !== "full" &&
      e.target.matches(":focus-visible") &&
      e.target.getBoundingClientRect().bottom > frame.getBoundingClientRect().bottom - 8
    )
      to("full");
  });
  new ResizeObserver(() => {
    if (frame.isConnected) to(at);
  }).observe(frame);
  return { to, over: () => (sheetMode.matches ? over : 0) };
}
// Height of the sticky menu, and how much larger than normal text is on a big screen (map pins grow with it)
const bar = () => $(".top").offsetHeight,
  unit = () => parseFloat(getComputedStyle(document.documentElement).fontSize) / 16;
// Where "See on the map" leads for each photograph page
const placeOf = (id) => (id === "golmadhi" ? PLACES.findIndex((p) => p.code === "5") : PLACES.findLastIndex((p) => p.page === id));

// Audio narration for "About the exhibition". Put the path of each recording here.
// Until then English is read by the browser's own voice, and Nepali shows a short message.
const NARRATION = { en: "", ne: "" };
let narration = null;
function stopNarration() {
  const n = narration;
  if (!n) return;
  narration = null;
  n.audio?.pause();
  window.speechSynthesis?.cancel();
  n.btn.setAttribute("aria-pressed", false);
  $("span:last-child", n.btn).textContent = n.label;
  $("[data-icon]", n.btn).innerHTML = ICONS.sound;
}
function narrate(btn) {
  const again = narration?.btn === btn;
  stopNarration();
  if (again) return;
  const lang = btn.dataset.say,
    file = NARRATION[lang],
    failed = "The narration could not play in this browser.";
  if (!file && lang === "ne") return toast("The Nepali narration will play here once the recording is added.");
  if (!file && !window.speechSynthesis) return toast(failed);
  const label = $("span:last-child", btn),
    me = (narration = { btn, label: label.textContent });
  btn.setAttribute("aria-pressed", true);
  label.textContent = lang === "ne" ? "रोक्नुहोस्" : "Stop";
  $("[data-icon]", btn).innerHTML = ICONS.stop;
  const end = () => {
      if (narration === me) stopNarration();
    },
    fail = () => {
      if (narration === me) {
        stopNarration();
        toast(failed);
      }
    };
  if (file) {
    me.audio = new Audio(file);
    me.audio.onended = end;
    me.audio.onerror = fail;
    me.audio.play().catch(fail);
    return;
  }
  // One sentence at a time: some browsers cut long passages short
  const lines = $$("p", btn.closest(".split"))
    .map((p) => p.innerText)
    .join(" ")
    .match(/[^.]+\.?/g)
    .map((s) => s.trim())
    .filter(Boolean);
  me.lines = lines.map((s, i) => {
    const u = new SpeechSynthesisUtterance(s);
    u.lang = "en-GB";
    u.rate = 0.95;
    u.onerror = fail;
    if (i === lines.length - 1) u.onend = end;
    return u;
  });
  me.lines.forEach((u) => speechSynthesis.speak(u));
}
addEventListener("pagehide", stopNarration);

$$("[data-soon]").forEach((b) => (b.onclick = () => toast(b.dataset.soon + " has no screen in the design yet.")));
$("#burger").onclick = () => {
  const on = $("#nav").classList.toggle("on");
  $("#burger").setAttribute("aria-expanded", on);
  $("#burger").textContent = on ? "Close" : "Menu";
};
// The Project hero uses the menu's height to fill the rest of the screen
new ResizeObserver(() => document.documentElement.style.setProperty("--top-h", bar() + "px")).observe($(".top"));
// The timeline image lines up with the menu, so share the menu's width with the styles
new ResizeObserver(() => {
  const w = $("#nav").getBoundingClientRect().width;
  if (w) document.documentElement.style.setProperty("--nav-w", w + "px");
}).observe($("#nav"));
$("#skip").onclick = (e) => {
  e.preventDefault();
  main.focus();
};
// Tooltip with the full text, only where a description is cut off
const tip = $("#tip"),
  CUT = ".pub p, .shot p, .card p";
const hideTip = () => tip.classList.remove("on");
function showTip(p) {
  if (!p || (p.scrollWidth <= p.clientWidth + 1 && p.scrollHeight <= p.clientHeight + 1)) return hideTip();
  tip.textContent = p.innerText;
  const r = p.getBoundingClientRect(),
    w = tip.offsetWidth,
    h = tip.offsetHeight,
    below = r.bottom + 8,
    head = $("h2, h3", p.parentElement) || p;
  tip.style.left = Math.max(16, Math.min(r.left, document.documentElement.clientWidth - w - 16)) + "px";
  tip.style.top = (below + h > innerHeight - 8 ? head.getBoundingClientRect().top - h - 8 : below) + "px"; /* never over the title */
  tip.classList.add("on");
}
main.addEventListener("pointerover", (e) => {
  if (e.pointerType === "mouse") showTip(e.target.closest(CUT));
});
main.addEventListener("pointerleave", hideTip);
main.addEventListener("focusin", (e) => {
  if (e.target.matches(".pub, .shot, .card") && e.target.matches(":focus-visible")) showTip($("p", e.target));
});
main.addEventListener("focusout", hideTip);
addEventListener("scroll", hideTip, { passive: true });
addEventListener("keydown", (e) => {
  if (e.key === "Escape") hideTip();
});

// While a picture is still loading, its alt text shows in its place. Small thumbnails are left out, as their names stand beside them
{
  const seen = new WeakSet(),
    notes = new WeakMap();
  const place = (i) => {
    const n = notes.get(i);
    if (!n) return;
    if (i.parentElement?.matches(".cover")) {
      n.style.inset = 0;
      return;
    }
    n.hidden = i.offsetWidth < 120;
    for (const [k, v] of [
      ["left", i.offsetLeft],
      ["top", i.offsetTop],
      ["width", i.offsetWidth],
      ["height", i.offsetHeight],
    ])
      n.style[k] = v + "px";
  };
  const sizes = new ResizeObserver((all) => all.forEach((e) => place(e.target)));
  const scan = () =>
    $$('img[alt]:not([alt=""]):not(.then)', main).forEach((i) => {
      if (seen.has(i)) return;
      seen.add(i);
      if (i.complete && i.naturalWidth) return;
      const n = document.createElement("span");
      n.className = "wait";
      n.setAttribute("aria-hidden", "true");
      n.textContent = i.alt;
      if (getComputedStyle(i.parentElement).position === "static") i.parentElement.style.position = "relative";
      i.after(n);
      notes.set(i, n);
      place(i);
      sizes.observe(i);
    });
  main.addEventListener(
    "load",
    (e) => {
      const n = notes.get(e.target);
      if (n) {
        n.remove();
        notes.delete(e.target);
        sizes.unobserve(e.target);
      }
    },
    true,
  );
  new MutationObserver(scan).observe(main, { childList: true, subtree: true });
}
