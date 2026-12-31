// What each page does. The page to start is named in <body data-page="...">.
const INIT = {
  exhibition() {
    $("#see").onclick = () => $("#photographs").scrollIntoView();
    $("#seeart").onclick = () => $("#paintings").scrollIntoView();
    // Phones: the house animates straight away, and a tap pauses it. Wider screens: a still drawing that animates under the mouse, or on a tap where there is no mouse
    const house = $("#house"),
      drawing = $("img", house);
    let moving = false;
    const animate = (on) => {
      moving = on && !matchMedia("(prefers-reduced-motion:reduce)").matches;
      if (!moving) drawing.style.filter = "url(#nored)";
      house.setAttribute("aria-pressed", moving);
      drawing.src = moving ? "img/house.webp" : "img/house-still.png";
    };
    // The still drawing fades its red parts into the paper; they come back once the animation has loaded
    drawing.onload = () => {
      if (moving) drawing.style.filter = "";
    };
    const pocket = matchMedia("(max-width:619px)");
    house.onpointerenter = (e) => {
      if (e.pointerType === "mouse" && !pocket.matches) animate(true);
    };
    house.onpointerleave = (e) => {
      if (e.pointerType === "mouse" && !pocket.matches) animate(false);
    };
    house.onpointerup = (e) => {
      if (e.pointerType !== "mouse" || pocket.matches) animate(!moving);
    };
    // From the keyboard: focus the drawing, then Enter or Space plays and pauses it
    house.onkeydown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        animate(!moving);
      }
    };
    const autoplay = () => {
      if (!house.isConnected) pocket.removeEventListener("change", autoplay);
      else animate(pocket.matches);
    };
    pocket.addEventListener("change", autoplay);
    if (pocket.matches) animate(true);
    $$(".listen .btn").forEach((b) => (b.onclick = () => narrate(b)));
    // One card layout for photographs and paintings: framed image with its number, title, two lines of text (paintings only), rule, link
    const num = (n) => String(n).padStart(2, "0");
    const tile = (c, n) => {
      const tag = c.href ? "a" : "div";
      return `<${tag} class="card"${c.href ? ` href="${c.href}"` : ""}><div class="mount">${c.pic || ""}<span class="num">${num(n)}</span></div><div class="name"><h3>${c.title}</h3>${c.badge ? `<span class="badge">${c.badge}</span>` : ""}</div>${c.text ? `<p>${c.text}</p>` : ""}<span class="go">${c.href ? `${c.link} ${icon("ne")}` : "To be added"}</span></${tag}>`;
    };
    const photo = (i) => {
      const p = PHOTOS[i];
      return tile(
        {
          href: pageOf("photo-" + p.id),
          pic: img("book/" + p.id + "-card", p.title, 'loading="lazy"'),
          title: p.title,
          text: p.credit ? `Credit: ${p.credit}` : "",
          link: "View Detail",
        },
        i + 1,
      );
    };
    const art = (i) => {
      const a = ART[i];
      return tile(
        {
          href: pageOf("photo-" + a.id),
          pic: img(a.views[0], a.alt, 'loading="lazy"'),
          title: a.title,
          badge: i < 3 ? "Winner" : "",
          text: a.text,
          link: "View Painting",
        },
        i + 1,
      );
    };
    // Cards shown before "Show All": [wide screens, phones]. Phones match the two-column grid in styles.css
    const phone = matchMedia("(max-width:619px)");
    const expander = (btn, count, box, few, all, draw, label, noun) => {
      let open = false;
      const show = () => {
        const n = open ? all : few[+phone.matches];
        box.innerHTML = Array.from({ length: n }, (_, i) => draw(i)).join("");
        count.textContent = `Showing ${n} of ${all} ${noun}`;
        btn.innerHTML = `${open ? "Show Fewer" : label} ${icon("chev")}`;
        btn.setAttribute("aria-expanded", open);
      };
      const refit = () => {
        if (!box.isConnected) phone.removeEventListener("change", refit);
        else if (!open) show();
      };
      phone.addEventListener("change", refit);
      btn.onclick = () => {
        open = !open;
        show();
        if (!open) box.closest("section").scrollIntoView();
      };
      show();
    };
    expander($("#pmore"), $("#pcount"), $("#cards"), [9, 6], 31, photo, "Show All 31 Photographs", "photographs");
    expander($("#amore"), $("#acount"), $("#paint"), [6, 4], 30, art, "Show All 30 Paintings", "paintings");
  },

  project() {
    // Middle column: measure its longest line, so the left-aligned text can sit midway between the dividers
    const mid = $(".tri>div:nth-child(2)");
    const centre = () => {
      if (!mid.isConnected) return;
      const range = document.createRange();
      const lines = [...mid.children].flatMap((e) => {
        range.selectNodeContents(e);
        return [...range.getClientRects()];
      });
      if (!lines.length) return;
      const used = Math.max(...lines.map((r) => r.right)) - Math.min(...lines.map((r) => r.left));
      mid.style.setProperty("--mid", Math.max(0, (mid.firstElementChild.offsetWidth - used) / 2) + "px");
    };
    new ResizeObserver(centre).observe(mid);
    document.fonts?.ready.then(centre);
    centre();
    const tabs = $$(".phases button");
    let cur = -1;
    const show = (i) => {
      if (i === cur) return;
      cur = i;
      tabs.forEach((t, j) => {
        t.setAttribute("aria-selected", i === j);
        t.tabIndex = i === j ? 0 : -1;
      });
      $("#events").setAttribute("aria-labelledby", "tab-" + i);
      $("#events").innerHTML = `<div class="events">${PHASES[i].events
        .map((e) => {
          const [year, title] = e[0].split(": ");
          return `<div><span class="year">${year}</span><div><h3>${title}</h3><p>${e[1]}</p></div></div>`;
        })
        .join("")}</div>`;
      $("#pic").innerHTML = img(PHASES[i].img, ALT[PHASES[i].img], PHASES[i].at ? `style="object-position:${PHASES[i].at}"` : "") + CREDIT;
    };
    const box = $(".phase"),
      strip = $(".phases"),
      small = matchMedia("(max-width:860px)"),
      calm = matchMedia("(prefers-reduced-motion:reduce)");
    // Where the content sits below the phases: start the new phase from its top, and keep its tab in view
    const go = (i) => {
      show(i);
      if (!small.matches) return;
      const top = $(".time").getBoundingClientRect().top - bar();
      if (top < 0) scrollBy({ top });
      strip.scrollTo({ left: tabs[i].offsetLeft - (strip.clientWidth - tabs[i].offsetWidth) / 2, behavior: calm.matches ? "instant" : "smooth" });
    };
    // ...and swipe the content sideways to change phase. Vertical movement still scrolls the page
    let from = null,
      drag = false,
      dx = 0;
    const slide = (x) => {
      if (!calm.matches) box.animate([{ transform: `translateX(${x}px)` }, { transform: "none" }], { duration: 300, easing: "cubic-bezier(.2,.7,.2,1)" });
    };
    box.onpointerdown = (e) => {
      if (small.matches && e.isPrimary && !e.button) {
        from = [e.clientX, e.clientY];
        drag = false;
        dx = 0;
      }
    };
    box.onpointermove = (e) => {
      if (!from || !e.isPrimary) return;
      if (!drag && !e.buttons) {
        from = null;
        return;
      }
      const x = e.clientX - from[0],
        y = e.clientY - from[1];
      if (!drag) {
        if (Math.abs(y) > 10 && Math.abs(y) >= Math.abs(x)) {
          from = null;
          return;
        }
        if (Math.abs(x) < 10) return;
        drag = true;
        box.setPointerCapture(e.pointerId);
        box.classList.add("drag");
      }
      dx = tabs[cur - Math.sign(x)] ? x : x * 0.25;
      if (!calm.matches) box.style.transform = `translateX(${dx}px)`;
    };
    box.onpointerup = box.onpointercancel = (e) => {
      if (!from || !e.isPrimary) return;
      from = null;
      if (!drag) return;
      drag = false;
      box.classList.remove("drag");
      box.style.transform = "";
      const way = Math.sign(dx),
        next = cur - way;
      if (e.type === "pointerup" && Math.abs(dx) > 50 && tabs[next]) {
        go(next);
        slide(-way * box.clientWidth * 0.4);
      } else slide(dx);
    };
    box.ondragstart = (e) => e.preventDefault();
    tabs.forEach((t, i) => {
      t.onclick = () => go(i);
      t.onpointerenter = (e) => {
        if (e.pointerType === "mouse" && !small.matches) show(i);
      }; // Figma: mouse enter changes phase. Not where the tabs scroll, as they move under the mouse
      t.onkeydown = (e) => {
        const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (d) {
          e.preventDefault();
          const n = (i + d + tabs.length) % tabs.length;
          show(n);
          tabs[n].focus();
        }
      };
    });
    show(0);
  },

  resources() {
    const draw = () => {
      const q = $("#pubsearch").value.trim().toLowerCase(),
        hit = PUBS.filter((p) => p[1].toLowerCase().includes(q));
      $("#pubs").innerHTML =
        hit
          .map(
            (p) =>
              `<button class="pub"><span class="cover">${img(p[0], "Cover of " + p[1])}</span><h2>${p[1]}</h2><p>${p[2]}</p><span class="meta"><span>10 MB</span><span>.</span><span>Download PDF</span>${icon("dl")}</span></button>`,
          )
          .join("") || '<p class="none">No publication has that title. Try a shorter word.</p>';
    };
    $("#pubsearch").oninput = draw;
    $("#pubs").onclick = (e) => {
      if (e.target.closest(".pub")) toast("The PDF will download here once the file is added.");
    };
    draw();
  },

  gallery() {
    const shots = $$(".wall .shot");
    $("#galsearch").oninput = (e) => {
      const q = e.target.value.trim().toLowerCase();
      let n = 0;
      shots.forEach((s) => {
        const hit = $("h2", s).textContent.toLowerCase().includes(q);
        s.style.display = hit ? "" : "none";
        n += hit;
      });
      $("#galnone").hidden = n > 0;
    };
  },

  explore() {
    // "See on the map" on a photograph page leads here with ?photo=<id>
    const seen = new URLSearchParams(location.search).get("photo"),
      asked = seen ? placeOf(seen) : -1,
      note = $("#visitnote");
    if (seen && asked < 0) {
      note.textContent = `${PHOTOS.find((p) => p.id === seen)?.title || "This photograph"} is not on the guided tour.`;
      note.hidden = false;
    }
    let sheet,
      cur = asked,
      raf = 0,
      view = [150, 0, 1280],
      fitted = true,
      back = 0,
      drag = null,
      moved = false;
    const box = $("#xmap"),
      svg = $("svg", box),
      pins = $("#xpins"),
      panel = $("#xpanel"),
      listBox = $("#xlist"),
      one = $("#xone"),
      q = $("#xq"),
      items = $$(".xitems li"),
      calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const t = document.createElement("div");
    t.innerHTML = TOUR_MAP;
    $(".xroute", svg).innerHTML = $$(".way path", t)
      .slice(0, 7)
      .map((p) => `<path class="case" d="${p.getAttribute("d")}"/><path class="dash" d="${p.getAttribute("d")}"/>`)
      .join("");
    // Lines that join each stop to the places that belong to it, shown while one of them is open
    $(".xroute", svg).insertAdjacentHTML(
      "beforeend",
      PLACES.filter((p) => p.code.length > 1)
        .map((p) => {
          const a = PINS[p.code[0]],
            b = PINS[p.code];
          return `<path class="link${p.code > "5z" ? " east" : ""}" data-n="${p.code[0]}" d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}"/>`;
        })
        .join(""),
    );
    const SIDE = { 1: "b", 2: "b", 3: "t", 4: "b", 5: "t", 6: "r", 7: "b", 8: "r" };
    const name = (text, side, r, v) => {
      const words = text.split(" "),
        lines =
          text.length > 15 && words.length > 1
            ? [words.slice(0, Math.ceil(words.length / 2)).join(" "), words.slice(Math.ceil(words.length / 2)).join(" ")]
            : [text],
        n = lines.length;
      const [x, y, a] = {
        b: [0, v + 18, "middle"],
        t: [0, -v - 9 - (n - 1) * 17, "middle"],
        r: [r + 8, 5 - (n - 1) * 8, "start"],
        l: [-r - 8, 5 - (n - 1) * 8, "end"],
      }[side];
      return `<text class="xn" text-anchor="${a}">${lines.map((l, j) => `<tspan x="${x}" y="${y + j * 17}">${l}</tspan>`).join("")}</text>`;
    };
    // The small drawings of the Map option, measured once so each can be centred on its place
    const art = {},
      gauge = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    gauge.style.cssText = "position:absolute;visibility:hidden;pointer-events:none";
    box.append(gauge);
    $$(".lm", t).forEach((g) => {
      gauge.innerHTML = `<g>${g.innerHTML}</g>`;
      art[g.closest(".stop").dataset.i] = [g.innerHTML, gauge.firstChild.getBBox()];
    });
    gauge.remove();
    art[9] = art[12]; // stop 6 has no drawing of its own: it borrows Salan Ganesh
    const mark = (code, i, text, side, r) => {
      const [d, b] = art[i],
        s = (2 * r) / Math.max(b.width, b.height),
        w = (b.width * s) / 2,
        h = (b.height * s) / 2,
        at = `transform="translate(${-(b.x + b.width / 2) * s} ${-(b.y + b.height / 2) * s}) scale(${s})"`;
      const R = r > 25 ? 22 : 18,
        pic = PLACES[i].img,
        face = pic
          ? `<image href="img/${pic}.jpg" x="${-R}" y="${-R - 30}" width="${2 * R}" height="${2 * R}" preserveAspectRatio="xMidYMid slice" clip-path="url(#xc${R})"/>`
          : (() => {
              const z = (R * 1.35) / Math.max(b.width, b.height);
              return `<g class="xface" transform="translate(${-(b.x + b.width / 2) * z} ${-30 - (b.y + b.height / 2) * z}) scale(${z})">${d}</g>`;
            })();
      return `<g class="xpic"><path class="xtail" d="M-7 ${R - 27}L0 0L7 ${R - 27}z"/><circle class="xring" cy="-30" r="${R + 3.5}"/><circle class="xpad" cy="-30" r="${R + 1}"/>${face}${code ? `<g transform="translate(${-R + 1} ${-30 + R - 3})"><rect x="${-4.5 - 4 * code.length}" y="-9" width="${9 + 8 * code.length}" height="18"/><text y="4.5">${code}</text></g>` : ""}<text class="xsay" y="17">${text}</text></g><g class="xm"><rect class="xf" x="${-w - 4}" y="${-h - 4}" width="${2 * w + 8}" height="${2 * h + 8}"/><g class="xhalo" ${at}>${d}</g><g class="xart" ${at}>${d}</g></g><g class="xb${code ? "" : " none"}" transform="translate(${-w} ${h - 8})"><rect x="-9" y="-9" width="${10 + 9 * code.length}" height="19"/><text x="${(10 + 9 * code.length) / 2 - 9}" y="5">${code}</text></g>${name(text, side, w, h)}`;
    };
    pins.innerHTML =
      '<clipPath id="xc22"><circle cy="-30" r="22"/></clipPath><clipPath id="xc18"><circle cy="-30" r="18"/></clipPath>' +
      PLACES.map((p, i) => {
        const [x, y, d] = PINS[p.code],
          sub = p.code.length > 1;
        return `<g class="xp${sub ? " sub" : ""}${p.code > "5z" ? " east" : ""}" role="button" tabindex="0" data-i="${i}" data-x="${x}" data-y="${y}" aria-label="${sub ? "" : p.code + ", "}${p.name}">${mark(sub ? "" : p.code, i, p.name, sub ? d : SIDE[p.code], sub ? 21 : 32)}</g>`;
      }).join("") +
      `<g class="xp all" role="button" tabindex="0" data-x="1178" data-y="116" aria-label="Zoom in to Dattatraya Square, stops 6 to 8">${mark("6–8", 13, "Dattatraya Square", "b", 35)}</g>`;
    const list = $$(".xp", pins),
      wide = () => !sheetMode.matches,
      pad = () => (wide() ? panel.offsetWidth + 24 : 0),
      clear = () => box.clientHeight - (sheet?.over() || 0),
      free = () => box.clientWidth - pad();
    const set = (v) => {
      const cw = box.clientWidth,
        ch = box.clientHeight,
        k = v[2] / cw,
        h = k * ch;
      let [x, y, w] = v;
      x = Math.min(Math.max(150 - pad() * k, x), 1430 - w);
      const seen = clear() * k;
      y = seen >= 713 ? (!wide() && seen < 830 ? 713 - seen : (713 - seen) / 2) : Math.min(Math.max(0, y), 713 - seen);
      view = [x, y, w];
      svg.setAttribute("viewBox", [x, y, w, h].map((n) => n.toFixed(2)).join(" "));
      box.classList.toggle("near", k < 0.46);
      box.classList.toggle("mid", k < 0.66);
      box.classList.toggle("far", k > 1.7);
      list.forEach((g) =>
        g.setAttribute("transform", `translate(${g.dataset.x} ${g.dataset.y}) scale(${((k > 1.7 && wide() ? k * 0.64 : k) * unit()).toFixed(4)})`),
      );
    };
    const most = () => ((wide() ? 1040 : 1200) / free()) * box.clientWidth,
      whole = () => {
        const w = most(),
          k = w / box.clientWidth;
        return [752 - (free() * k) / 2 - pad() * k, 356 - (clear() * k) / 2, w];
      };
    // On a phone the whole route is too small to read, so the map opens on its first stops. Fit shows all of it
    const home = () => {
      if (wide()) return whole();
      const k = Math.min(1200 / box.clientWidth, (713 / clear()) * 1.14);
      return [464 - (box.clientWidth * k) / 2, 0, box.clientWidth * k];
    };
    const fly = (to) => {
      cancelAnimationFrame(raf);
      if (calm) return set(to);
      const from = view,
        t0 = performance.now(),
        step = (t) => {
          const p = Math.min((t - t0) / 650, 1),
            e = 1 - (1 - p) ** 3;
          set(from.map((a, j) => a + (to[j] - a) * e));
          if (p < 1 && box.isConnected) raf = requestAnimationFrame(step);
        };
      raf = requestAnimationFrame(step);
    };
    const fit = () => {
      fitted = true;
      fly(whole());
    };
    const centre = (cx, cy, k) => {
      fitted = false;
      k = Math.min(Math.max(k, 0.16), most() / box.clientWidth);
      fly([cx - (pad() + free() / 2) * k, cy - (clear() * k) / 2, box.clientWidth * k]);
    };
    const look = (i) => {
      const c = PLACES[i].code,
        [x, y] = PINS[c];
      c > "5z" ? centre(wide() ? 1160 : x, wide() ? 108 : y, 0.25) : centre(x, y, c.length > 1 ? 0.4 : 0.6);
    };
    const lit = () => {
      const n = cur < 0 ? "" : PLACES[cur].code[0];
      $$(".link", svg).forEach((l) => l.classList.toggle("on", l.dataset.n === n));
      list.forEach((g) => {
        const on = +g.dataset.i === cur;
        g.classList.toggle("on", on);
        g.classList.toggle("kin", !!g.dataset.i && PLACES[g.dataset.i].code[0] === n);
        if (g.dataset.i) g.setAttribute("aria-pressed", on);
      });
      const g = list.find((g) => +g.dataset.i === cur);
      if (g && document.activeElement !== g) pins.append(g);
    };
    const open = (i, focus) => {
      if (cur < 0 || one.hidden) back = panel.scrollTop;
      cur = i;
      const s = PLACES[i],
        n = s.code[0],
        w = WIDE[s.code] || s.img,
        kin = PLACES.map((p, j) => j).filter((j) => j !== i && PLACES[j].code[0] === n);
      one.innerHTML = `<div class="xtop"><button class="xback" data-back>${icon("left")} All places</button><a href="${mapsLink(s)}" target="_blank" rel="noopener">Google Maps ${icon("ne")}</a></div><figure>${w ? img(w, s.name) : "<span>Photograph to be added</span>"}</figure><h2>${s.code.length > 1 ? "" : `<em>${s.code}</em>`}${s.name}</h2>${s.sub ? `<p class="xsub">${s.sub}</p>` : ""}<p>${s.text}</p>${s.page ? `<a class="xpix" href="${pageOf("photo-" + s.page)}">See photographs</a>` : ""}
        ${kin.length ? `<h3>${s.code.length > 1 ? "Also at" : "Part of"} Stop ${n}</h3><ul class="xkin">${kin.map((j) => `<li><button data-i="${j}">${PLACES[j].name}</button></li>`).join("")}</ul>` : ""}
        <div class="turn"><button class="btn" data-i="${i - 1}" ${i ? "" : "disabled"}>${icon("left")} Previous</button><span>${i + 1} / ${PLACES.length}</span><button class="btn" data-i="${i + 1}" ${i < PLACES.length - 1 ? "" : "disabled"}>Next ${icon("left")}</button></div>`;
      listBox.hidden = true;
      one.hidden = false;
      panel.scrollTop = 0;
      sheet?.to("mid", false);
      lit();
      look(i);
      if (focus) one.focus({ preventScroll: true });
    };
    const close = () => {
      const was = cur;
      cur = -1;
      one.hidden = true;
      listBox.hidden = false;
      sheet.to("full", false);
      if (wide()) panel.scrollTop = back;
      lit();
      wide() ? fit() : set(view);
      return was;
    };
    const search = () => {
      const v = q.value.trim().toLowerCase(),
        hit = PLACES.map((p) => !v || `${p.code} ${p.name} ${p.sub} ${p.text}`.toLowerCase().includes(v)),
        n = hit.filter(Boolean).length;
      if (!one.hidden) close();
      items.forEach((l, i) => (l.hidden = !hit[i]));
      listBox.classList.toggle("found", !!v);
      list.forEach((g) => g.classList.toggle("out", g.dataset.i ? !hit[g.dataset.i] : !hit.some((h, i) => h && PLACES[i].code > "5z")));
      $("#xcount").textContent = v ? (n ? `${n} ${n === 1 ? "Place" : "Places"} Found` : "No place found. Try another word.") : `All ${PLACES.length} Places`;
      panel.scrollTop = 0;
    };
    const find = $("#xfind");
    q.oninput = () => {
      search();
      $("span:not([data-icon])", find).textContent = q.value.trim() || "Search places";
      if (!wide()) sheet.to("full", false);
    };
    find.onclick = () => {
      if (!one.hidden) close();
      sheet.to("full", false);
      q.focus({ preventScroll: true });
    };
    q.onkeydown = (e) => {
      if (e.key === "Enter" && !wide()) {
        q.blur();
        sheet.to("peek");
        found();
      }
    };
    // After a search on a phone, frame the places that match
    const found = () => {
      if (!q.value.trim()) return;
      const at = PLACES.filter((p, i) => !items[i].hidden).map((p) => PINS[p.code]);
      if (!at.length) return;
      const xs = at.map((a) => a[0]),
        ys = at.map((a) => a[1]),
        x0 = Math.min(...xs),
        x1 = Math.max(...xs),
        y0 = Math.min(...ys),
        y1 = Math.max(...ys);
      centre((x0 + x1) / 2, (y0 + y1) / 2 - 10, Math.max(0.3, (x1 - x0) / (box.clientWidth - 110), (y1 - y0) / (clear() - 220)));
    };
    panel.onclick = (e) => {
      const b = e.target.closest("button");
      if (!b || b.disabled) return;
      if ("shut" in b.dataset) {
        sheet.to("peek");
        found();
        find.focus({ preventScroll: true });
      } else if ("back" in b.dataset) {
        const i = close();
        $(`.xitems [data-i="${i}"]`, panel)?.focus({ preventScroll: true });
      } else if (b.dataset.i) open(+b.dataset.i, true);
    };
    const hot = (i, on) =>
      list.forEach((g) => {
        if (g.dataset.i === i) {
          g.classList.toggle("hot", on);
          if (on && !g.classList.contains("on")) pins.append(g);
        }
      });
    listBox.addEventListener("pointerover", (e) => {
      const b = e.target.closest("[data-i]");
      if (b) hot(b.dataset.i, true);
    });
    listBox.addEventListener("pointerout", (e) => {
      const b = e.target.closest("[data-i]");
      if (b) hot(b.dataset.i, false);
    });
    const tap = (g) => (g.dataset.i ? open(+g.dataset.i) : centre(wide() ? 1160 : 1168, wide() ? 108 : 112, wide() ? 0.25 : 0.31));
    pins.onclick = (e) => {
      const g = e.target.closest(".xp");
      if (g && !moved) tap(g);
    };
    // On a phone, a tap beside the pins closes the card and a double tap zooms in
    svg.addEventListener("click", (e) => {
      if (!wide() && !moved && !e.target.closest(".xp") && cur >= 0) sheet.to("peek");
    });
    svg.addEventListener("dblclick", (e) => {
      if (wide() || e.target.closest(".xp")) return;
      const r = svg.getBoundingClientRect(),
        k = view[2] / box.clientWidth;
      centre(view[0] + (e.clientX - r.left) * k, view[1] + (e.clientY - r.top) * k, k * 0.55);
    });
    pins.onkeydown = (e) => {
      const g = e.target.closest(".xp");
      if (g && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        tap(g);
      }
    };
    $(".gzoom", box).onclick = (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.z === "0") return fit();
      const k = view[2] / box.clientWidth;
      centre(view[0] + (pad() + free() / 2) * k, view[1] + (clear() * k) / 2, k * (b.dataset.z === "1" ? 0.62 : 1.6));
    };
    // One finger or the mouse moves the map, two fingers zoom it
    const touch = new Map();
    let pinch = null;
    const hold = () => {
      const [a, b] = [...touch.values()];
      return [Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    };
    svg.onpointerdown = (e) => {
      if (e.button) return;
      if (e.isPrimary) touch.clear();
      touch.set(e.pointerId, [e.clientX, e.clientY]);
      if (touch.size === 1) {
        moved = false;
        drag = [e.clientX, e.clientY, view[0], view[1]];
        return;
      }
      if (touch.size === 2) {
        cancelAnimationFrame(raf);
        drag = null;
        moved = true;
        fitted = false;
        const [d, x, y] = hold(),
          r = svg.getBoundingClientRect(),
          k = view[2] / box.clientWidth;
        pinch = [d, k, view[0] + (x - r.left) * k, view[1] + (y - r.top) * k];
        touch.forEach((v, id) => svg.setPointerCapture(id));
      }
    };
    svg.onpointermove = (e) => {
      if (!touch.has(e.pointerId)) return;
      touch.set(e.pointerId, [e.clientX, e.clientY]);
      if (pinch && touch.size === 2) {
        const [d, x, y] = hold(),
          r = svg.getBoundingClientRect(),
          k = Math.min(Math.max((pinch[1] * pinch[0]) / d, 0.16), most() / box.clientWidth);
        return set([pinch[2] - (x - r.left) * k, pinch[3] - (y - r.top) * k, box.clientWidth * k]);
      }
      if (!drag) return;
      const dx = e.clientX - drag[0],
        dy = e.clientY - drag[1];
      if (!moved) {
        if (Math.hypot(dx, dy) < 5) return;
        moved = true;
        svg.setPointerCapture(e.pointerId);
        cancelAnimationFrame(raf);
        fitted = false;
      }
      const k = view[2] / box.clientWidth;
      set([drag[2] - dx * k, drag[3] - dy * k, view[2]]);
    };
    svg.onpointerup = svg.onpointercancel = (e) => {
      touch.delete(e.pointerId);
      pinch = null;
      drag = null;
      if (touch.size === 1) {
        const [x, y] = [...touch.values()][0];
        drag = [x, y, view[0], view[1]];
      } else setTimeout(() => (moved = false));
    };
    const stage = $("#xstage"),
      from = (e) => e.getBoundingClientRect().top - panel.getBoundingClientRect().top + panel.scrollTop;
    appFrame(stage);
    sheet = pullSheet(stage, panel, {
      peek: () => 0,
      shut: () => {
        if (cur < 0) return;
        cur = -1;
        one.hidden = true;
        listBox.hidden = false;
        lit();
      },
      mid: () => {
        if (one.hidden) return stage.clientHeight * 0.42;
        const t = $(".turn", one),
          h = $("h3", one);
        return h ? from(h) + t.offsetHeight : panel.scrollHeight;
      },
      moved: () => (cur < 0 ? set(fitted ? home() : view) : look(cur)),
    });
    sheet.to(cur < 0 ? "peek" : "mid", false);
    new ResizeObserver(() => {
      if (box.isConnected) set(fitted ? home() : view);
    }).observe(box);
    set(home());
    lit();
    if (cur >= 0) open(cur);
  },

  story() {
    const row = $(".trailcards"),
      box = $("#trailmap"),
      svg = $("svg", box),
      cards = $$(".tcard"),
      marks = $$(".stop", box),
      calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
    svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
    // The enlarged Dattatraya Square is a scene of its own: hidden until the walk gets there
    const paths = [...$$(".way path", box).slice(7), ...$$(".walk path", box).slice(7)];
    [...paths, ...$$(".zoom, .cap", box), ...marks.filter((g) => !g.dataset.dup && +PLACES[g.dataset.i].code[0] > 5), $("#tour > .sb", box)].forEach((e) =>
      e?.classList.add("insq"),
    );
    // A place without a photograph shows its drawing
    cards.forEach((c) => {
      const f = $("figure", c);
      if (!f || $("img", f)) return;
      const g = $(`.stop[data-i="${c.dataset.i}"]:not([data-dup]) .lm`, box);
      if (!g) {
        f.remove();
        c.classList.add("nopic");
        return;
      }
      f.innerHTML = `<svg class="tourart" aria-hidden="true"><g class="stop on"><g class="lm">${g.innerHTML}</g></g></svg><figcaption>Photograph to be added</figcaption>`;
      const b = $(".lm", f).getBBox();
      $("svg", f).setAttribute("viewBox", `${b.x - 4} ${b.y - 4} ${b.width + 8} ${b.height + 8}`);
    });
    let cur = null,
      view = [150, 0, 1280, 713],
      raf = 0;
    // Which part of the map to show. The cards cover the right side on a wide screen, so aim for the free part
    const aim = (i) => {
      const cw = box.clientWidth,
        ch = box.clientHeight,
        wide = !sheetMode.matches,
        over = wide ? 0 : box.getBoundingClientRect().bottom - row.getBoundingClientRect().top,
        free = wide ? (cw - $(".trailcards").offsetWidth - 40) / cw : 1,
        code = i < 0 ? "" : PLACES[i].code;
      const fit = (cx, cy, w) => {
        const h = (w * ch) / cw,
          seen = (w * (ch - over)) / cw;
        return [Math.max(150, cx - (w * free) / 2), seen > 713 ? 356 - seen / 2 : Math.min(Math.max(0, cy - seen / 2), 713 - seen), w, h];
      };
      if (i < 0) return fit(0, 356, Math.min(1280, (713 * cw) / (ch - over)));
      if (code[0] > "5") {
        if (wide) {
          const v = fit(1138, 515, Math.max(620 / free, (470 * cw) / ch));
          v[1] = 540 - v[3] / 2;
          return v;
        }
        const c = $(`.stop[data-i="${i}"]:not([data-dup]) circle`, box);
        return fit(+c.getAttribute("cx"), +c.getAttribute("cy") - 10, Math.min(600, cw / 1.2));
      }
      const c = $(`.stop[data-i="${i}"] circle`, box);
      return fit(+c.getAttribute("cx") + (wide ? 20 : 0), +c.getAttribute("cy") - 30, wide ? 700 : Math.min(560, cw / 1.35));
    };
    const set = (v) => {
      view = v;
      svg.setAttribute("viewBox", v.map((n) => n.toFixed(1)).join(" "));
    };
    const fly = (to) => {
      cancelAnimationFrame(raf);
      if (calm) return set(to);
      const from = view,
        t0 = performance.now(),
        T = 1100;
      const step = (t) => {
        const k = Math.min((t - t0) / T, 1),
          e = k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2;
        set(from.map((a, j) => a + (to[j] - a) * e));
        if (k < 1 && box.isConnected) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    const show = (i) => {
      if (i === cur) return;
      cur = i;
      const at = i < 0 ? 0 : +PLACES[i].code[0];
      box.classList.toggle("sq", at > 5);
      box.classList.toggle("near", i >= 0);
      marks.forEach((g) => {
        const on = +g.dataset.i === i;
        g.dataset.dup ? g.classList.toggle("on", on) : g.setAttribute("aria-pressed", on);
      });
      $$(".walk path", box).forEach((p) => p.classList.toggle("on", +p.dataset.s < at - 1));
      cards.forEach((c) => c.classList.toggle("now", +c.dataset.i === i));
      $$(".jump button", box).forEach((b) => b.setAttribute("aria-current", i >= 0 && PLACES[b.dataset.to].code[0] === PLACES[i].code[0]));
      fly(aim(i));
    };
    // The card that crosses the reading line is the one shown on the map
    const read = () => {
      if (!box.isConnected) {
        removeEventListener("scroll", read);
        removeEventListener("resize", size);
        return;
      }
      if (sheetMode.matches) {
        const m = row.scrollLeft + row.clientWidth / 2,
          off = (c) => Math.abs(c.offsetLeft + c.offsetWidth / 2 - m);
        return show(+cards.reduce((a, b) => (off(b) < off(a) ? b : a)).dataset.i);
      }
      const y = innerHeight * 0.55;
      let hit = -1;
      for (const c of cards) if (c.getBoundingClientRect().top < y) hit = +c.dataset.i;
      show(hit);
    };
    const size = () => {
      if (box.isConnected) {
        read();
        set(aim(cur));
      }
    };
    const jumpTo = (i) => {
      const c = cards.find((c) => +c.dataset.i === i);
      if (sheetMode.matches) return row.scrollTo({ left: c.offsetLeft - (row.clientWidth - c.offsetWidth) / 2, behavior: calm ? "instant" : "smooth" });
      const y = c.getBoundingClientRect().top + scrollY;
      scrollTo({ top: y - Math.max(90, (innerHeight + bar() - c.offsetHeight) / 2), behavior: calm ? "instant" : "smooth" });
    };
    box.onclick = (e) => {
      const b = e.target.closest(".jump button, .stop");
      if (b) jumpTo(+(b.dataset.to ?? b.dataset.i));
    };
    box.onkeydown = (e) => {
      const g = e.target.closest(".stop");
      if (g && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        jumpTo(+g.dataset.i);
      }
    };
    appFrame($("#trail"));
    row.addEventListener("scroll", read, { passive: true });
    addEventListener("scroll", read, { passive: true });
    addEventListener("resize", size);
    set(aim(-1));
    read();
  },

  // One photograph, painting or archive image. A view written "cmp:<file>:<width>/<height>" is a then-and-now slider
  // made of <file>-now and <file>-then. The page opens on its slider when it has one.
  image() {
    const pair = (v) => {
      const m = PAIR.exec(v);
      return m && { f: m[1], r: m[2] };
    };
    const id = document.body.dataset.id;
    const inEx = PHOTOS.some((p) => p.id === id),
      isArt = ART.some((a) => a.id === id),
      list = inEx ? PHOTOS : isArt ? ART : GALLERY,
      i = list.findIndex((p) => p.id === id),
      p = list[i];

    const go = (d) => {
      if (list[i + d]) location.href = pageOf("photo-" + list[i + d].id);
    };
    $("#prev").onclick = () => go(-1);
    $("#next").onclick = () => go(1);
    const show = (j) => {
      const v = p.views[j],
        c = pair(v),
        stage = $("#stage");
      $$(".thumbs button").forEach((b, k) => b.setAttribute("aria-pressed", k === j));
      stage.className = c ? "cmp" : "";
      stage.innerHTML = c
        ? `<div class="pair" style="--r:${c.r}">${img(c.f + "-now", p.title + " today")}${img(c.f + "-then", p.title + " in the archive photograph", 'class="then"')}<span class="tag a">Then</span><span class="tag b">Now</span><input id="cmp" type="range" min="0" max="100" step="0.5" value="50" aria-label="Slide between then and now"><span class="bar2"></span><span class="knob">${ICONS.drag}</span></div>`
        : img(v, p.alt || p.title);
      if (c) {
        const set = () => {
          const v = $("#cmp").value;
          $(".pair").style.setProperty("--x", v + "%");
          $("#cmp").setAttribute("aria-valuetext", `${Math.round(v)}% archive photograph, ${Math.round(100 - v)}% today`);
        };
        $("#cmp").oninput = set;
        set();
      }
    };
    $$(".thumbs button").forEach((b, j) => (b.onclick = () => show(j)));
    show(Math.max(0, p.views.findIndex(pair)));
    if (inEx)
      $("#onmap").onclick = () => {
        location.href = pageOf("visit") + "?photo=" + (p.site || p.id);
      };
    $("#share").onclick = async () => {
      try {
        await navigator.clipboard.writeText(location.href);
        toast("Link copied.");
      } catch {
        toast("Copy the address from your browser to share this photograph.");
      }
    };
  },
};
INIT[document.body.dataset.page]?.();
