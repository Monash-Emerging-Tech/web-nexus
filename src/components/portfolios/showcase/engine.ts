/* eslint-disable */
// @ts-nocheck
// Projects page motion: cursor camera on the tiles, the cinematic zoom into a
// project (fly -> pixel dissolve -> title card -> horizontal story), overscroll
// into the next project, and the reverse zoom back to the grid.
// Plain DOM code driven by one requestAnimationFrame loop; mountShowcase()
// returns a cleanup that removes every listener and stops the loop.

import type { ShowcaseProject } from "./data";

const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const SOON = '<span class="soon">Details coming soon</span>';
const arrow = '<svg class="arr" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" aria-hidden="true"><path d="M2 8h12M9 3l5 5-5 5"/></svg>';
const rollName = (t) => `<span class="name">${arrow}<span class="roll">${[...t].map((c, i) => `<span class="ch" style="--d:${i * 18}ms"><span>${esc(c)}</span><span>${esc(c)}</span></span>`).join("")}</span></span>`;
const lerp = (a, b, t) => a + (b - a) * t;

export function mountShowcase(root: HTMLElement, layer: HTMLElement, P: ShowcaseProject[]): () => void {
  let alive = true;
  const offs = [];
  const on = (t, type, fn, o) => { t.addEventListener(type, fn, o); offs.push(() => t.removeEventListener(type, fn, o)); };
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const $ = (s) => root.querySelector(s) || layer.querySelector(s);
  const html = document.documentElement;

  const page = $("#page"), grid = $("#grid"), fx = $("#fx"), fxImg = fx.querySelector("img"), dis = $("#dis"), black = $("#black"),
    detail = $("#detail"), track = $("#track"), bar = $("#bar"), card = $("#card");
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* one camera: the cursor moves every image a little, the focused one more */
  const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
  on(window, "pointermove", (e) => { mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5; }, { passive: true });
  const tiles = [...grid.querySelectorAll(".tile")].map((tile) => {
    const m = tile.querySelector(".media"), img = m.querySelector("img");
    const s = { tile, m, img, focus: false, lx: 0, ly: 0, x: 0, y: 0, sc: 1 };
    on(tile, "pointerenter", () => { s.focus = true; tile.classList.add("is-focus"); grid.classList.add("has-focus"); rack(img); });
    on(tile, "pointermove", (e) => { const r = m.getBoundingClientRect(); s.lx = Math.max(-0.5, Math.min(0.5, (e.clientX - r.left) / r.width - 0.5)); s.ly = Math.max(-0.5, Math.min(0.5, (e.clientY - r.top) / r.height - 0.5)); });
    on(tile, "pointerleave", () => { s.focus = false; tile.classList.remove("is-focus"); grid.classList.remove("has-focus"); });
    on(tile, "click", (e) => { e.preventDefault(); open(+tile.dataset.i, m); });
    on(tile, "keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(+tile.dataset.i, m); } });
    return s;
  });
  function rack(img) { if (RM || !img) return; img.animate([{ filter: "blur(7px) brightness(1.15)" }, { filter: "blur(0) brightness(1)" }], { duration: 850, easing: "cubic-bezier(.16,1,.3,1)" }); }

  /* the MNET cube: the site's own glb, painted back-to-front on a 2D canvas (flat and unlit, like the original) */
  const cubeCanvas = (sel) => { const canvas = $(sel + " canvas"); return { canvas, ctx: canvas.getContext("2d") }; };
  const gcube = cubeCanvas("#mark"), dcube = cubeCanvas("#dmark");
  let MESH = null;
  fetch("/assets/mnetcube.glb").then((r) => r.arrayBuffer()).then((buf) => {
    const dv = new DataView(buf), jl = dv.getUint32(12, true), json = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, jl)));
    const bin = 20 + jl + 8, acc = (i) => { const a = json.accessors[i], v = json.bufferViews[a.bufferView], o = bin + (v.byteOffset || 0) + (a.byteOffset || 0);
      return a.componentType === 5126 ? new Float32Array(buf.slice(o, o + a.count * 12)) : new Uint16Array(buf.slice(o, o + a.count * 2)); };
    const toS = (c) => Math.round(255 * Math.pow(Math.max(0, c), 1 / 2.2));
    MESH = json.meshes[0].primitives.map((p) => { const c = json.materials[p.material].pbrMetallicRoughness.baseColorFactor;
      return { pos: acc(p.attributes.POSITION), idx: acc(p.indices), col: `rgb(${toS(c[0])},${toS(c[1])},${toS(c[2])})` }; });
    if (RM && alive) { drawCube(gcube, 0); drawCube(dcube, 0); }
  }).catch(() => {});
  function drawCube(cb, T) {
    if (!MESH) return; const cv = cb.canvas, r = cv.getBoundingClientRect(); if (!r.width) return;
    const dpr = Math.min(devicePixelRatio || 1, 2), W = Math.round(r.width * dpr), H = Math.round(r.height * dpr);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    const c = cb.ctx, t = (T || 0) / 1000, ay = t * 0.35 + mouse.sx * 0.6, ax = -0.55 + Math.sin(t * 0.4) * 0.08 + mouse.sy * 0.35;
    const cy = Math.cos(ay), sy = Math.sin(ay), cx = Math.cos(ax), sx = Math.sin(ax), S = W * 0.26, D = 5.2, tris = [];
    for (const m of MESH) { const Pp = m.pos, pr = new Float32Array(Pp.length);
      for (let k = 0; k < Pp.length; k += 3) { const x = Pp[k], y = Pp[k + 1], z = Pp[k + 2], x1 = x * cy + z * sy, z1 = -x * sy + z * cy, y2 = y * cx - z1 * sx, z2 = y * sx + z1 * cx, f = D / (D - z2);
        pr[k] = W / 2 + x1 * S * f; pr[k + 1] = H / 2 - y2 * S * f; pr[k + 2] = z2; }
      for (let k = 0; k < m.idx.length; k += 3) { const a = m.idx[k] * 3, b = m.idx[k + 1] * 3, d = m.idx[k + 2] * 3;
        tris.push([pr[a], pr[a + 1], pr[b], pr[b + 1], pr[d], pr[d + 1], (pr[a + 2] + pr[b + 2] + pr[d + 2]) / 3, m.col]); } }
    tris.sort((p, q) => p[6] - q[6]); c.clearRect(0, 0, W, H); c.lineJoin = "round"; c.lineWidth = dpr * 0.6;
    for (const q of tris) { c.fillStyle = c.strokeStyle = q[7]; c.beginPath(); c.moveTo(q[0], q[1]); c.lineTo(q[2], q[3]); c.lineTo(q[4], q[5]); c.closePath(); c.fill(); c.stroke(); }
  }

  /* starfield for the project backdrop: fixed seed so it never jumps between projects */
  { let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647; let s = '<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">';
    for (let i = 0; i < 260; i++) { const r = rnd() < 0.9 ? 0.5 + rnd() * 0.8 : 1.2 + rnd() * 1.1, o = (0.25 + rnd() * 0.7).toFixed(2), tw = rnd() < 0.12;
      s += `<circle cx="${(rnd() * 1600).toFixed(1)}" cy="${(rnd() * 1000).toFixed(1)}" r="${r.toFixed(2)}" fill="#fff" fill-opacity="${o}"${tw ? ` class="tw" style="animation-delay:${(rnd() * 3).toFixed(2)}s"` : ""}/>`; }
    $("#stars").innerHTML = s + "</svg>"; }
  const BG = [...layer.querySelectorAll(".bgx>*")].map((el) => ({ el, k: el.id === "stars" ? 0.25 : el.classList.contains("gridx") ? 0.5 : el.classList.contains("pl2") ? 0.7 : 1 }));

  /* one animation loop for both views */
  let cams = [], loopId = 0;
  function loop(T) {
    if (!alive) return;
    mouse.sx = lerp(mouse.sx, mouse.x, 0.06); mouse.sy = lerp(mouse.sy, mouse.y, 0.06);
    if (detail.classList.contains("open")) {
      drawCube(dcube, T);
      for (const b of BG) b.el.style.transform = `translate3d(${(-mouse.sx * 30 - track.scrollLeft * 0.025) * b.k}px,${-mouse.sy * 20 * b.k}px,0)`;
      const vw = innerWidth;
      for (const k of cams) { const b = k.box.getBoundingClientRect(); if (b.right < 0 || b.left > vw) continue;
        const off = (b.left + b.width / 2 - vw / 2) / vw; k.x = lerp(k.x, (-off * 50 - mouse.sx * 22) * k.s, 0.08); k.y = lerp(k.y, -mouse.sy * 16 * k.s, 0.08);
        k.el.style.transform = `translate3d(${k.x}px,${k.y}px,0)`; }
      over = Math.max(0, over - 6); paintOver();
    } else {
      drawCube(gcube, T);
      for (const s of tiles) {
        const tx = s.focus ? s.lx : mouse.sx * 0.45, ty = s.focus ? s.ly : mouse.sy * 0.45, ts = s.focus ? 1.07 : 1;
        s.x = lerp(s.x, tx, 0.07); s.y = lerp(s.y, ty, 0.07); s.sc = lerp(s.sc, ts, 0.07);
        s.img.style.transform = `translate3d(${-s.x * 26}px,${-s.y * 18}px,0) scale(${s.sc})`;
        s.m.style.transform = `perspective(1100px) rotateY(${s.x * (s.focus ? 4 : 1.5)}deg) rotateX(${-s.y * (s.focus ? 4 : 1.5)}deg)`;
      }
    }
    loopId = requestAnimationFrame(loop);
  }
  if (!RM) loopId = requestAnimationFrame(loop);

  /* shared helpers: cover-draw an image to a canvas, pixel dissolve in either direction, the title card */
  function coverCanvas(img) { const W = innerWidth, H = innerHeight, c = document.createElement("canvas"); c.width = W; c.height = H;
    const s = Math.max(W / img.naturalWidth, H / img.naturalHeight), w = img.naturalWidth * s, h = img.naturalHeight * s; c.getContext("2d").drawImage(img, (W - w) / 2, (H - h) / 2, w, h); return c; }
  async function pixels(img, dir) { /* 'out': image -> black, 'in': black -> image */
    const W = innerWidth, H = innerHeight, c = dis.getContext("2d"), src = coverCanvas(img);
    dis.width = W; dis.height = H;
    if (dir === "out") c.drawImage(src, 0, 0); else { c.fillStyle = "#000"; c.fillRect(0, 0, W, H); }
    dis.style.display = "block";
    if (RM) { if (dir === "in") c.drawImage(src, 0, 0); return; }
    const B = Math.max(12, Math.round(W / 110)), cols = Math.ceil(W / B), rows = Math.ceil(H / B), n = cols * rows, ord = new Uint32Array(n);
    for (let k = 0; k < n; k++) ord[k] = k;
    for (let k = n - 1; k > 0; k--) { const j = (Math.random() * (k + 1)) | 0; [ord[k], ord[j]] = [ord[j], ord[k]]; }
    const dur = dir === "out" ? 900 : 700, t0 = performance.now(); let done = 0; c.fillStyle = "#000";
    await new Promise((res) => { const step = (t) => { if (!alive) return res(); const q = Math.min(1, (t - t0) / dur), to = Math.floor(n * (dir === "out" ? q * q : 1 - (1 - q) * (1 - q)));
      for (; done < to; done++) { const k = ord[done], x = (k % cols) * B, y = ((k / cols) | 0) * B; if (dir === "out") c.fillRect(x, y, B, B); else c.drawImage(src, x, y, B, B, x, y, B, B); }
      if (q < 1) requestAnimationFrame(step); else res(); }; requestAnimationFrame(step); });
  }
  async function titleCard(i) {
    $("#cardname").textContent = P[i].t.toUpperCase();
    card.style.display = "flex";
    await card.animate([{ opacity: 0, transform: "translateY(14px)", filter: "blur(8px)" }, { opacity: 1, transform: "none", filter: "blur(0)", offset: 0.3 }, { opacity: 1, transform: "none", filter: "blur(0)", offset: 0.75 }, { opacity: 0, transform: "translateY(-10px)", filter: "blur(6px)" }], { duration: RM ? 10 : 1400, easing: "ease-in-out" }).finished.catch(() => {});
    card.style.display = "none";
  }

  /* the camera move: the frame flies between a rect and the full screen, banking a little; edges motion-blur */
  const E = "cubic-bezier(.76,0,.18,1)";
  function fly(r, toFull, D) {
    const W = innerWidth, H = innerHeight, mid = (a, b) => lerp(a, b, 0.58);
    const small = { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px", borderRadius: "15px", transform: "perspective(1400px) rotateX(0deg) rotateY(0deg) rotateZ(0deg)" };
    const full = { left: "0px", top: "0px", width: W + "px", height: H + "px", borderRadius: "0px", transform: "perspective(1400px) rotateX(0deg) rotateY(0deg) rotateZ(0deg)" };
    const bank = { left: mid(r.left, 0) + "px", top: mid(r.top, 0) + "px", width: mid(r.width, W) + "px", height: mid(r.height, H) + "px", borderRadius: "10px", transform: `perspective(1400px) rotateX(${toFull ? 5 : -4}deg) rotateY(${toFull ? -4 : 4}deg) rotateZ(${toFull ? -1.4 : 1.2}deg)`, offset: 0.5 };
    const a = fx.animate(toFull ? [small, bank, full] : [full, bank, small], { duration: D, easing: E, fill: "forwards" });
    const img = toFull ? [{ transform: "scale(1.14)", filter: "blur(0px)" }, { transform: "scale(1.22) rotate(.6deg)", filter: "blur(3px)", offset: 0.45 }, { transform: "scale(1)", filter: "blur(0px)" }]
      : [{ transform: "scale(1)", filter: "blur(0px)" }, { transform: "scale(1.2) rotate(-.6deg)", filter: "blur(3px)", offset: 0.55 }, { transform: "scale(1.07)", filter: "blur(0px)" }];
    fxImg.animate(img, { duration: D, easing: E, fill: "forwards" });
    fx.querySelector(".edge").animate([{ opacity: 0 }, { opacity: 1, offset: 0.45 }, { opacity: 0 }], { duration: D, easing: "ease-in-out", fill: "forwards" });
    fx.querySelector(".warp").animate([{ opacity: 0, transform: `scale(${toFull ? 1.2 : 0.85}) rotate(0deg)` }, { opacity: 0.5, transform: "scale(1) rotate(4deg)", offset: 0.45 }, { opacity: 0, transform: `scale(${toFull ? 0.85 : 1.2}) rotate(8deg)` }], { duration: D, easing: "ease-in-out", fill: "forwards" });
    fx.querySelector(".tint").animate([{ opacity: 0 }, { opacity: 0.8, offset: 0.45 }, { opacity: 0 }], { duration: D, easing: "ease-in-out", fill: "forwards" });
    return a.finished.catch(() => {});
  }
  const resetFx = () => { fx.getAnimations({ subtree: true }).forEach((a) => a.cancel()); fx.style.display = "none"; };
  const lock = (v) => html.classList.toggle("pshow-locked", v);
  const setHash = (id) => { try { history.replaceState(history.state, "", id ? "#" + id : location.pathname + location.search); } catch (e) {} };

  /* enter: zoom in -> pixels out -> black + title card -> story */
  let busy = false, cur = -1;
  async function open(i, fromEl) {
    if (busy) return; busy = true; const p = P[i];
    lock(true);
    const r = fromEl.getBoundingClientRect();
    fxImg.src = p.img; await fxImg.decode().catch(() => {});
    if (!alive) return;
    fx.style.display = "block"; fromEl.style.visibility = "hidden";
    if (!detail.classList.contains("open")) page.classList.add("away");
    await fly(r, true, RM ? 10 : 1400); await wait(RM ? 0 : 160);
    if (!alive) return;
    black.style.display = "block"; detail.classList.remove("open", "in");
    dis.style.display = "block"; resetFx();
    await pixels(fxImg, "out"); dis.style.display = "none";
    fromEl.style.visibility = "";
    await Promise.all([titleCard(i), wait(1000)]);
    if (!alive) return;
    render(i); black.style.display = "none";
    detail.classList.add("open"); detail.setAttribute("aria-hidden", "false"); fitHero();
    track.scrollLeft = 0; target = 0; over = 0;
    requestAnimationFrame(() => requestAnimationFrame(() => detail.classList.add("in")));
    track.focus({ preventScroll: true });
    setHash(p.id);
    busy = false;
  }

  /* back: the entrance in reverse: black, pixels rebuild the image, the frame flies back into its tile */
  async function close() {
    if (busy || !detail.classList.contains("open")) return; busy = true;
    const s = tiles[cur], p = P[cur];
    black.style.display = "block"; detail.classList.remove("open", "in"); detail.setAttribute("aria-hidden", "true");
    await wait(RM ? 0 : 450);
    if (!alive) return;
    page.style.transition = "none"; page.classList.remove("away");
    lock(false); s.tile.scrollIntoView({ block: "center" }); lock(true);
    const r = s.m.getBoundingClientRect();
    page.classList.add("away"); void page.offsetWidth; page.style.transition = "";
    s.m.style.visibility = "hidden";
    fxImg.src = p.img; await fxImg.decode().catch(() => {});
    await pixels(fxImg, "in");
    if (!alive) return;
    fx.style.display = "block"; Object.assign(fx.style, { left: "0px", top: "0px", width: innerWidth + "px", height: innerHeight + "px" });
    dis.style.display = "none"; black.style.display = "none";
    page.classList.remove("away");
    await fly(r, false, RM ? 10 : 1300);
    s.m.style.visibility = ""; resetFx();
    lock(false); s.tile.focus({ preventScroll: true }); rack(s.img);
    setHash(null);
    busy = false;
  }
  on($("#back"), "click", close);
  on(window, "keydown", (e) => { if (e.key === "Escape") close(); });

  /* the story: a horizontal film strip; keep scrolling past the end to dive into the next project */
  function render(i) {
    cur = i; const p = P[i], ni = (i + 1) % P.length, n = P[ni];
    const feats = p.built.filter(Boolean);
    const extra = p.module && p.module.items ? `<dl class="more-info">${p.module.items.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : "";
    const gal = p.gallery && p.gallery.length ? p.gallery : [];
    const poster = (src) => esc(src.replace(/\.mp4$/i, ".jpg"));
    const yt = (src, cap) => `<iframe src="https://www.youtube-nocookie.com/embed/${esc(src.slice(8))}?rel=0&modestbranding=1&playsinline=1" title="${esc(cap)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe>`;
    const media = (src, cap, mode) => /^youtube:/.test(src) ? yt(src, cap) : /\.mp4$/i.test(src)
      ? (mode === "player"
        ? `<video src="${esc(src)}" poster="${poster(src)}" controls playsinline preload="metadata" aria-label="${esc(cap)}"></video>`
        : `<video src="${esc(src)}" poster="${poster(src)}" muted loop playsinline autoplay preload="metadata" aria-label="${esc(cap)}"></video>`)
      : `<img src="${esc(src)}" alt="${esc(cap)}" loading="lazy">`;
    const mpanel = ([src, cap, r, mode]) => `<div class="pan p-media${(r || 1.5) > 2.2 ? " wide" : ""}" style="--r:${r || 1.5}"><figure class="cam${/^youtube:/.test(src) ? " yt" : ""}">${media(src, cap, mode)}</figure>${cap ? `<p class="ctx">${esc(cap)}</p>` : ""}</div>`;
    const row = (k, v) => (v ? `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>` : "");
    const texts = [
      p.problem && `<div class="pan p-col p-wide"><section><h3>Why it matters</h3>${String(p.problem).split(/\n\s*\n/).map((t) => `<p>${esc(t)}</p>`).join("")}</section></div>`,
      (feats.length || extra) && `<div class="pan p-col p-wide"><section><h3>What we built</h3>${feats.length ? `<ul class="feats">${feats.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}${extra}</section></div>`,
      p.next && `<div class="pan p-col p-wide"><section><h3>${esc(p.nextLabel || "What’s next")}</h3><p>${esc(p.next)}</p></section></div>`,
      (p.tools || p.showcase) && `<div class="pan p-col">${p.tools ? `<section><h3>Tools</h3><dl class="meta">${p.tools.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></section>` : ""}${p.showcase ? `<section><h3>Showcased at</h3><ul class="feats">${p.showcase.map(([e, d]) => `<li><strong>${esc(e)}</strong><br><span class="sub">${esc(d)}</span></li>`).join("")}</ul></section>` : ""}</div>`,
    ].filter(Boolean);
    /* context, then a picture or clip, then more context */
    let flow = ""; for (let k = 0; k < Math.max(texts.length, gal.length); k++) { if (texts[k]) flow += texts[k]; if (gal[k]) flow += mpanel(gal[k]); }
    const person = (m) => { const [name, role = ""] = String(m).split(" — "); return /project lead/i.test(role) ? `<li>${esc(name)} <span class="sub">— Project lead</span></li>` : `<li>${esc(name)}</li>`; };
    track.innerHTML = `
  <div class="pan p-col p-intro"><h2>${esc(p.t.toUpperCase())}</h2>
    ${p.pitch ? `<p class="lead">${esc(p.pitch)}</p>` : ""}
    ${p.about ? `<p class="about">${esc(p.about)}</p>` : ""}
    <dl class="meta">${row("Platform", p.platform)}${row("Lead", p.lead)}${row("Partners", p.partner)}</dl></div>
  <div class="pan p-img"><figure class="cam"><img src="${esc(p.img)}" alt="${esc(p.t)}"></figure></div>
  ${flow}
  <div class="pan p-col p-team"><section><h3>Team</h3>
    ${p.team.length ? `<ul class="people">${p.team.map(person).join("")}</ul>` : `<p>${SOON}</p>`}</section>
    ${p.links.length ? `<div class="lnk">${p.links.map(([l, u]) => `<a class="btn" href="${esc(u)}" target="_blank" rel="noopener">${esc(l).toUpperCase()} ↗</a>`).join("")}</div>` : ""}</div>
  <div class="pan p-next" id="next" tabindex="0" role="link" aria-label="Next project: ${esc(n.t)}">
    <div class="media"><img src="${esc(n.img)}" alt="${esc(n.t)}"><span class="open-btn" aria-hidden="true">OPEN PROJECT →</span></div>${rollName(n.t)}
    <div class="enter"><div class="bar"><i id="enterbar"></i></div></div></div>`;
    cams = [...track.querySelectorAll("figure.cam img,.p-next .media img")].map((el) => ({ el, box: el.parentElement, x: 0, y: 0, s: el.closest(".p-media") ? 0.25 : el.closest(".p-img") ? 0 : 1 }));
    fitHero = () => fitCover(track.querySelector(".p-img img"));
    const hero = track.querySelector(".p-img img");
    if (hero.complete) fitHero(); else hero.addEventListener("load", fitHero, { once: true });
    const nx = $("#next");
    nx.addEventListener("click", () => { if (!dragged) goNext(); });
    nx.addEventListener("keydown", (e) => { if (e.key === "Enter") goNext(); });
    nx.addEventListener("pointerenter", () => rack(nx.querySelector("img")));
  }
  /* the cover inside a project shows at its own size, only scaled down to fit the space */
  let fitHero = () => {};
  function fitCover(img) {
    if (!img || !img.naturalWidth) return;
    const pan = img.closest(".p-img"), H = pan.clientHeight, W = Math.min(innerWidth * 0.86, 1280);
    if (!H) return; /* not laid out yet: sized again once the story is open */
    const k = Math.min(1, H / img.naturalHeight, W / img.naturalWidth);
    img.style.width = Math.round(img.naturalWidth * k) + "px"; img.style.height = Math.round(img.naturalHeight * k) + "px";
  }
  on(window, "resize", () => fitHero());
  function goNext() { if (busy) return; over = 0; open((cur + 1) % P.length, $("#next .media")); }

  /* smooth wheel -> sideways; at the end, extra scroll charges the dive into the next project */
  let target = 0, raf = 0, dragged = false, over = 0; const OVER = 1100;
  const max = () => track.scrollWidth - track.clientWidth;
  function paintOver() { const b = $("#enterbar"); if (!b) return; b.style.width = Math.min(100, (over / OVER) * 100) + "%"; }
  function push(v) { if (busy) return; if (target >= max() - 2 && v > 0) { over += v; paintOver(); if (over >= OVER) goNext(); return; } glide(target + v); }
  const tick = () => { const d = target - track.scrollLeft; if (Math.abs(d) < 0.5) { track.scrollLeft = target; raf = 0; return; } track.scrollLeft += d * 0.085; raf = requestAnimationFrame(tick); };
  const glide = (v) => { target = Math.max(0, Math.min(max(), v)); if (RM) { track.scrollLeft = target; return; } if (!raf) raf = requestAnimationFrame(tick); };
  on(track, "wheel", (e) => { e.preventDefault(); const v = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX; push(v * 1.1); }, { passive: false });
  on(track, "scroll", () => { if (!raf) target = track.scrollLeft; const m = max(); bar.style.width = (m ? (track.scrollLeft / m) * 100 : 0) + "%"; });
  let sx0 = 0, sl0 = 0, down = false, lastX = 0;
  on(track, "pointerdown", (e) => { if (e.pointerType !== "mouse") return; down = true; dragged = false; sx0 = lastX = e.clientX; sl0 = track.scrollLeft; track.classList.add("drag"); });
  on(window, "pointermove", (e) => { if (!down) return; const dx = e.clientX - sx0; if (Math.abs(dx) > 4) dragged = true; cancelAnimationFrame(raf); raf = 0;
    if (track.scrollLeft >= max() - 2 && e.clientX < lastX) { over += (lastX - e.clientX) * 2; paintOver(); if (over >= OVER) { down = false; goNext(); } }
    track.scrollLeft = sl0 - dx; target = track.scrollLeft; lastX = e.clientX; });
  on(window, "pointerup", () => { down = false; track.classList.remove("drag"); setTimeout(() => (dragged = false), 0); });
  let tx0 = 0; on(track, "touchstart", (e) => { tx0 = e.touches[0].clientX; }, { passive: true });
  on(track, "touchmove", (e) => { const x = e.touches[0].clientX; if (track.scrollLeft >= max() - 2 && x < tx0) { over += (tx0 - x) * 2.5; paintOver(); if (over >= OVER) goNext(); } tx0 = x; }, { passive: true });
  on(track, "keydown", (e) => { const k = track.clientWidth * 0.6; if (e.key === "ArrowRight") { e.preventDefault(); push(k); } if (e.key === "ArrowLeft") { e.preventDefault(); glide(target - k); } });

  /* deep link: /portfolios#brainxr opens straight to that project's story */
  const h = location.hash.slice(1), k = P.findIndex((p) => p.id === h);
  if (k >= 0) { lock(true); page.classList.add("away"); render(k); detail.classList.add("open", "in"); detail.setAttribute("aria-hidden", "false"); fitHero(); }

  return () => {
    alive = false;
    cancelAnimationFrame(loopId); cancelAnimationFrame(raf);
    offs.forEach((f) => f());
    lock(false);
  };
}
