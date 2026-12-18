/* ==========================================================================
   陈岳钧 · 游戏策划作品集 —— project-first interaction layer
   Data: data/ssr-docs.js · data/docs-index.js · data/voice-data.js
   Works offline (file://): document bodies lazy-load via <script> injection.
   ========================================================================== */
(() => {
  "use strict";

  let SSR = [], DOCS = [], VOICES = [];
  let ssrById = {}, docById = {}, voiceById = {}, voiceBySsr = {};

  const PROJ = { fz: "风之痕迹", xx: "在研国风 MMO", fam: "万世仙谱", mcn: "我推的主播·像素工坊" };
  const EL = {
    火: ["fire", "var(--el-fire)"], 风: ["wind", "var(--el-wind)"], 水: ["water", "var(--el-water)"],
    土: ["earth", "var(--el-earth)"], 光: ["light", "var(--el-light)"], 暗: ["dark", "var(--el-dark)"],
  };
  const elOf = (s) => EL[(s.element || "")[0]] || ["none", "var(--muted)"];

  const XX_CAST = [
    { name: "主角", tag: "穿越者 · 视角中心", img: "assets/xx_protag.webp", role: "太玄剑宗北脉弟子 · 异血宿主",
      traits: "机灵、财迷、嘴贫、惜命、护短、恩怨分明。习惯套用修仙网文套路却屡屡翻车；对陌生同门先算账压价，对救命恩人与同伴毫不退缩，极善借势反讽。",
      boundary: "初测为「下品无属性灵根」，后文自称「中品」但未见升品过程，不得写死已晋升；丹师考核靠炉老控火，不等于自身丹术天赋极高。" },
    { name: "白清心", tag: "正道标杆 · 开篇恩人", img: "assets/xx_baiqingxin.webp", role: "太玄剑宗内门师姐 · 宗规维护者", voice: "xx-baiqingxin",
      traits: "认真负责、讲规矩、重因果。开篇救下被陨石砸中的主角；坊市以宗规而非私怨制止施压；被主角救下后坦荡赠出金翅鹏蛋，认为性命重于宝物。",
      boundary: "剧情 1.0 未明示其师承、修为与职务，禁止脑补为「柳玉笛弟子」或「执法堂负责人」，为后续扩展留白。" },
    { name: "苏遗墨", tag: "核心羁绊 · 灵田伙伴", img: "assets/xx_suyimo.webp", role: "苏家灭门幸存者 · 木灵根觉醒", voice: "xx-suyimo",
      traits: "温柔坚韧、知恩图报、隐忍重仇。托付祖传须弥瓶并倾力经营灵田；被判无灵根仍坚持打坐；护院遭重创后被救回，觉醒木灵根。",
      boundary: "多次自称愿为奴婢，但主角明确以师兄妹相称，不可定为奴仆或提前写死道侣关系。" },
    { name: "炉老", tag: "毒舌导师 · 丹道引擎", img: "assets/xx_lulao.webp", role: "大丹神君残魄 × 丹炉器灵", voice: "xx-lulao",
      traits: "嘴毒自负、见识广博、精于交易却重底线。总爱毒舌嫌弃主角，以精血交换丹术指导；关键时刻真出丹救命，愿陪主角共患难。",
      boundary: "与主角属导师式交易合作，无正式拜师礼；本人也分不清残魄与器灵的边界，严禁简化为听话器灵。" },
    { name: "周诗瑶", tag: "喜剧反差 · 同门富婆", img: "assets/xx_zhoushiyao.webp", role: "柳玉笛亲传 · 上品火灵根",
      traits: "天真热心、出手阔绰、实战呆萌。被火蟒困住时慌用火符打火系妖兽；获救后把储物袋全当谢礼，却被误导以为恩人是「魏龙」。",
      boundary: "原文存在周诗瑶 / 周诗谣 / 周诗雅异写，归档待统一；受救者主观认知与客观关系严格隔离。" },
    { name: "张寒", tag: "北脉恶霸 · 早期反派", img: "assets/xx_zhanghan.webp", role: "北脉管事弟子 · 炼气六层",
      traits: "贪婪滥权、嫉妒记仇、欺软怕硬。借洞府分配勒索、冒领战功、收贿强闯别院重伤苏遗墨，是第一阶段最直接的爽点复仇靶点。",
      boundary: "无证据表明张寒与张轩有血缘关系，禁止因同姓并入张丹青家族谱系。" },
  ];

  const COMICS = [
    ["IntroComic01", "开篇 · 第一幕", "穿越与陨石同落"], ["IntroComic02", "开篇 · 第二幕", "白清心御剑"],
    ["IntroComic03", "开篇 · 第三幕", "养伤与验灵"], ["LulaoComic01", "炉老觉醒 · 一", "滴血惊魂"],
    ["LulaoComic02", "炉老觉醒 · 二", "精血交易"], ["LulaoComic03", "炉老觉醒 · 三", "神君宿命"],
    ["WuzongComic01", "武宗篇 · 一", ""], ["WuzongComic02", "武宗篇 · 二", ""],
    ["MojunComic01", "魔君篇 · 一", ""], ["MojunComic02", "魔君篇 · 二", ""], ["MojunComic03", "魔君篇 · 三", ""],
  ];
  const HERO_IDS = ["1004", "2010", "3005", "1007", "4012", "6001", "2011"];

  /* ---------- helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const nl = (s) => esc(s).replace(/\n/g, "<br>");
  const fmtWords = (n) => (n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, "") + "k" : n) + " 字";
  const PLAY_ICON = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>';
  const PAUSE_ICON = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';

  /* ======================================================================
     AUDIO (shared single <audio> across both project studios & reader)
     ====================================================================== */
  const player = $("#player");
  let queue = [], qIdx = -1, curBtn = null;

  function setPlaying(btn, on) {
    if (!btn) return;
    btn.innerHTML = on ? PAUSE_ICON : PLAY_ICON;
    btn.closest(".line")?.classList.toggle("playing", on);
  }
  function stopAudio() {
    player.pause();
    setPlaying(curBtn, false);
    curBtn = null; queue = []; qIdx = -1;
    $$(".btn[data-playall]").forEach((b) => (b.textContent = "▶ 连播"));
  }
  function playBtn(btn) {
    setPlaying(curBtn, false);
    curBtn = btn;
    player.src = btn.dataset.src;
    player.play().catch(() => {});
    setPlaying(btn, true);
    btn.closest(".line")?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
  player.addEventListener("ended", () => {
    setPlaying(curBtn, false);
    if (queue.length && qIdx < queue.length - 1) { qIdx++; playBtn(queue[qIdx]); }
    else { curBtn = null; queue = []; $$(".btn[data-playall]").forEach((b) => (b.textContent = "▶ 连播")); }
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".play[data-src]");
    if (b) {
      if (b === curBtn && !player.paused) { stopAudio(); return; }
      queue = []; qIdx = -1;
      playBtn(b);
      return;
    }
    const all = e.target.closest(".btn[data-playall]");
    if (all) {
      const box = document.getElementById(all.dataset.playall);
      const wasHere = queue.length && box && box.contains(queue[0]);
      stopAudio();
      if (wasHere) return;
      queue = $$(".play[data-src]", box);
      if (!queue.length) return;
      qIdx = 0; all.textContent = "■ 停止";
      playBtn(queue[0]);
    }
  });

  function scriptHTML(set) {
    return set.lines.map((l, i) => `
      <div class="line">
        ${l.src ? `<button class="play" data-src="${l.src}" aria-label="播放第 ${i + 1} 句">${PLAY_ICON}</button>` : "<span></span>"}
        <div class="sc">${esc(l.scene || "")}</div>
        <div class="tx">${esc(l.vo || l.text)}${l.sub ? `<small>${esc(l.sub)}</small>` : ""}${l.vo ? `<small>游戏内原文：${esc(l.text)}</small>` : ""}${l.note ? `<em>${esc(l.note)}</em>` : ""}</div>
      </div>`).join("");
  }
  const avatar = (set, cls = "avatar") =>
    set.portrait ? `<span class="${cls}" style="background-image:url('${set.portrait}')"></span>` : `<span class="${cls}">${esc(set.name[0])}</span>`;

  /* ======================================================================
     HERO
     ====================================================================== */
  function initHero() {
    $("#heroCast").innerHTML = HERO_IDS.filter((id) => ssrById[id]).map((id) =>
      `<img src="${ssrById[id].img}" alt="${esc(ssrById[id].name)}" data-ssr="${id}" title="${esc(ssrById[id].name)} · 查看人设档案">`).join("");
    const total = VOICES.reduce((a, v) => a + v.lines.filter((l) => l.src).length, 0);
    const c = $('[data-count="lines"]'); if (c) c.textContent = total;
    const d = $('[data-count="docs"]'); if (d) d.textContent = DOCS.length;
    const s = $('[data-count="ssr"]'); if (s) s.textContent = SSR.length;
    $$("[data-proj-docs]").forEach((el) => {
      el.textContent = DOCS.filter((x) => x.proj === el.dataset.projDocs).length;
    });
  }

  /* ======================================================================
     P01 · SSR WALL
     ====================================================================== */
  function initSSR() {
    const grid = $("#ssrGrid");
    grid.innerHTML = SSR.map((s) => {
      const [k, col] = elOf(s);
      return `<button class="ssr-card" data-ssr="${s.id}" data-el="${k}">
        ${voiceBySsr[s.id] ? '<span class="vo" title="含配音">♪</span>' : ""}
        <img src="${s.img}" alt="${esc(s.name)}" loading="lazy">
        <span class="cap"><i style="background:${col}"></i><span class="n">${esc(s.name)}</span><small>${s.id}</small></span>
      </button>`;
    }).join("");
    const counts = {};
    SSR.forEach((s) => { const k = elOf(s)[0]; counts[k] = (counts[k] || 0) + 1; });
    const f = $("#elFilter");
    f.innerHTML = `<button class="chip active" data-el="all">全部 <em>${SSR.length}</em></button>` +
      Object.entries(EL).map(([n, [k, col]]) => `<button class="chip" data-el="${k}"><i style="background:${col}"></i>${n} <em>${counts[k] || 0}</em></button>`).join("") +
      `<button class="chip" data-el="voice">♪ 含配音 <em>${Object.keys(voiceBySsr).length}</em></button>`;
    f.addEventListener("click", (e) => {
      const b = e.target.closest(".chip"); if (!b) return;
      $$(".chip", f).forEach((c) => c.classList.toggle("active", c === b));
      const k = b.dataset.el;
      $$(".ssr-card", grid).forEach((card) => {
        const show = k === "all" || card.dataset.el === k || (k === "voice" && voiceBySsr[card.dataset.ssr]);
        card.classList.toggle("hide", !show);
      });
    });
  }
  const visibleSSRItems = () => $$("#ssrGrid .ssr-card:not(.hide)").map((c) => ({ type: "ssr", id: c.dataset.ssr }));

  function ssrHTML(s) {
    const [, col] = elOf(s);
    const b = s.basic || {};
    const facts = [["编号", s.id], ["属性", s.element], ["年龄", b["年龄"]], ["种族", b["种族"]], ["地区", b["地区"]], ["定位", b["角色定位"]]]
      .filter(([, v]) => v).map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
    const quad = (s.internal || []).map((q) => `<div><b>${esc(q.k)}</b><p>${nl(q.v)}</p></div>`).join("");
    const rel = (s.relations || []).map((r) => `<div><b>${esc(r.who)}</b><span>${esc(r.rel)}</span><p>${nl(r.note)}</p></div>`).join("");
    const files = (s.public || []).map((p) => `<div><b>${esc(p.k)}</b><p>${nl(p.v)}</p></div>`).join("");
    const vset = voiceBySsr[s.id];
    let lines = "";
    if (vset) {
      lines = `<div class="dossier-sec"><h5 style="display:flex;justify-content:space-between;align-items:center">VOICE · 台本与配音 <button class="btn" data-playall="dScript">▶ 连播</button></h5>
        ${s.voice ? `<div class="voice-note"><b>声质说明</b>　${esc(s.voice)}</div>` : ""}
        <div class="script" id="dScript">${scriptHTML(vset)}</div></div>`;
    } else if ((s.quotes || []).length) {
      lines = `<div class="dossier-sec"><h5>LINES · 核心台词</h5>${s.voice ? `<div class="voice-note"><b>声质说明</b>　${esc(s.voice)}</div>` : ""}
        <div class="script">${s.quotes.map((q) => `<div class="line" style="grid-template-columns:110px 1fr"><div class="sc">${esc(q.scene)}<br>${esc(q.mood)}</div><div class="tx">${esc(q.text)}</div></div>`).join("")}</div></div>`;
    }
    return `
      <div class="dossier-top">
        <div class="dossier-portrait"><img src="${s.img}" alt="${esc(s.name)}" data-zoom="${s.img}"></div>
        <div>
          <div class="eyebrow" style="color:${col}">风之痕迹 · ${esc(s.element)} · SSR</div>
          <h1 class="reader-title">${esc(s.name)}</h1>
          <div class="muted">${esc(b["身份"] || "")}</div>
          ${s.summary ? `<p style="margin:18px 0 0;font-size:15px;color:var(--ink-2)">${esc(s.summary)}</p>` : ""}
          <dl class="facts">${facts}</dl>
        </div>
      </div>
      ${quad ? `<div class="dossier-sec"><h5>INTERNAL · 人格锚点（内部）</h5><div class="quad">${quad}</div></div>` : ""}
      ${rel ? `<div class="dossier-sec"><h5>RELATIONS · 人物关系</h5><div class="rel">${rel}</div></div>` : ""}
      ${files ? `<div class="dossier-sec"><h5>PUBLIC · 玩家可见档案</h5><div class="files">${files}</div></div>` : ""}
      ${lines}`;
  }

  /* ======================================================================
     P02 · CAST & COMICS
     ====================================================================== */
  function initCast() {
    $("#xxCast").innerHTML = XX_CAST.map((c, i) => `
      <button class="cast-card" data-cast="${i}">
        <div class="ph"><img src="${c.img}" alt="${esc(c.name)}" loading="lazy"></div>
        <div class="t"><b>${esc(c.name)}${c.voice ? " ♪" : ""}</b><span>${esc(c.tag)}</span></div>
      </button>`).join("");
  }
  function castHTML(c) {
    const v = c.voice && voiceById[c.voice];
    return `
      <div class="dossier-top">
        <div class="dossier-portrait"><img src="${c.img}" alt="${esc(c.name)}" data-zoom="${c.img}" style="object-fit:cover;padding:0"></div>
        <div>
          <div class="eyebrow">在研项目（国风 MMO）· 群像人设</div>
          <h1 class="reader-title">${esc(c.name)}</h1>
          <div class="muted">${esc(c.role)}</div>
          <div class="dossier-sec" style="margin-top:28px"><h5>CHARACTER · 性格与行为</h5><p style="margin:0;font-size:15px;line-height:1.85">${esc(c.traits)}</p></div>
          <div class="dossier-sec" style="margin-top:28px"><h5>BOUNDARY · 写作边界</h5><div class="voice-note">${esc(c.boundary)}</div></div>
        </div>
      </div>
      ${v ? `<div class="dossier-sec"><h5 style="display:flex;justify-content:space-between;align-items:center">VOICE · 主线台本与配音（${v.lines.length} 句） <button class="btn" data-playall="cScript">▶ 连播</button></h5><div class="script" id="cScript">${scriptHTML(v)}</div></div>` : ""}`;
  }
  function initComics() {
    $("#comicRail").innerHTML = COMICS.map(([f, t, s]) => `
      <div class="comic">
        <video src="assets/comic/${f}.mp4" poster="assets/comic/${f}.webp" muted loop playsinline preload="none" controlsList="nodownload" disablePictureInPicture data-autoplay></video>
        <b>${t}</b><span>${s || "&nbsp;"}</span>
      </div>`).join("");
  }

  /* ======================================================================
     DEDICATED PER-PROJECT VOICE STUDIOS
     ====================================================================== */
  function mountStudio(elId, projKey) {
    const el = document.getElementById(elId);
    const sets = VOICES.filter((v) => v.proj === projKey);
    if (!el || !sets.length) return;
    const scriptId = `script-${projKey}`;
    const langTag = projKey === "fz" ? "日语" : "中文";
    el.innerHTML = `
      <aside class="studio-side">
        ${sets.map((v) => `<button class="cast-item" data-voice="${v.id}">${avatar(v)}<div><b>${esc(v.name)}</b><span>${v.lines.length} 句 · ${langTag}</span></div></button>`).join("")}
      </aside>
      <div class="studio-main">
        <div class="studio-head"></div>
        <div class="script" id="${scriptId}"></div>
      </div>`;
    const head = $(".studio-head", el), script = $(`#${scriptId}`, el);
    function select(id) {
      const v = voiceById[id]; if (!v) return;
      if (curBtn && el.contains(curBtn)) stopAudio();
      $$(".cast-item", el).forEach((b) => b.classList.toggle("active", b.dataset.voice === id));
      head.innerHTML = `${avatar(v)}<div><h4>${esc(v.name)}</h4><p>${esc(v.lang)} · ${v.lines.length} 句</p></div>
        <button class="btn dark" data-playall="${scriptId}">▶ 连播</button>`;
      script.innerHTML = scriptHTML(v);
      script.scrollTop = 0;
    }
    el.addEventListener("click", (e) => {
      const b = e.target.closest(".cast-item"); if (b) select(b.dataset.voice);
    });
    select(sets[0].id);
  }

  /* ======================================================================
     DEDICATED PER-PROJECT DOCUMENT GRIDS
     ====================================================================== */
  function docCard(d) {
    const cls = d.fit === "pixel" ? ' class="fit-pixel"' : d.fit === "contain" ? ' class="fit-contain"' : "";
    const cover = d.cover
      ? `<div class="doc-cover"><img src="${d.cover}" alt="" loading="lazy"${cls}><span class="fmt">${d.fmt}</span></div>`
      : `<div class="doc-cover paper"><div class="lines"><i></i><i></i><i></i><i></i><i></i></div><div class="big">${esc(d.kind)}</div><span class="fmt">${d.fmt}</span></div>`;
    const foot = `${fmtWords(d.words)}${d.landed?.length ? " · 含配套美术图" : d.imgs ? ` · ${d.imgs} 图` : ""}`;
    return `<button class="doc-card" data-doc="${d.id}" data-sub="${d.sub}">
      ${cover}
      <div class="doc-meta"><div class="doc-kind"><i></i>${esc(d.kind)}</div><div class="doc-title">${esc(d.title)}</div><div class="doc-foot">${foot}</div></div>
    </button>`;
  }

  function mountDocGrid(gridId, filterId, projKey, subLabels) {
    const grid = document.getElementById(gridId);
    const list = DOCS.filter((d) => d.proj === projKey);
    grid.innerHTML = list.map(docCard).join("");
    if (!filterId || !subLabels) return;
    const f = document.getElementById(filterId);
    const cnt = (k) => list.filter((d) => d.sub === k).length;
    f.innerHTML = `<button class="chip active" data-sub="all">全部 <em>${list.length}</em></button>` +
      Object.entries(subLabels).map(([k, n]) => `<button class="chip" data-sub="${k}">${n} <em>${cnt(k)}</em></button>`).join("");
    f.addEventListener("click", (e) => {
      const b = e.target.closest(".chip"); if (!b) return;
      $$(".chip", f).forEach((c) => c.classList.toggle("active", c === b));
      const v = b.dataset.sub;
      $$(".doc-card", grid).forEach((card) => card.classList.toggle("hide", v !== "all" && card.dataset.sub !== v));
    });
  }
  const visibleDocItems = (scope) => $$(".doc-card:not(.hide)", scope).map((c) => ({ type: "doc", id: c.dataset.doc }));

  /* ---------- lazy doc loader (file:// safe) ---------- */
  const docCache = {}, docWait = {};
  window.__docLoaded = (id, payload) => { docCache[id] = payload; (docWait[id] || []).forEach((f) => f(payload)); delete docWait[id]; };
  function loadDoc(id) {
    if (docCache[id]) return Promise.resolve(docCache[id]);
    return new Promise((res, rej) => {
      (docWait[id] = docWait[id] || []).push(res);
      if (docWait[id].length > 1) return;
      const s = document.createElement("script");
      s.src = `data/docs/${id}.js`; s.async = true; s.onerror = () => rej(new Error("load failed"));
      document.head.appendChild(s);
    });
  }

  /* ======================================================================
     READER
     ====================================================================== */
  const reader = $("#reader"), rBody = $("#readerBody"), rCrumb = $("#readerCrumb");
  let rList = [], rIdx = 0;

  function openReader(list, idx) {
    rList = list; rIdx = Math.max(0, idx);
    reader.classList.add("open"); reader.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    renderReader();
  }
  function closeReader() {
    reader.classList.remove("open"); reader.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    if (curBtn && reader.contains(curBtn)) stopAudio();
  }
  function step(d) { if (!rList.length) return; rIdx = (rIdx + d + rList.length) % rList.length; renderReader(); }
  $("#readerPrev").onclick = () => step(-1);
  $("#readerNext").onclick = () => step(1);
  reader.addEventListener("click", (e) => {
    const c = e.target.closest("[data-close]");
    if (!c) return;
    if (c.classList.contains("reader-mask") && e.clientX >= $(".reader-sheet").getBoundingClientRect().left) return;
    closeReader();
  });

  async function renderReader() {
    if (curBtn && reader.contains(curBtn)) stopAudio();
    const it = rList[rIdx];
    rBody.scrollTop = 0;
    const pos = rList.length > 1 ? `　${rIdx + 1} / ${rList.length}` : "";
    if (it.type === "ssr") {
      const s = ssrById[it.id];
      rCrumb.textContent = `风之痕迹 · SSR 人物设计档案 · ${s.name}${pos}`;
      rBody.innerHTML = ssrHTML(s);
      return;
    }
    if (it.type === "cast") {
      const c = XX_CAST[it.id];
      rCrumb.textContent = `在研国风 MMO · 群像人设 · ${c.name}${pos}`;
      rBody.innerHTML = castHTML(c);
      return;
    }
    const d = docById[it.id];
    rCrumb.textContent = `${PROJ[d.proj]} · ${d.kind} · ${d.title}${pos}`;
    const head = `<div class="eyebrow">${PROJ[d.proj]} · ${esc(d.kind)}</div><h1 class="reader-title">${esc(d.title)}</h1>`;
    const visualsHTML = d.landed?.length
      ? `<div class="landed-box"><h5>VISUALS · 对应美术参考（点击放大）</h5><div class="landed-grid">${d.landed.map((v) =>
          `<figure class="landed-item"><img src="${v.src}" alt="${esc(v.label || d.title)}" data-zoom="${v.src}"${v.pixel ? ' class="is-pixel"' : ""}>${v.label ? `<figcaption>${esc(v.label)}</figcaption>` : ""}</figure>`).join("")}</div></div>`
      : "";
    const meta = `<div class="reader-sub"><span>${d.fmt} 原文</span><span>${fmtWords(d.words)}</span>${d.imgs ? `<span>${d.imgs} 张文档内图</span>` : ""}${d.landed?.length ? `<span>${d.landed.length} 张配套美术图</span>` : ""}</div>`;
    rBody.innerHTML = `${head}${meta}${visualsHTML}<div class="loading">加载中…</div>`;
    try {
      const p = await loadDoc(d.id);
      if (rList[rIdx] !== it) return;
      rBody.innerHTML = `${head}${meta}${visualsHTML}<article class="prose">${p.html}</article>`;
      $$("video", rBody).forEach((v) => { v.setAttribute("controlsList", "nodownload"); v.disablePictureInPicture = true; });
    } catch {
      $(".loading", rBody).textContent = "文档加载失败。";
    }
  }

  /* ======================================================================
     GLOBAL CLICKS / KEYS
     ====================================================================== */
  const lightbox = $("#lightbox");
  function zoom(src) { $("img", lightbox).src = src; lightbox.classList.add("open"); }
  lightbox.onclick = () => lightbox.classList.remove("open");

  document.addEventListener("click", (e) => {
    const t = e.target;
    const z = t.closest("[data-zoom]") || (t.matches(".prose img") ? t : null);
    if (z) { zoom(z.dataset.zoom || z.src); return; }

    const ssr = t.closest("[data-ssr]");
    if (ssr) {
      const inGrid = ssr.closest("#ssrGrid");
      const list = inGrid ? visibleSSRItems() : SSR.map((s) => ({ type: "ssr", id: s.id }));
      openReader(list, list.findIndex((x) => x.id === ssr.dataset.ssr));
      return;
    }
    const cast = t.closest("[data-cast]");
    if (cast) { openReader(XX_CAST.map((_, i) => ({ type: "cast", id: i })), +cast.dataset.cast); return; }

    const doc = t.closest(".doc-card[data-doc]");
    if (doc) {
      const scope = doc.closest(".doc-grid");
      const list = visibleDocItems(scope);
      openReader(list, list.findIndex((x) => x.id === doc.dataset.doc));
    }
  });
  document.addEventListener("keydown", (e) => {
    if (lightbox.classList.contains("open")) { if (e.key === "Escape") lightbox.classList.remove("open"); return; }
    if (!reader.classList.contains("open")) return;
    if (e.key === "Escape") closeReader();
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  });

  /* ======================================================================
     SCROLL FX
     ====================================================================== */
  function initScroll() {
    const nav = $("#nav");
    addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 8), { passive: true });

    const links = $$(".nav-links a");
    const ids = ["about", "p-fz", "p-xx", "p-fam", "p-mcn"];
    const spyFn = () => {
      let cur = "about";
      ids.forEach((id) => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < innerHeight * 0.35) cur = id; });
      links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + cur));
    };
    addEventListener("scroll", spyFn, { passive: true }); spyFn();

    const vid = new IntersectionObserver((ents) => ents.forEach((en) => {
      const v = en.target;
      if (en.isIntersecting) { v.preload = "auto"; v.play().catch(() => {}); } else v.pause();
    }), { threshold: 0.35 });
    $$("video[data-autoplay]").forEach((v) => vid.observe(v));
  }

  /* ======================================================================
     WATERMARK, ANTI-SAVE GUARDS & GATED BOOT
     ====================================================================== */
  function makeWatermarkUrl() {
    const c = document.createElement("canvas");
    c.width = 340; c.height = 220;
    const ctx = c.getContext("2d");
    if (!ctx) return "";
    ctx.translate(170, 110);
    ctx.rotate(-24 * Math.PI / 180);
    ctx.font = '500 13px "PingFang SC","Microsoft YaHei",system-ui,sans-serif';
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(128,128,128,0.085)";
    ctx.fillText("陈岳钧作品集 · 仅限面试阅览", 0, -6);
    ctx.font = '400 11px "SF Mono",Consolas,monospace';
    ctx.fillStyle = "rgba(128,128,128,0.065)";
    ctx.fillText("CONFIDENTIAL · DO NOT REDISTRIBUTE", 0, 14);
    return c.toDataURL("image/png");
  }

  function mountWatermark() {
    const url = makeWatermarkUrl();
    if (!url) return;
    let attrObs = null;
    const ensure = () => {
      let el = document.getElementById("wmLayer");
      if (!el) {
        el = document.createElement("div");
        el.id = "wmLayer";
        el.className = "wm-layer";
        el.setAttribute("aria-hidden", "true");
        document.body.appendChild(el);
        if (attrObs) attrObs.disconnect();
        attrObs = new MutationObserver(() => {
          if (el.hidden || el.style.display === "none" || el.style.visibility === "hidden" || el.style.opacity === "0" || !el.style.backgroundImage) ensure();
        });
        attrObs.observe(el, { attributes: true, attributeFilter: ["style", "class", "hidden"] });
      }
      el.hidden = false;
      el.style.backgroundImage = `url("${url}")`;
      el.style.display = "block";
      el.style.visibility = "visible";
      el.style.opacity = "1";
    };
    ensure();
    new MutationObserver(() => { if (!document.getElementById("wmLayer")) ensure(); })
      .observe(document.body, { childList: true });
  }

  function installGuards() {
    document.addEventListener("contextmenu", (e) => {
      if (e.target.closest("#gate input")) return;
      e.preventDefault();
    });
    document.addEventListener("dragstart", (e) => e.preventDefault());
    document.addEventListener("keydown", (e) => {
      const mod = e.ctrlKey || e.metaKey;
      if (mod && ["s", "p", "u"].includes(e.key.toLowerCase())) e.preventDefault();
    });
  }

  function loadScript(src) {
    return new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = src; s.onload = res; s.onerror = rej;
      document.head.appendChild(s);
    });
  }

  let booted = false;
  async function bootPortfolio() {
    if (booted) return;
    booted = true;
    $$("img[data-src]").forEach((img) => { img.src = img.dataset.src; img.removeAttribute("data-src"); });
    mountWatermark();
    installGuards();
    await Promise.all([
      loadScript("data/ssr-docs.js"),
      loadScript("data/docs-index.js"),
      loadScript("data/voice-data.js"),
    ]);
    SSR = window.SSR_DOCS || [];
    DOCS = window.DOC_INDEX || [];
    VOICES = window.VOICE_SETS || [];
    ssrById = Object.fromEntries(SSR.map((s) => [s.id, s]));
    docById = Object.fromEntries(DOCS.map((d) => [d.id, d]));
    voiceById = Object.fromEntries(VOICES.map((v) => [v.id, v]));
    voiceBySsr = Object.fromEntries(VOICES.filter((v) => v.ssr).map((v) => [v.ssr, v]));

    initHero();
    initSSR();
    initCast();
    initComics();
    mountStudio("studio-fz", "fz");
    mountStudio("studio-xx", "xx");
    mountDocGrid("fzDocs", "fzFilter", "fz", { role: "角色 · BOSS · 皮肤", ui: "UI · 称号 · 图标", tech: "程序需求 · 迁移", world: "世界观 · 故事线" });
    mountDocGrid("xxDocs", "xxFilter", "xx", { boss: "角色 · BOSS 设定", beast: "异兽设定", art: "美术与动作需求" });
    mountDocGrid("famDocs", null, "fam", null);
    mountDocGrid("mcnDocs", null, "mcn", null);
    initScroll();
  }

  function initGate() {
    const form = $("#gateForm"), input = $("#gateInput"), err = $("#gateErr");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = (input.value || "").trim().toLowerCase();
      if (val && window.__PF_FNV && window.__PF_FNV("pf26:" + val) === window.__PF_HASH) {
        try { sessionStorage.setItem("pf_ok", "1"); } catch {}
        window.__PF_OK = true;
        document.documentElement.classList.remove("locked");
        err.textContent = "";
        bootPortfolio();
      } else {
        err.textContent = "邀请码不正确，请检查简历中的专属访问链接。";
        input.focus();
      }
    });
  }

  /* ---------- boot ---------- */
  if (window.__PF_OK) bootPortfolio();
  else initGate();
})();
