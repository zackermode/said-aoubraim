/* Said Aoubraim — shared + per-page behaviour */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const md = (id) => PHOTOS[id]?.src || `images/md/photo-${id}.jpg`;
  const full = (id) => PHOTOS[id]?.src || `images/full/photo-${id}.jpg`;
  const catLabel = (id) => CATEGORIES.find((c) => c.id === PHOTOS[id]?.cat)?.label || "";
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const page = document.body.dataset.page;
  const pad2 = (n) => String(n).padStart(2, "0");
  const project = (id) => PROJECTS.find((p) => p.id === id);

  /* ================= LANGUAGE =================
     French by default; English when chosen in the footer (kept in localStorage, set on <html lang>
     by a line in each page's <head> before anything is drawn). Text written in the pages carries both
     languages and CSS shows one; text written here goes through tr("français", "English"). */
  const LANG = document.documentElement.lang === "en" ? "en" : "fr";
  const tr = (fr, en) => (LANG === "en" ? en : fr);
  const quoted = (x) => tr(`« ${x} »`, `“${x}”`);
  const enTitle = (p) => (LANG === "en" && p.en) || ""; // a project's English title, shown only in English
  if (LANG === "en") {
    const d = document.body.dataset;
    if (d.titleEn) document.title = d.titleEn;
    if (d.descEn) $('meta[name="description"]')?.setAttribute("content", d.descEn);
    ["aria-label", "alt"].forEach((a) => $$(`[data-en-${a}]`).forEach((el) => el.setAttribute(a, el.getAttribute(`data-en-${a}`))));
  }

  /* ================= HEADER + FOOTER (shared) ================= */
  // centre menu, in reading order; Contact sits on its own at the right.
  // work.html (the full gallery) is reached from the projects, so it lights up "Projects".
  const NAV = [
    ["biography", tr("Biographie", "Biography"), "biography.html"],
    ["projects", tr("Projets", "Projects"), "projects.html"],
    ["map", tr("Carte", "Map"), "map.html"],
    ["visit", tr("Galerie", "Gallery"), "gallery.html"],
  ];
  const CONTACT = ["contact", "Contact", "contact.html"];
  const here = page === "work" || page === "project" ? "projects" : page;
  const link = ([k, label, href]) => `<a href="${href}"${k === here ? ' aria-current="page"' : ""}>${label}</a>`;
  document.body.insertAdjacentHTML(
    "afterbegin",
    `<header class="header">
      <a class="header__name" href="index.html">Said Aoubraim</a>
      <nav class="header__nav" aria-label="${tr("Menu principal", "Main")}">${NAV.map(link).join("")}</nav>
      <nav class="header__contact" aria-label="Contact">${link(CONTACT)}</nav>
      <button class="header__menu" aria-expanded="false" aria-controls="menu">Menu</button>
    </header>
    <div class="menu" id="menu" hidden>
      <nav aria-label="${tr("Menu principal", "Main")}">${[...NAV, CONTACT].map(link).join("")}</nav>
      <p class="grey">AFIAP · EFIAP · PPSA · GPU CR1</p>
    </div>`
  );
  const menuBtn = $(".header__menu"), menu = $("#menu");
  const setMenu = (open) => {
    menu.hidden = !open;
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.textContent = open ? tr("Fermer", "Close") : "Menu";
    document.body.classList.toggle("menu-open", open);
  };
  menuBtn.addEventListener("click", () => setMenu(menu.hidden));
  addEventListener("keydown", (e) => e.key === "Escape" && !menu.hidden && setMenu(false));
  matchMedia("(min-width: 861px)").addEventListener("change", (e) => e.matches && setMenu(false));

  document.body.insertAdjacentHTML(
    "beforeend",
    `<footer class="footer">
      <div class="footer__cols">
        <div><p class="grey">Atelier</p><a href="${VISIT.mapsUrl}" target="_blank" rel="noopener">342, Bd Moulay Ismail<br />Ennahda, Agadir</a></div>
        <div><p class="grey">${tr("Écrire", "Write")}</p><a href="mailto:aoubraimsaid@gmail.com">aoubraimsaid@gmail.com</a></div>
        <div><p class="grey">${tr("Appeler", "Call")}</p><a href="tel:+212661795566">+212 6 61 79 55 66</a></div>
        <div><p class="grey">${tr("Galerie", "Gallery")}</p><a href="gallery.html">${tr("Thé &amp; photographies, dès", "Tea &amp; photographs, from")} ${Math.min(...VISIT.tickets.map((x) => x.price))} MAD</a></div>
      </div>
      <div class="footer__base">
        <span class="footer__copy">© ${new Date().getFullYear()} Said Aoubraim</span>
        <ul class="footer__titles" aria-label="Distinctions">${DISTINCTIONS.map(([k, v]) => `<li title="${v}">${k}</li>`).join("")}</ul>
        <div class="footer__end">
          <div class="lang" role="group" aria-label="Langue / Language">${["fr", "en"].map((l) =>
            `<button class="lang__btn" data-lang="${l}" aria-pressed="${l === LANG}" aria-label="${l === "fr" ? "Français" : "English"}">${l.toUpperCase()}</button>`).join('<span aria-hidden="true">/</span>')}</div>
          <a class="footer__top" href="#" data-top>${tr("Haut de page ↑", "Back to top ↑")}</a>
        </div>
      </div>
    </footer>`
  );
  $("[data-top]").addEventListener("click", (e) => { e.preventDefault(); scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); });
  // FR / EN: remember the choice and draw the page again in that language, where you were
  $(".lang").addEventListener("click", (e) => {
    const b = e.target.closest("[data-lang]");
    if (!b || b.dataset.lang === LANG) return;
    localStorage.setItem("lang", b.dataset.lang);
    location.reload();
  });

  /* ================= LIGHTBOX (shared) ================= */
  document.body.insertAdjacentHTML(
    "beforeend",
    `<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="${tr("Visionneuse de photos", "Photo viewer")}" hidden>
      <div class="lightbox__top"><span id="lbTitle"></span><button data-lb="close">${tr("Fermer", "Close")}</button></div>
      <div class="lightbox__stage" data-lb="side"><img id="lbImg" alt="" /></div>
      <div class="lightbox__bottom"><button data-lb="prev">${tr("← Précédente", "← Previous")}</button><span class="grey" id="lbCount"></span><button data-lb="next">${tr("Suivante →", "Next →")}</button></div>
    </div>`
  );
  const lb = $("#lightbox"), lbImg = $("#lbImg");
  let lbList = [], lbIndex = 0, lastFocus = null, byKeyboard = false;
  // the focus ring is for keyboard users only: a mouse click or a tap never leaves a blue outline
  addEventListener("keydown", (e) => { if (e.key === "Tab" || e.key === "Enter" || e.key === " ") byKeyboard = true; }, true);
  addEventListener("pointerdown", () => (byKeyboard = false), true);

  function showLb(i) {
    lbIndex = (i + lbList.length) % lbList.length;
    const id = lbList[lbIndex];
    const p = PHOTOS[id];
    lbImg.src = md(id);
    lbImg.alt = p.title;
    if (full(id) !== md(id)) {
      lbImg.classList.add("is-loading");
      const hi = new Image();
      hi.onload = () => { if (lbList[lbIndex] === id) lbImg.src = hi.src; lbImg.classList.remove("is-loading"); };
      hi.src = full(id);
    } else lbImg.classList.remove("is-loading");
    $("#lbTitle").innerHTML = `${p.title} <span class="grey">${[catLabel(id), p.note].filter(Boolean).join(", ")}</span>`;
    $("#lbCount").textContent = `${lbIndex + 1} / ${lbList.length}`;
    $("[data-lb=prev]", lb).style.visibility = lbIndex > 0 ? "" : "hidden";
    $("[data-lb=next]", lb).textContent = lbIndex < lbList.length - 1 ? tr("Suivante →", "Next →") : tr("Fermer ×", "Close ×");
  }
  function openLb(list, i = 0) {
    lbList = list;
    lastFocus = document.activeElement;
    lb.hidden = false;
    requestAnimationFrame(() => lb.classList.add("is-open"));
    document.body.style.overflow = "hidden";
    showLb(i);
    if (byKeyboard) $('[data-lb="close"]', lb).focus();
    else document.activeElement?.blur();
  }
  function closeLb() {
    lb.classList.remove("is-open");
    setTimeout(() => (lb.hidden = true), 250);
    document.body.style.overflow = "";
    if (byKeyboard && lastFocus) lastFocus.focus({ preventScroll: true });
  }
  // step through the photos; going past the last one (or before the first) closes the viewer,
  // back to where you were on the page
  const step = (d) => {
    const j = lbIndex + d;
    if (j < 0 || j >= lbList.length) closeLb();
    else showLb(j);
  };
  lb.addEventListener("click", (e) => {
    const a = e.target.closest("[data-lb]")?.dataset.lb;
    if (a === "close") closeLb();
    else if (a === "prev") step(-1);
    else if (a === "next") step(1);
    // a click or tap on the photo: left third goes back, the rest goes forward
    else if (a === "side") step(e.clientX < innerWidth / 3 ? -1 : 1);
  });
  addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
  let tx = null;
  lb.addEventListener("touchstart", (e) => (tx = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    tx = null;
  });
  // any [data-photo] element opens its photo (optionally within a [data-photos] list)
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-photo]");
    if (!el) return;
    const group = el.closest("[data-photos]");
    const list = (el.dataset.list || group?.dataset.photos || el.dataset.photo).split(",");
    openLb(list, Math.max(0, list.indexOf(el.dataset.photo)));
  });

  /* ================= SMOOTH SCROLL (shared) =================
     Mouse wheel and trackpad: the page glides to where you scrolled instead of jumping.
     Touch screens, the keyboard and the scrollbar keep the browser's own scrolling. */
  if (!reduceMotion && matchMedia("(pointer: fine)").matches) {
    let target = scrollY, current = scrollY, running = false, last = 0;
    const maxY = () => document.documentElement.scrollHeight - innerHeight;
    // a panel that can still scroll itself in that direction keeps the wheel (the story panel, for one)
    const innerScroll = (el, dy) => {
      for (; el instanceof Element && el !== document.body && el !== document.documentElement; el = el.parentElement) {
        const oy = getComputedStyle(el).overflowY;
        if ((oy === "auto" || oy === "scroll") && el.scrollHeight > el.clientHeight + 1) {
          if (dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0) return true;
        }
      }
      return false;
    };
    const tick = (t) => {
      const dt = Math.min(64, t - last);
      last = t;
      current += (target - current) * (1 - Math.exp(-dt / 140));
      if (Math.abs(target - current) < 0.5) { current = target; running = false; }
      scrollTo(0, current);
      if (running) requestAnimationFrame(tick);
    };
    addEventListener("wheel", (e) => {
      if (e.ctrlKey || e.defaultPrevented || !lb.hidden || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (innerScroll(e.target, e.deltaY)) return;
      e.preventDefault();
      if (!running) target = current = scrollY;
      const d = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
      target = Math.max(0, Math.min(maxY(), target + d));
      if (!running) { running = true; last = performance.now(); requestAnimationFrame(tick); }
    }, { passive: false });
    // keys, clicks and the scrollbar take over from a glide in progress
    const stop = () => (running = false);
    addEventListener("keydown", stop);
    addEventListener("mousedown", stop);
  }

  /* ================= MAP (Projects page) ================= */
  const VIEWS = { morocco: [[27.6, -12.2], [33.4, -4.2]], world: [[18, -14], [52, 96]] };
  function buildMap(el, { onPin, interactive = true } = {}) {
    if (typeof L === "undefined") {
      el.insertAdjacentHTML("beforeend", '<p style="padding:60px 16px;color:#737373">The map needs an internet connection to load.</p>');
      return null;
    }
    const map = L.map(el, {
      scrollWheelZoom: false, minZoom: 2, maxZoom: 12, worldCopyJump: true, zoomControl: interactive,
      dragging: interactive, doubleClickZoom: interactive, touchZoom: interactive, boxZoom: interactive, keyboard: interactive,
    });
    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
      attribution: "Tiles © Esri, HERE, Garmin, © OpenStreetMap contributors",
      maxZoom: 16,
    }).addTo(map);
    if (interactive) map.zoomControl.setPosition("bottomleft");
    map.fitBounds(VIEWS.morocco);

    const home = PLACES.find((p) => p.id === "agadir").coords;
    const arc = (a, b, n = 48) => {
      const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
      return Array.from({ length: n + 1 }, (_, i) => {
        const t = i / n;
        return [a[0] + (b[0] - a[0]) * t + Math.sin(Math.PI * t) * d * 0.18, a[1] + (b[1] - a[1]) * t];
      });
    };
    PLACES.filter((p) => p.scope === "world").forEach((p) =>
      L.polyline(arc(home, p.coords), { color: "#0a0a0a", weight: 1, opacity: 0.55, dashArray: "2 5", interactive: false }).addTo(map)
    );
    PLACES.forEach((p) => {
      const icon = L.divIcon({
        className: "",
        html: `<div class="pin${p.id === "agadir" ? " pin--left" : ""}" data-id="${p.id}" data-scope="${p.scope}"><span class="pin__dot"></span><span class="pin__label">${p.name}</span></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      });
      L.marker(p.coords, { icon, title: p.name, keyboard: true })
        .addTo(map)
        .on("click", () => onPin(p.id))
        .on("keypress", (e) => e.originalEvent.key === "Enter" && onPin(p.id));
    });
    const syncFar = () => el.classList.toggle("is-far", map.getZoom() < 5);
    map.on("zoomend", syncFar);
    syncFar();
    return map;
  }
  // keep the map fitted while its box changes size (until someone moves it)
  function keepFitted(map, el, shouldFit) {
    let lastW = 0;
    new ResizeObserver(() => {
      const w = el.clientWidth;
      if (Math.abs(w - lastW) < 40) return;
      lastW = w;
      map.invalidateSize();
      if (shouldFit()) map.fitBounds(VIEWS.morocco);
    }).observe(el);
  }

  /* ================= ROUTE (Morocco view of the map) =================
     His Moroccan places drawn as one road over his own landscape photograph, like a travel
     sketch. Each dot opens the place's story. "World" shows the real map instead. */
  const ROUTE = {
    photo: "01", // Argan valley, Anti-Atlas
    // the road, south-west to north-east, and where each name sits: r(ight), l(eft), t(op), b(ottom)
    stops: [["tantan", "b"], ["igoudars", "l"], ["tafraout", "r"], ["agadir", "l"], ["taroudant", "b"], ["ksar", "r"], ["imilchil", "l"]],
    areas: [["Atlantic Ocean", [29.75, -10.75]], ["Anti-Atlas", [29.4, -8.05]], ["High Atlas", [32.35, -7.55]]],
  };
  function buildRoute(mapEl, onStop) {
    const stops = ROUTE.stops.map(([id, side]) => ({ ...PLACES.find((p) => p.id === id), side })).filter((p) => p.coords);
    const el = document.createElement("div");
    el.className = "route";
    el.innerHTML = `
      <img class="route__photo" src="${full(ROUTE.photo)}" alt="" />
      <div class="route__shade"></div>
      <svg class="route__svg" aria-hidden="true"><path class="route__line" /></svg>
      ${ROUTE.areas.map(([t]) => `<span class="route__area">${t}</span>`).join("")}
      ${stops.map((p, i) => `<button class="route__stop route__stop--${p.side}" data-id="${p.id}" style="--d:${(0.35 + i * 0.28).toFixed(2)}s" aria-label="${p.name}: read its story"><i></i><span>${p.name}</span></button>`).join("")}
      <span class="route__credit">${PHOTOS[ROUTE.photo].title} · photo Said Aoubraim</span>`;
    mapEl.appendChild(el);
    const svg = $(".route__svg", el), line = $(".route__line", el);
    const btns = $$(".route__stop", el), areas = $$(".route__area", el);

    // flat projection, squeezed east–west by the cosine of the latitude so distances look right
    const lat0 = stops.reduce((t, p) => t + p.coords[0], 0) / stops.length;
    const k = Math.cos((lat0 * Math.PI) / 180);
    const xy = ([lat, lon]) => [lon * k, -lat];
    const all = stops.map((p) => xy(p.coords));
    const minX = Math.min(...all.map((q) => q[0])), maxX = Math.max(...all.map((q) => q[0]));
    const minY = Math.min(...all.map((q) => q[1])), maxY = Math.max(...all.map((q) => q[1]));

    // a road, not a ruler: one bend between each pair of stops, then a smooth curve through it all
    const road = (P) => {
      const Q = [P[0]];
      for (let i = 1; i < P.length; i++) {
        const [ax, ay] = P[i - 1], [bx, by] = P[i], dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1;
        const w = (i % 2 ? 1 : -1) * Math.min(0.17 * L, 38);
        Q.push([ax + dx / 2 - (dy / L) * w, ay + dy / 2 + (dx / L) * w], P[i]);
      }
      const f = (q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`;
      let d = `M${f(Q[0])}`;
      for (let i = 0; i < Q.length - 1; i++) {
        const p0 = Q[i - 1] || Q[i], p1 = Q[i], p2 = Q[i + 1], p3 = Q[i + 2] || p2;
        d += ` C${f([p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6])} ${f([p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6])} ${f(p2)}`;
      }
      return d;
    };

    let drawn = reduceMotion;
    function layout() {
      const W = el.clientWidth, H = el.clientHeight;
      if (!W || !H) return;
      // on a narrow (phone) frame the road may stretch north–south to use the height, like a sketch would
      const narrow = W < 560;
      el.classList.toggle("is-narrow", narrow);
      const padX = narrow ? 46 : Math.max(84, W * 0.15), padT = Math.max(78, H * 0.17), padB = Math.max(54, H * 0.12);
      const fitY = (H - padT - padB) / (maxY - minY);
      const sx = Math.min((W - 2 * padX) / (maxX - minX), fitY), sy = Math.min(fitY, sx * (narrow ? 1.9 : 1));
      const ox = (W - sx * (maxX - minX)) / 2, oy = padT + (H - padT - padB - sy * (maxY - minY)) / 2;
      const at = (c) => { const [x, y] = xy(c); return [ox + (x - minX) * sx, oy + (y - minY) * sy]; };
      const P = stops.map((p) => at(p.coords));
      btns.forEach((b, i) => { b.style.left = `${P[i][0]}px`; b.style.top = `${P[i][1]}px`; });
      areas.forEach((a, i) => { const [x, y] = at(ROUTE.areas[i][1]); a.style.left = `${x}px`; a.style.top = `${y}px`; });
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      line.setAttribute("d", road(P));
      const len = line.getTotalLength();
      line.style.strokeDasharray = len;
      line.style.strokeDashoffset = drawn ? 0 : len;
    }
    new ResizeObserver(layout).observe(el);
    layout();
    // the road draws itself the first time it comes into view
    if (!drawn) {
      const io = new IntersectionObserver((es) => {
        if (!es.some((e) => e.isIntersecting)) return;
        io.disconnect();
        drawn = true;
        requestAnimationFrame(() => { el.classList.add("is-drawn"); line.style.strokeDashoffset = 0; });
      }, { threshold: 0.35 });
      io.observe(el);
    } else el.classList.add("is-drawn");

    el.addEventListener("click", (e) => {
      const b = e.target.closest(".route__stop");
      if (b) onStop(b.dataset.id);
    });
    return el;
  }

  /* a map with its story panel: click a place (pin or list) and its story, photos and
     neighbours open beside the map. Used on Home and on Journey. */
  function placeExplorer(root, { hash = false } = {}) {
      const story = $(".story", root);
      let map, activeId = null, userMoved = false;

      function renderIndex() {
        activeId = null;
        $$(".pin, .route__stop", root).forEach((el) => el.classList.remove("is-active"));
        story.innerHTML = `
          <p class="story__empty">${PLACES.length} places</p>
          <ul class="story__list">${PLACES.map(
            (p) => `<li><button data-place="${p.id}"><span>${p.name}</span><span>${p.photos.length ? p.photos.length + " photos" : "Story"}</span></button></li>`
          ).join("")}</ul>`;
      }

      function openPlace(id, fly = true) {
        const i = PLACES.findIndex((p) => p.id === id);
        const p = PLACES[i];
        if (!p) return;
        activeId = id;
        $$(".pin, .route__stop", root).forEach((el) => el.classList.toggle("is-active", el.dataset.id === id));
        const prev = PLACES[(i - 1 + PLACES.length) % PLACES.length];
        const next = PLACES[(i + 1) % PLACES.length];
        const pr = PROJECTS.find((x) => x.place === id);
        story.innerHTML = `
          <div class="story__top"><button data-back>← All places</button><span class="grey">${pad2(i + 1)} / ${pad2(PLACES.length)}</span></div>
          <h2>${p.name}</h2>
          <p class="story__region">${p.region}</p>
          ${p.photos[0] ? `<img class="story__cover" src="${md(p.photos[0])}" alt="${PHOTOS[p.photos[0]].title}" data-open="0" />` : ""}
          <div class="story__text">${p.story.map((s) => `<p>${s}</p>`).join("")}</div>
          ${p.quote ? `<p class="story__quote">“${p.quote}”</p>` : ""}
          ${p.photos.length > 1
            ? `<div class="story__thumbs">${p.photos.map((ph, k) => `<button data-open="${k}" aria-label="Open ${PHOTOS[ph].title}"><img src="${md(ph)}" alt="" loading="lazy" /></button>`).join("")}</div>
               <p class="grey">${p.photos.length} photographs from here</p>`
            : ""}
          ${pr ? `<a class="story__project" href="project.html?p=${pr.id}"><span class="grey">Project</span><span>${pr.title} →</span></a>` : ""}
          <div class="story__nav"><button data-place="${prev.id}">← ${prev.name}</button><button data-place="${next.id}">${next.name} →</button></div>`;
        story.scrollTop = 0;
        if (innerWidth <= 960) story.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        if (fly) setScope(p.scope, false);
        if (map && fly) {
          map.flyTo(p.coords, p.scope === "world" ? 5 : 8, { duration: reduceMotion ? 0 : 1.2 });
        }
        if (hash) history.replaceState(null, "", `#${id}`);
      }

      story.addEventListener("click", (e) => {
        const open = e.target.closest("[data-open]");
        if (open) return openLb(PLACES.find((x) => x.id === activeId).photos, +open.dataset.open);
        const go = e.target.closest("[data-place]");
        if (go) return openPlace(go.dataset.place);
        if (e.target.closest("[data-back]")) {
          renderIndex();
          if (hash) history.replaceState(null, "", location.pathname);
          map && map.flyToBounds(VIEWS.morocco, { duration: reduceMotion ? 0 : 1 });
          setScope("morocco", false);
        }
      });

      function setScope(scope, fit) {
        $$(".scope .pill", root).forEach((b) => b.classList.toggle("is-active", b.dataset.scope === scope));
        mapEl.classList.toggle("is-route", scope === "morocco");
        if (fit && map) map.flyToBounds(VIEWS[scope], { duration: reduceMotion ? 0 : 1.2 });
      }

      const mapEl = $(".map", root);
      map = buildMap(mapEl, { onPin: openPlace });
      buildRoute(mapEl, openPlace);
      mapEl.classList.add("is-route");
      $$(".scope .pill", root).forEach((b) => b.addEventListener("click", () => setScope(b.dataset.scope, true)));
      if (map) {
        map.on("dragstart", () => (userMoved = true));
        keepFitted(map, mapEl, () => !activeId && !userMoved);
      }
    return { openPlace, renderIndex, activeId: () => activeId };
  }

  /* ================= HOME ================= */
  if (page === "home") {
    /* hero: ten photographs in black and white (kids between the others), each filling the screen, framed around its subject (FOCUS, "x% y%").
       They change on their own every few seconds, and scrolling moves through them too: the section
       is held for one short step per photo, then the page carries on. Click opens the whole photo. */
    const picks = ["33", "enf4", "01", "17", "enf6", "11", "18", "enf5", "sud7", "tib5"];
    const FOCUS = { "33": "50% 45%", enf4: "68% 50%", "01": "55% 58%", "17": "50% 42%", enf6: "50% 50%", "11": "47% 55%", "18": "50% 55%", enf5: "25% 45%", sud7: "72% 62%", tib5: "58% 40%" };
    const n = picks.length, AUTO = 6000;
    const heroTrack = $("#heroTrack"), hero = $("#hero"), slidesEl = $("#heroSlides");
    heroTrack.style.setProperty("--n", n);
    hero.dataset.photos = picks.join(",");
    hero.style.setProperty("--auto", `${AUTO}ms`);
    slidesEl.innerHTML = picks.map((id, i) => {
      const pdf = !!PHOTOS[id].src; // only a small scan exists: no larger file to offer
      const src = pdf ? md(id) : full(id);
      const set = pdf ? "" : ` srcset="${md(id)} 1200w, ${full(id)} 2200w" sizes="100vw"`;
      return `<figure class="hero__slide${pdf ? " is-soft" : ""}" style="--focus:${FOCUS[id] || "center"}"><img src="${src}"${set} alt="${PHOTOS[id].title}" ${i ? "" : 'fetchpriority="high"'} draggable="false" /></figure>`;
    }).join("");
    $("#heroBars").innerHTML = picks.map(() => "<span></span>").join("");
    const slides = $$(".hero__slide", slidesEl), bars = $$("#heroBars span");

    let auto = 0, step = 0, shown = -1, timer = 0, onScreen = true;
    const range = () => Math.max(1, heroTrack.offsetHeight - hero.offsetHeight);
    const stepNow = () => {
      const f = (scrollY - (heroTrack.getBoundingClientRect().top + scrollY)) / range();
      return Math.round(Math.min(1, Math.max(0, f)) * (n - 1));
    };
    function show() {
      const i = (((auto + step) % n) + n) % n;
      if (i === shown) return;
      slides.forEach((el, k) => el.classList.toggle("is-on", k === i));
      bars.forEach((b, k) => { b.classList.remove("is-on"); b.classList.toggle("is-done", k < i); });
      void bars[i].offsetWidth; // restart the bar's fill
      bars[i].classList.add("is-on");
      slidesEl.dataset.photo = picks[i]; // a click on the photo opens it, whole, full screen
      $("#heroTitle").textContent = PHOTOS[picks[i]].title;
      $("#heroCount").textContent = `${pad2(i + 1)} / ${pad2(n)}`;
      shown = i;
    }
    const play = () => {
      clearInterval(timer);
      hero.classList.toggle("is-playing", onScreen && !reduceMotion);
      if (onScreen && !reduceMotion) timer = setInterval(() => { auto++; show(); }, AUTO);
    };
    const go = (d) => { auto += d; show(); play(); };
    addEventListener("scroll", () => {
      const s = stepNow();
      if (s !== step) { step = s; show(); play(); }
    }, { passive: true });
    new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; play(); }, { threshold: 0.3 }).observe(hero);
    step = stepNow();
    show();
    play();

    // arrow keys while the hero is on screen, and a sideways swipe on touch screens
    const typing = (el) => ["INPUT", "SELECT", "TEXTAREA"].includes(el.tagName);
    addEventListener("keydown", (e) => {
      if (!lb.hidden || typing(e.target) || !onScreen) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    });
    let sx = null, sy = 0;
    hero.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    hero.addEventListener("touchend", (e) => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
      sx = null;
    });

    // the header sits on the photo (white, no background) until the page scrolls past it
    const header = $(".header");
    const over = () => header.classList.toggle("is-over",
      heroTrack.getBoundingClientRect().bottom > header.offsetHeight + 1 && menuBtn.getAttribute("aria-expanded") !== "true");
    addEventListener("scroll", over, { passive: true });
    new MutationObserver(over).observe(menuBtn, { attributes: true, attributeFilter: ["aria-expanded"] });
    over();

    $("[data-skip]").addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      $("#quote").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    });

    // quotes
    const q = $("#quote");
    let qi = 0, qTimer;
    const showQuote = (i) => {
      qi = (i + QUOTES.length) % QUOTES.length;
      q.classList.remove("is-in");
      setTimeout(() => {
        $(".quote__text", q).textContent = quoted(QUOTES[qi].text);
        $(".quote__by", q).textContent = ["Said Aoubraim", QUOTES[qi].where].filter(Boolean).join(", ");
        $$(".quote__dots button", q).forEach((b, k) => b.classList.toggle("is-active", k === qi));
        q.classList.add("is-in");
      }, reduceMotion ? 0 : 250);
    };
    $(".quote__dots", q).innerHTML = QUOTES.map((_, k) => `<button aria-label="${tr("Citation", "Quote")} ${k + 1}"></button>`).join("");
    $(".quote__dots", q).addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      clearInterval(qTimer);
      showQuote($$(".quote__dots button", q).indexOf(b));
    });
    showQuote(0);
    if (!reduceMotion) qTimer = setInterval(() => showQuote(qi + 1), 7000);

    /* projects as a catalogue: one flowing grid, each project a short numbered text followed by
       its photographs (1.1, 1.2 …), every photo whole. Hovering a project quiets the others. */
    const cat = $("#homeProjects");
    cat.innerHTML = PROJECTS.map((p, i) => {
      const ids = [p.photo, ...(p.more || [])].slice(0, 4);
      const n = i + 1;
      return `
      <a class="catalog__text" href="project.html?p=${p.id}" data-p="${p.id}">
        <span class="catalog__num">${n}.1–${n}.${ids.length}</span>
        <span class="catalog__title">${enTitle(p) || p.title}</span>
        <span class="catalog__meta">${p.meta}</span>
        <span class="catalog__short">${p.short}</span>
      </a>` + ids.map((id, k) => `
      <button class="catalog__ph" data-photo="${id}" data-list="${ids.join(",")}" data-p="${p.id}" aria-label="${tr("Ouvrir", "Open")} ${PHOTOS[id].title}, ${tr("de", "from")} ${enTitle(p) || p.title}">
        <img src="${md(id)}" alt="${PHOTOS[id].title}" style="aspect-ratio:${RATIOS[id] || 1.5}" loading="lazy" />
        <span class="catalog__num">${n}.${k + 1}</span>
      </button>`).join("");
    }).join("");
    cat.addEventListener("mouseover", (e) => {
      const a = e.target.closest("[data-p]");
      cat.classList.toggle("is-focus", !!a);
      $$("[data-p]", cat).forEach((el) => el.classList.toggle("is-on", !!a && el.dataset.p === a.dataset.p));
    });
    cat.addEventListener("mouseleave", () => cat.classList.remove("is-focus"));
  }

  /* typographic cover when we have no scan of the real one */
  function cover(b) {
    return b.cover
      ? `<div class="cover cover--img"><img src="${b.cover}" alt="${tr("Couverture de", "Cover of")} ${b.title}" loading="lazy" /></div>`
      : `<div class="cover"><span class="cover__title">${b.title}</span>${b.sub ? `<span class="cover__sub">${b.sub}</span>` : ""}<span class="cover__by">Said Aoubraim · ${b.year}</span></div>`;
  }

  /* ================= PROJECTS ================= */
  if (page === "projects") {
    $("#projects").innerHTML = PROJECTS.map((p, i) => {
      const ph = PHOTOS[p.photo];
      return `<article class="project" id="${p.id}" data-photos="${p.photo}">
        <div class="project__main">
        <figure class="project__img" style="margin:0">
          <button data-photo="${p.photo}" aria-label="${tr("Ouvrir", "Open")} ${ph.title}"><img src="${md(p.photo)}" alt="${ph.title}" ${i ? 'loading="lazy"' : ""} /></button>
          <figcaption><span>${ph.title}</span><span class="grey">${ph.note || ""}</span></figcaption>
        </figure>
        <div class="project__body">
          <p class="grey">${pad2(i + 1)} / ${pad2(PROJECTS.length)}</p>
          <h2><a class="project__title" href="project.html?p=${p.id}">${p.title}</a></h2>
          ${enTitle(p) ? `<p class="project__en grey">${enTitle(p)}</p>` : ""}
          <p class="project__meta">${p.meta}</p>
          <div class="project__text">${p.text.map((t) => `<p>${t}</p>`).join("")}</div>
        </div>
        </div>
      </article>`;
    }).join("");
  }

  /* ================= ONE PROJECT (Swiss layout) =================
     A strict 12-column grid: big title flush left, facts and story in columns, then the
     photographs (in colour order, js/order.js) placed on the grid, each whole, numbered. */
  if (page === "project") {
    const i = PROJECTS.findIndex((x) => x.id === new URLSearchParams(location.search).get("p"));
    if (i < 0) { location.replace("projects.html"); return; }
    const p = PROJECTS[i], next = PROJECTS[(i + 1) % PROJECTS.length], n = i + 1;
    document.title = `${p.title} — Said Aoubraim`;
    const seq = (typeof PROJECT_ORDER !== "undefined" && PROJECT_ORDER[p.id]) || [p.photo, ...(p.more || [])];
    const books = BOOKS.filter((b) => b.project === p.id);

    // rows of the grid: [first column, columns wide] for each photo; a portrait gets fewer columns
    const ROWS = [
      [[1, 8], [9, 4]],
      [[4, 9]],
      [[1, 4], [5, 4], [9, 4]],
      [[1, 6], [8, 5]],
      [[1, 9]],
      [[5, 4], [9, 4]],
    ];
    let k = 0, r = 0, rows = "";
    while (k < seq.length) {
      const row = ROWS[r++ % ROWS.length].slice(0, seq.length - k);
      rows += `<div class="sw-row">${row.map(([c, w]) => {
        const id = seq[k++], ar = RATIOS[id] || 1.5;
        if (ar < 1 && row.length < 3) w = Math.max(4, Math.round(w * 0.6));
        return `<figure class="sw-ph${w >= 6 ? " is-wide" : ""}" style="--c:${c};--s:${w}">
          <button data-photo="${id}" aria-label="${tr("Ouvrir", "Open")} ${PHOTOS[id].title}"><img src="${md(id)}" alt="${PHOTOS[id].title}" style="aspect-ratio:${ar}" loading="lazy" /></button>
          <figcaption><span>${n}.${k}</span><span>${PHOTOS[id].title}</span></figcaption>
        </figure>`;
      }).join("")}</div>`;
    }

    const facts = [
      [tr("Projet", "Project"), `${pad2(n)} / ${pad2(PROJECTS.length)}`],
      ...(enTitle(p) ? [["Title", enTitle(p)]] : []),
      ...p.meta.split(" · ").map((m, x) => [x ? "" : tr("À propos", "About"), m]),
      [tr("Photographies", "Photographs"), pad2(seq.length)],
      ...books.map((b) => [tr("Livre", "Book"), `${b.title}, ${b.year}`]),
    ];
    const root = $("#project");
    root.dataset.photos = seq.join(",");
    root.innerHTML = `
      <header class="sw-head">
        <p class="sw-num">${pad2(n)}</p>
        <h1 class="sw-title">${p.title}</h1>
      </header>
      <section class="sw-info">
        <dl class="sw-facts">${facts.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl>
        <div class="sw-text">${p.text.map((x) => `<p>${x}</p>`).join("")}</div>
      </section>
      <section class="sw-photos" aria-label="${tr("Photographies", "Photographs")}">${rows}</section>
      <footer class="sw-next">
        <span class="grey">${tr("Projet suivant", "Next project")}</span>
        <a href="project.html?p=${next.id}">${pad2(PROJECTS.indexOf(next) + 1)} ${next.title} →</a>
      </footer>`;
  }

  /* ================= MAP PAGE =================
     1 · his journey: a typewritten timeline on one hand-drawn line that winds where his life changed
     2 · a minimal world map: his route as numbered stops (Morocco in an enlarged detail);
         a stop opens one photograph and the story of that place */
  if (page === "map") {
    // --- 1 · the journey ---
    const jr = $("#journey");
    jr.innerHTML = `
      <div class="journey__head"><p>Said Aoubraim</p><p class="grey">1957<br />Anti-Atlas, ${tr("Maroc", "Morocco")}</p></div>
      <ol class="journey__list">${JOURNEY.map((e) => `
        <li class="journey__item${e.bend ? " is-bend" : ""}">
          <span class="journey__when">${e.when}</span><span class="journey__dot"></span>
          <span class="journey__what">${e.lines.map((l, k) => k === 0 && e.place
            ? `<button class="journey__place" data-place="${e.place}">${l}</button>` : `<span>${l}</span>`).join("")}</span>
        </li>`).join("")}
      </ol>
      <svg class="journey__line" aria-hidden="true"><path /></svg>`;
    // a hand-drawn line: straight with a little wobble, and a winding road into each big change
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) - 0.5;
    function drawLine() {
      const svg = $(".journey__line", jr), list = $(".journey__list", jr);
      const dots = $$(".journey__dot", jr);
      const box = list.getBoundingClientRect();
      const cx = dots[0].getBoundingClientRect().left - box.left + dots[0].offsetWidth / 2;
      const ys = dots.map((d) => d.getBoundingClientRect().top - box.top + d.offsetHeight / 2);
      svg.style.top = `${list.offsetTop}px`;
      svg.setAttribute("width", box.width);
      svg.setAttribute("height", box.height + 40);
      seed = 7;
      let dd = `M${cx},${ys[0] - 40}`;
      const wob = (y0, y1) => {
        for (let y = y0 + 6; y < y1; y += 6) dd += ` L${(cx + rnd() * 1.6).toFixed(1)},${y.toFixed(1)}`;
        dd += ` L${cx},${y1.toFixed(1)}`;
      };
      wob(ys[0] - 40, ys[0]);
      for (let i = 1; i < ys.length; i++) {
        const y0 = ys[i - 1], y1 = ys[i];
        if (!dots[i].closest(".is-bend")) { wob(y0, y1); continue; }
        // the winding road: a slow S, roughened every few pixels like ink on paper
        const top = y0 + 30, bot = y1 - 30, amp = Math.min(70, box.width * 0.12);
        wob(y0, top);
        for (let y = top; y <= bot; y += 4) {
          const t = (y - top) / (bot - top);
          const x = cx + Math.sin(t * Math.PI * 2) * amp * Math.sin(t * Math.PI) * 1.4 + rnd() * 3;
          dd += ` L${x.toFixed(1)},${y.toFixed(1)}`;
        }
        wob(bot, y1);
      }
      wob(ys[ys.length - 1], ys[ys.length - 1] + 30);
      $("path", svg).setAttribute("d", dd);
    }
    new ResizeObserver(drawLine).observe(jr);
    document.fonts?.ready.then(drawLine);

    // --- 2 · the map: a real, zoomable map drawn in our own quiet style (MapLibre + OpenFreeMap,
    //     OpenStreetMap data): pale land, grey roads, no shop or street names, and his route in brown
    //     with numbered stops, like a walking-route sign ---
    const wm = $("#wmap");
    const BROWN = "#6b4532";
    const stops = MAP_ROUTE.map((id, i) => ({ ...PLACES.find((p) => p.id === id), n: i + 1 }));
    const ll = (p) => [p.coords[1], p.coords[0]]; // [lng, lat]
    const inM = stops.filter((p) => p.scope === "morocco");
    wm.innerHTML = `
      <div class="section__head"><h2>${tr("Carte photographique", "Photography map")}</h2><span class="grey">${tr("Cliquez sur un numéro pour lire l'histoire du lieu", "Click a number to read the story of the place")}</span></div>
      <div class="wmap__grid">
        <div class="wmap__frame">
          <div class="wmap__sign"><span class="wmap__arrow" aria-hidden="true">←</span><span>${tr("Son parcours", "His route")}<br /><span class="wmap__sub">${tr(`${stops.length} lieux, de l'Anti-Atlas au Tibet`, `${stops.length} places, from the Anti-Atlas to Tibet`)}</span></span></div>
          <div class="wmap__map" id="wmapMap" role="application" aria-label="${tr("Carte des lieux photographiés par Said Aoubraim", "Map of the places Said Aoubraim photographed")}"></div>
          <div class="wmap__views" role="group" aria-label="${tr("Vue de la carte", "Map view")}">
            <button class="wmap__view is-on" data-view="morocco">${tr("Maroc", "Morocco")}</button><button class="wmap__view" data-view="world">${tr("Monde", "World")}</button>
          </div>
          <ol class="wmap__legend">${stops.map((p) => `<li><button class="wmap__stop wmap__stop--list" data-id="${p.id}"><b>${p.n}</b>${p.name}</button></li>`).join("")}</ol>
        </div>
        <aside class="wmap__story" id="wmapStory" aria-live="polite"></aside>
      </div>`;

    let map = null;
    const bounds = (list) => list.reduce((b, p) => b.extend(ll(p)), new maplibregl.LngLatBounds(ll(list[0]), ll(list[0])));
    const fit = (view, animate = true) => {
      if (!map) return;
      $$(".wmap__view", wm).forEach((b) => b.classList.toggle("is-on", b.dataset.view === view));
      map.fitBounds(bounds(view === "world" ? stops : inM), { padding: { top: 70, bottom: 50, left: 50, right: 50 }, duration: animate && !reduceMotion ? 1400 : 0 });
    };
    if (window.maplibregl) {
      const name = ["coalesce", ["get", tr("name:fr", "name:en")], ["get", "name:latin"], ["get", "name"]];
      const road = (cls, color, w) => ({
        id: `road-${cls[0]}`, type: "line", source: "omt", "source-layer": "transportation",
        filter: ["in", ["get", "class"], ["literal", cls]],
        layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": color, "line-width": ["interpolate", ["exponential", 1.5], ["zoom"], 5, w[0], 10, w[1], 15, w[2]] },
      });
      map = new maplibregl.Map({
        container: "wmapMap",
        attributionControl: false,
        cooperativeGestures: true, // the page scrolls normally; ctrl/⌘ + scroll (or two fingers) moves the map
        locale: LANG === "en" ? {} : {
          "CooperativeGesturesHandler.WindowsHelpText": "Utilisez Ctrl + molette pour zoomer sur la carte",
          "CooperativeGesturesHandler.MacHelpText": "Utilisez ⌘ + molette pour zoomer sur la carte",
          "CooperativeGesturesHandler.MobileHelpText": "Utilisez deux doigts pour déplacer la carte",
          "NavigationControl.ZoomIn": "Zoomer",
          "NavigationControl.ZoomOut": "Dézoomer",
          "AttributionControl.ToggleAttribution": "Afficher les crédits",
        },
        dragRotate: false,
        pitchWithRotate: false,
        bounds: bounds(inM),
        fitBoundsOptions: { padding: { top: 70, bottom: 50, left: 50, right: 50 } },
        style: {
          version: 8,
          glyphs: "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
          sources: { omt: { type: "vector", url: "https://tiles.openfreemap.org/planet" } },
          layers: [
            { id: "bg", type: "background", paint: { "background-color": "#fbfaf7" } },
            { id: "water", type: "fill", source: "omt", "source-layer": "water", paint: { "fill-color": "#e9e9e6" } },
            { id: "park", type: "fill", source: "omt", "source-layer": "park", paint: { "fill-color": "#f3f3ef" } },
            { id: "building", type: "fill", source: "omt", "source-layer": "building", minzoom: 13, paint: { "fill-color": "#efefeb" } },
            { id: "border", type: "line", source: "omt", "source-layer": "boundary", filter: ["all", ["==", ["get", "admin_level"], 2], ["!=", ["get", "maritime"], 1]],
              paint: { "line-color": "#cfcfca", "line-width": 0.8, "line-dasharray": [3, 2] } },
            road(["minor", "service"], "#ecece8", [0, 0.6, 5]),
            road(["secondary", "tertiary"], "#e1e1dc", [0.3, 1, 6]),
            road(["primary", "trunk"], "#d5d5cf", [0.5, 1.6, 8]),
            road(["motorway"], "#cacac3", [0.7, 2, 9]),
            { id: "country", type: "symbol", source: "omt", "source-layer": "place", filter: ["==", ["get", "class"], "country"],
              layout: { "text-field": name, "text-font": ["Noto Sans Regular"], "text-size": 11, "text-transform": "uppercase", "text-letter-spacing": 0.2 },
              paint: { "text-color": "#b1b1ab" } },
            { id: "city", type: "symbol", source: "omt", "source-layer": "place", filter: ["in", ["get", "class"], ["literal", ["city", "town"]]], minzoom: 5,
              layout: { "text-field": name, "text-font": ["Noto Sans Regular"], "text-size": 11 },
              paint: { "text-color": "#96968f", "text-halo-color": "#fbfaf7", "text-halo-width": 1.5 } },
          ],
        },
      });
      map.addControl(new maplibregl.AttributionControl({ compact: true })); // credits come with the map data
      map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "bottom-right");
      /* the route, drawn like a calm hand-drawn line with a brown pen:
         in Morocco it keeps the general direction of the real roads between the stops (js/routes.js),
         but only their big bends, rounded into soft curves; abroad it is a clean dashed arc */
      const simplify = (pts, tol) => {
        // keep only the big turns of the road (Douglas-Peucker)
        if (pts.length < 3) return pts;
        const [x1, y1] = pts[0], [x2, y2] = pts[pts.length - 1];
        const L = Math.hypot(x2 - x1, y2 - y1) || 1e-9;
        let idx = 0, far = -1;
        for (let k = 1; k < pts.length - 1; k++) {
          const d = Math.abs((y2 - y1) * pts[k][0] - (x2 - x1) * pts[k][1] + x2 * y1 - y2 * x1) / L;
          if (d > far) { far = d; idx = k; }
        }
        if (far < tol) return [pts[0], pts[pts.length - 1]];
        return [...simplify(pts.slice(0, idx + 1), tol).slice(0, -1), ...simplify(pts.slice(idx), tol)];
      };
      const soften = (pts, rounds = 4) => {
        // Chaikin: cut every corner again and again until the line flows; the ends stay on the stops
        for (let r = 0; r < rounds; r++) {
          const out = [pts[0]];
          for (let k = 0; k < pts.length - 1; k++) {
            const [ax, ay] = pts[k], [bx, by] = pts[k + 1];
            out.push([ax * 0.75 + bx * 0.25, ay * 0.75 + by * 0.25], [ax * 0.25 + bx * 0.75, ay * 0.25 + by * 0.75]);
          }
          out.push(pts[pts.length - 1]);
          pts = out;
        }
        return pts;
      };
      const bow = (a, b, k) => {
        // a gentle curve between two stops when there is no road to follow
        const [ax, ay] = a, [bx, by] = b, L = Math.hypot(bx - ax, by - ay) || 1;
        const cx = (ax + bx) / 2 - ((by - ay) / L) * L * k, cy = (ay + by) / 2 + ((bx - ax) / L) * L * k;
        return Array.from({ length: 49 }, (_, n) => { const t = n / 48; return [(1 - t) ** 2 * ax + 2 * (1 - t) * t * cx + t * t * bx, (1 - t) ** 2 * ay + 2 * (1 - t) * t * cy + t * t * by]; });
      };
      const roads = typeof ROUTE_ROADS !== "undefined" ? ROUTE_ROADS : {};
      const legs = [];
      for (let k = 1; k < inM.length; k++) {
        const road = roads[`${inM[k - 1].id}>${inM[k].id}`];
        legs.push(road ? soften(simplify(road, 0.12)) : bow(ll(inM[k - 1]), ll(inM[k]), 0.12));
      }
      const away = [inM.find((p) => p.id === "agadir"), ...stops.filter((p) => p.scope !== "morocco")];
      const far = [];
      for (let k = 1; k < away.length; k++) far.push(bow(ll(away[k - 1]), ll(away[k]), 0.16));
      const fc = (lines) => ({ type: "FeatureCollection", features: lines.map((c) => ({ type: "Feature", geometry: { type: "LineString", coordinates: c } })) });
      map.on("load", () => {
        map.addSource("route", { type: "geojson", data: fc(legs) });
        map.addSource("abroad", { type: "geojson", data: fc(far) });
        const pen = { "line-cap": "round", "line-join": "round" };
        map.addLayer({ id: "abroad", type: "line", source: "abroad", layout: pen, paint: { "line-color": BROWN, "line-width": 2.2, "line-dasharray": [2.5, 2.5] } });
        map.addLayer({ id: "route", type: "line", source: "route", layout: pen, paint: { "line-color": BROWN, "line-width": ["interpolate", ["linear"], ["zoom"], 4, 2.2, 8, 3, 12, 3.6] } });
      });
      // numbered stops: brown rings with brown numbers; the open one is filled brown
      stops.forEach((p) => {
        const el = document.createElement("button");
        el.className = "wmap__stop wmap__pin";
        el.dataset.id = p.id;
        el.textContent = p.n;
        new maplibregl.Marker({ element: el }).setLngLat(ll(p)).addTo(map);
        el.setAttribute("aria-label", `${p.n}. ${p.name} : ${tr("lire son histoire", "read its story")}`); // after addTo, which sets its own label
      });
      $$(".wmap__view", wm).forEach((b) => b.addEventListener("click", () => fit(b.dataset.view)));
    } else {
      $("#wmapMap").innerHTML = `<p class="wmap__off grey">${tr("La carte a besoin d'une connexion internet. La liste des lieux fonctionne quand même.", "The map needs an internet connection. The list of places still works.")}</p>`;
    }
    // opening a place moves the map to it, if it isn't already in view
    const focus = (p) => {
      if (!map) return;
      const inView = map.getBounds().contains(ll(p));
      if (p.scope === "morocco" && !inView) fit("morocco");
      else if (p.scope !== "morocco" && (!inView || map.getZoom() < 3)) {
        $$(".wmap__view", wm).forEach((b) => b.classList.remove("is-on"));
        map.flyTo({ center: ll(p), zoom: 4.5, duration: reduceMotion ? 0 : 1600 });
      }
    };

    const story = $("#wmapStory");
    function openStop(id, scroll) {
      const p = stops.find((s) => s.id === id);
      if (!p) return;
      $$(".wmap__stop", wm).forEach((g) => g.classList.toggle("is-on", g.dataset.id === id));
      // the projects made at this stop: the one set here first, then any whose photographs were taken here
      const own = (x) => [x.photo, ...(x.more || [])];
      const rel = [
        ...PROJECTS.filter((x) => x.place === id),
        ...PROJECTS.filter((x) => x.place !== id && own(x).some((f) => (p.photos || []).includes(f))),
      ];
      const pr = rel.find((x) => x.place === id);
      const ph = pr ? pr.photo : (p.photos || [])[0];
      const year = (JOURNEY.find((e) => e.place === id && /^\d{4}$/.test(e.when)) || {}).when;
      story.innerHTML = `
        <p class="wmap__n">${pad2(p.n)} / ${pad2(stops.length)}</p>
        ${ph
          ? `<button class="wmap__ph" data-photo="${ph}" aria-label="${tr("Ouvrir", "Open")} ${PHOTOS[ph].title}"><img src="${md(ph)}" alt="${PHOTOS[ph].title}" style="aspect-ratio:${RATIOS[ph] || 1.5}" /></button>`
          : `<p class="wmap__year">${year || p.name}</p>`}
        <h3>${p.name}</h3>
        <p class="grey">${p.region}</p>
        <div class="wmap__text">${p.story.map((x) => `<p>${x}</p>`).join("")}</div>
        ${p.quote ? `<blockquote>${quoted(p.quote)}</blockquote>` : ""}
        ${rel.length ? `<div class="wmap__projects">
          <p class="grey">${rel.length > 1 ? tr("Projets réalisés ici", "Projects made here") : tr("Projet réalisé ici", "Project made here")}</p>
          ${rel.map((x) => `<a class="wmap__project" href="project.html?p=${x.id}"><img src="${md(x.photo)}" alt="" /><span>${x.title}<small class="grey">${enTitle(x) || x.meta.split(" · ")[0]}</small></span><b aria-hidden="true">→</b></a>`).join("")}
        </div>` : ""}`;
      history.replaceState(null, "", `#${id}`);
      focus(p);
      if (scroll) wm.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    }
    // on a phone the story sits under the maps: bring it into view
    const toStory = () => matchMedia("(max-width: 1100px)").matches && story.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    wm.addEventListener("click", (e) => { const g = e.target.closest(".wmap__stop"); if (g) { openStop(g.dataset.id); toStory(); } });
    wm.addEventListener("keydown", (e) => {
      const g = e.target.closest(".wmap__stop");
      if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openStop(g.dataset.id); }
    });
    // a place named in the journey opens it on the map
    jr.addEventListener("click", (e) => { const b = e.target.closest("[data-place]"); if (b) openStop(b.dataset.place, true); });
    const start = location.hash.slice(1);
    openStop(stops.some((s) => s.id === start) ? start : stops[0].id, false);
    if (stops.some((s) => s.id === start)) requestAnimationFrame(() => wm.scrollIntoView());
  }

  /* ================= WORK ================= */
  if (page === "work") {
    const order = [
      "22", "05", "21", "tib5", "08", "33", "34", "enf4", "15", "18", "sud7", "26", "07", "tib3", "29", "23",
      "gre2", "11", "04", "sud5", "25", "enf2", "13", "32", "tib2", "30", "sud6", "19", "02", "sur2", "27",
      "gre1", "06", "tib4", "14", "enf1", "20", "sud1", "16", "09", "tib1", "31", "sud4", "12", "gre3", "01",
      "enf5", "24", "sur1", "03", "tib6", "28", "sud8", "10", "enf3", "gre4", "17", "sud2", "tib7", "sur3",
      "sud3", "enf6", "sud9",
    ];
    const count = (c) => (c === "all" ? order.length : order.filter((id) => PHOTOS[id].cat === c).length);
    let filter = new URLSearchParams(location.search).get("series") || "all";
    if (!CATEGORIES.some((c) => c.id === filter)) filter = "all";

    $("#filters").innerHTML = CATEGORIES.map(
      (c) => `<button class="pill" role="tab" data-filter="${c.id}">${c.label}<sup>${count(c.id)}</sup></button>`
    ).join("");

    function render() {
      $$("#filters .pill").forEach((b) => {
        const on = b.dataset.filter === filter;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", on);
      });
      const cat = CATEGORIES.find((c) => c.id === filter);
      const pr = cat.project && project(cat.project);
      $("#seriesNote").innerHTML = pr
        ? `<h2>${pr.title}</h2><p>${pr.short} <a class="ink" href="project.html?p=${pr.id}">${tr("Lire le projet →", "Read about the project →")}</a></p>`
        : cat.note ? `<h2>${cat.label}</h2><p>${cat.note}</p>` : "";

      const list = order.filter((id) => filter === "all" || PHOTOS[id].cat === filter);
      $("#grid").innerHTML = list
        .map((id, i) => `<button class="card" data-i="${i}" style="animation-delay:${Math.min(i, 9) * 35}ms">
            <div class="card__img"><img src="${md(id)}" alt="${PHOTOS[id].title}" loading="lazy" /></div>
            <div class="card__cap"><span>${PHOTOS[id].title}</span><span>${catLabel(id)}</span></div>
          </button>`)
        .join("");
      $("#grid").onclick = (e) => {
        const c = e.target.closest(".card");
        if (c) openLb(list, +c.dataset.i);
      };
    }
    $("#filters").addEventListener("click", (e) => {
      const b = e.target.closest("[data-filter]");
      if (!b) return;
      filter = b.dataset.filter;
      const url = new URL(location);
      filter === "all" ? url.searchParams.delete("series") : url.searchParams.set("series", filter);
      history.replaceState(null, "", url);
      render();
    });
    render();
  }

  /* ================= VISIT ================= */
  if (page === "visit") {
    $("#tickets").innerHTML = VISIT.tickets.map(
      (t, i) => `<label class="ticket">
          <input type="radio" name="ticket" value="${t.id}" ${i === 0 ? "checked" : ""} />
          <span class="ticket__price">${t.price}<small>MAD</small></span>
          <span class="ticket__name">${t.name}</span>
          <span class="ticket__text">${t.text}</span>
          <span class="ticket__pick"><span class="off">${tr("Choisir", "Choose")}</span><span class="on">${tr("Sélectionné ✓", "Selected ✓")}</span></span>
        </label>`
    ).join("");
    const from = Math.min(...VISIT.tickets.map((x) => x.price));
    $("#galFacts").innerHTML = `
      <dt>${tr("Adresse", "Address")}</dt><dd>${VISIT.address}<br /><a class="ink u" href="${VISIT.mapsUrl}" target="_blank" rel="noopener">${tr("Ouvrir dans Maps ↗", "Open in Maps ↗")}</a></dd>
      <dt>${tr("Ouvert", "Open")}</dt><dd>${VISIT.days}</dd>
      <dt>${tr("Séances", "Sessions")}</dt><dd>${VISIT.sessions.join(tr(" et ", " and "))}</dd>
      <dt>${tr("Durée", "Length")}</dt><dd>${VISIT.duration}</dd>
      <dt>${tr("Billet", "Ticket")}</dt><dd>${tr("Dès", "From")} ${from} MAD</dd>`;
    // three photographs, whole, set loosely on the grid like a wall
    const WALL = [["33", 1, 6], ["01", 8, 3], ["tib5", 11, 2]];
    $("#galPhotos").innerHTML = WALL.map(([id, c, n], k) => `
      <figure class="sw-ph" style="--c:${c};--s:${n}">
        <button data-photo="${id}" aria-label="${tr("Ouvrir", "Open")} ${PHOTOS[id].title}"><img src="${md(id)}" alt="${PHOTOS[id].title}" loading="lazy" /></button>
        <figcaption><span>${pad2(k + 1)}</span><span>${PHOTOS[id].title}</span></figcaption>
      </figure>`).join("");
    // opening times as big type
    const [d1, d2] = tr(["Mar", "Sam"], ["Tue", "Sat"]);
    const [hh, mm] = VISIT.duration.match(/\d+/g) || [];
    $("#hours").innerHTML = [
      [`${d1}–${d2}`, tr("Jours", "Days")],
      ...VISIT.sessions.map((x, k) => [x, k ? tr("Séance de l'après-midi", "Afternoon session") : tr("Séance du matin", "Morning session")]),
      [`${hh}h${mm || ""}`, tr("Durée d'une visite, environ", "Each visit, about")],
    ].map(([big, label]) => `<li><strong>${big}</strong><span>${label}</span></li>`).join("");
    $("#session").innerHTML = VISIT.sessions.map((s) => `<option>${s}</option>`).join("");

    // date: from tomorrow, Tuesday to Saturday only
    const date = $("#date");
    const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    const t = new Date(); t.setDate(t.getDate() + 1);
    date.min = iso(t);
    const open = (d) => d.getDay() >= 2 && d.getDay() <= 6;
    date.addEventListener("input", () => {
      const d = new Date(date.value + "T12:00");
      date.setCustomValidity(date.value && !open(d) ? tr("L'atelier est ouvert du mardi au samedi.", "The atelier is open Tuesday to Saturday.") : "");
    });

    const form = $("#book");
    const total = () => {
      const tk = VISIT.tickets.find((x) => x.id === form.ticket.value);
      const n = Math.max(1, +form.people.value || 1);
      $("#total").textContent = `${tk.price * n} MAD`;
    };
    form.addEventListener("input", total);
    total();

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const tk = VISIT.tickets.find((x) => x.id === form.ticket.value);
      const n = Math.max(1, +form.people.value || 1);
      const d = new Date(form.date.value + "T12:00").toLocaleDateString(tr("fr-FR", "en-GB"), { weekday: "long", day: "numeric", month: "long" });
      const msg = [
        tr("Bonjour Said, je souhaite réserver une visite de l'atelier.", "Hello Said, I would like to book a visit to the atelier."),
        `${tk.name}, ${n} ${n > 1 ? tr("personnes", "people") : tr("personne", "person")} (${tk.price * n} MAD)`,
        `${d}, ${form.session.value}`,
        `${tr("Nom", "Name")} : ${form.name.value.trim()}`,
      ].join("\n");
      window.open(`https://wa.me/${VISIT.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
      $("#bookDone").hidden = false;
    });
  }

  /* ================= BIOGRAPHY ================= */
  if (page === "biography") {
    const nAwards = Object.values(AWARDS).flat().length;

    // big numbers that count up once they come into view
    $("#bioNumbers").innerHTML = [
      [73, "+", tr("Salons internationaux", "International salons")],
      [42, "", tr("Pays, 5 continents", "Countries, 5 continents")],
      [nAwards, "", tr("Prix depuis 2007", "Awards since 2007")],
      [BOOKS.length, "", tr("Livres", "Books")],
    ].map(([n, plus, label]) => `<li><strong data-n="${n}">${reduceMotion ? n : 0}</strong><b>${plus}</b><span>${label}</span></li>`).join("");
    if (!reduceMotion) {
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        $$("strong[data-n]", e.target).forEach((el) => {
          const n = +el.dataset.n, t0 = performance.now();
          const tick = (t) => {
            const k = Math.min(1, (t - t0) / 1400);
            el.textContent = Math.round(n * (1 - (1 - k) ** 3));
            if (k < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      }), { threshold: 0.5 });
      io.observe($("#bioNumbers"));
    }

    // what he photographs: one picture per project, set loosely on the grid
    const SPOTS = [[1, 3], [5, 5], [10, 3], [2, 4], [7, 4], [11, 2]];
    $("#bioSubjects").innerHTML = PROJECTS.map((x, k) => {
      const [c, n] = SPOTS[k % SPOTS.length];
      return `<a class="bio-sub" href="project.html?p=${x.id}" style="--c:${c};--s:${n}">
        <img src="${md(x.photo)}" alt="" loading="lazy" style="aspect-ratio:${RATIOS[x.photo] || 1.5}" />
        <span class="bio-sub__cap"><span class="grey">${pad2(k + 1)}</span><span>${x.title}<small class="grey">${x.meta}</small></span></span>
      </a>`;
    }).join("");

    $("#distinctions").innerHTML = DISTINCTIONS.map(([k, v]) => `<li><strong>${k}</strong><span class="grey">${v}</span></li>`).join("");

    // awards: one column per year, one small square per award, then the list year by year
    const years = Object.keys(AWARDS).map(Number);
    const y0 = Math.min(...years), y1 = Math.max(...years);
    const most = Math.max(...Object.values(AWARDS).map((a) => a.length));
    $("#awardsNote").textContent = `${nAwards} ${tr("prix", "prizes")}, ${y0}–${y1}`;
    const chart = $("#awardsChart");
    chart.style.setProperty("--cols", y1 - y0 + 1);
    chart.style.setProperty("--rows", most);
    chart.innerHTML = Array.from({ length: y1 - y0 + 1 }, (_, k) => {
      const y = y0 + k, a = AWARDS[y] || [];
      return `<a class="bio-bar${a.length ? "" : " is-empty"}" ${a.length ? `href="#y${y}"` : ""} tabindex="-1">
        <span class="bio-bar__stack"><span class="bio-bar__n">${a.length || ""}</span>${a.map(() => "<i></i>").join("")}</span>
        <span class="bio-bar__y">${y}</span><span class="bio-bar__ys">’${String(y).slice(2)}</span>
      </a>`;
    }).join("");
    $("#awards").innerHTML = Object.entries(AWARDS).reverse().map(([y, items]) => `
      <div class="bio-year" id="y${y}">
        <p class="bio-year__y">${y}</p>
        <ul>${items.map((t) => {
          const [what, ...where] = t.split(", ");
          return `<li><span>${what}</span><span class="grey">${where.join(", ")}</span></li>`;
        }).join("")}</ul>
      </div>`).join("");
    // pointing at a year in the chart lights up its prizes below
    chart.addEventListener("pointerover", (e) => {
      const y = e.target.closest(".bio-bar")?.getAttribute("href");
      $$(".bio-year", $("#awards")).forEach((el) => el.classList.toggle("is-on", `#${el.id}` === y));
    });
    chart.addEventListener("pointerleave", () => $$(".bio-year.is-on").forEach((el) => el.classList.remove("is-on")));
    const bb = $("#bioBooks");
    bb.innerHTML = BOOKS.map((b) => `
      <li id="book-${b.id}">
        <button class="bk-row" aria-expanded="false" aria-controls="cover-${b.id}"><span>${b.year}</span><span class="ink">${b.title}</span><span>${b.sub || ""}</span></button>
        <div class="bk-row__cover" id="cover-${b.id}"><div>${cover(b)}</div></div>
      </li>`).join("");
    const toggle = (li, open) => {
      const btn = $(".bk-row", li);
      open = open ?? btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", open);
      li.classList.toggle("is-open", open);
    };
    bb.addEventListener("click", (e) => {
      const li = e.target.closest("li");
      if (li) { toggle(li); fl.classList.remove("is-on"); }
    });
    // on a laptop the cover floats beside the pointer while it is over a book
    const fl = document.createElement("div");
    fl.className = "bk-float";
    fl.setAttribute("aria-hidden", "true");
    document.body.appendChild(fl);
    if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
      let over = null;
      bb.addEventListener("pointermove", (e) => {
        const li = e.target.closest("li");
        if (!li || li.classList.contains("is-open")) { fl.classList.remove("is-on"); over = null; return; }
        if (li !== over) { over = li; fl.innerHTML = $(".bk-row__cover > div", li).innerHTML; }
        const x = Math.min(e.clientX + 28, innerWidth - fl.offsetWidth - 16);
        const y = Math.max(12, Math.min(e.clientY - fl.offsetHeight / 2, innerHeight - fl.offsetHeight - 12));
        fl.style.transform = `translate(${x}px, ${y}px)`;
        fl.classList.add("is-on");
      });
      bb.addEventListener("pointerleave", () => { fl.classList.remove("is-on"); over = null; });
    }
    // arriving from a project's "The book →" link opens that book
    const fromHash = () => {
      const li = location.hash.startsWith("#book-") && document.getElementById(location.hash.slice(1));
      if (li) { toggle(li, true); li.scrollIntoView({ block: "center" }); }
    };
    addEventListener("hashchange", fromHash);
    fromHash();
  }

  /* ================= CONTACT ================= */
  if (page === "contact") {
    const form = $("#write");
    const WORK = [
      [tr("Commande", "Commission"), tr("Commandes", "Commissions"), tr("Reportages documentaires et portraits au Maroc : patrimoine, villages, personnes et lieux, pour des institutions, des marques ou des particuliers.", "Documentary and portrait work in Morocco: heritage, villages, people and places, for institutions, brands or private clients.")],
      [tr("Exposition", "Exhibition"), tr("Expositions", "Exhibitions"), tr("Présenter l'une de ses séries (Imilchil, le Tibet, les greniers, le Sud) dans une galerie, un festival, un musée ou un centre culturel.", "Show one of his series (Imilchil, Tibet, the granaries, the south) in a gallery, festival, museum or cultural centre.")],
      [tr("Atelier ou conférence", "Workshop or talk"), tr("Ateliers & conférences", "Workshops & talks"), tr("Professeur pendant trente ans, il enseigne aujourd'hui à l'institut de journalisme d'Agadir : ateliers, sorties photo et conférences pour écoles, clubs et groupes.", "A teacher for thirty years, he now teaches at Agadir's institute of journalism: workshops, photo walks and talks for schools, clubs and groups.")],
      [tr("Livres et édition", "Books and publishing"), tr("Livres & édition", "Books & publishing"), tr("Des photographies pour des livres, des magazines et des éditions, ou un nouveau livre à faire ensemble.", "Photographs for books, magazines and editions, or a new book made together.")],
      [tr("Film ou recherche", "Film or research"), tr("Film & recherche", "Film & research"), tr("Guide et collaborateur pour les équipes de documentaires et les chercheurs qui travaillent sur le patrimoine amazigh et le Sud marocain.", "A guide and collaborator for documentary teams and researchers working on Amazigh heritage and southern Morocco.")],
      [tr("Achat d'un tirage", "Buying a print"), tr("Tirages", "Prints"), tr("Acheter le tirage d'une photographie vue sur le site ou à l'atelier.", "Buy a print of a photograph you saw on the site or at the atelier.")],
    ];
    $("#ctWork").innerHTML = WORK.map(([subj, name, text]) =>
      `<li><h3>${name}</h3><p class="grey">${text}</p><button type="button" class="ct-work__ask" data-subject="${subj}">${tr("En parler →", "Ask about this →")}</button></li>`).join("");
    $("#ctSubject").innerHTML = [`<option value="">${tr("Autre chose", "Something else")}</option>`,
      ...WORK.map(([subj]) => `<option>${subj}</option>`), `<option>${tr("Presse", "Press")}</option>`].join("");
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-subject]");
      if (!b) return;
      form.subject.value = b.dataset.subject;
      $("#ct-send").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      setTimeout(() => form.name.focus({ preventScroll: true }), reduceMotion ? 0 : 600);
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const subject = form.subject.value || tr("Message depuis le site", "Message from the website");
      const body = `${form.message.value.trim()}\n\n${form.name.value.trim()}`;
      location.href = `mailto:aoubraimsaid@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }
})();
