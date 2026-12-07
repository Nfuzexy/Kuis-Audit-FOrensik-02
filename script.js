/* script.js — logika aplikasi Forensic Audit Quiz (Vanilla JS, tanpa framework). */
(function () {
  "use strict";

  /* ================= Konstanta & utilitas ================= */
  const KEYS = { bank: "fa.bank", active: "fa.active", history: "fa.history", pref: "fa.pref" };
  const SIZES = [10, 20, 40, 80];
  const LETTERS = ["A", "B", "C", "D"];
  const app = document.getElementById("app");
  const modalRoot = document.getElementById("modal-root");

  /* ---------- Storage (dengan cadangan memori bila localStorage tidak tersedia) ---------- */
  const memStore = {};
  const store = {
    get(key) {
      try { const v = window.localStorage.getItem(key); return v === null ? (memStore[key] ?? null) : v; }
      catch (e) { return memStore[key] ?? null; }
    },
    set(key, value) {
      try { window.localStorage.setItem(key, value); delete memStore[key]; return true; }
      catch (e) { memStore[key] = value; return false; }
    },
    remove(key) {
      delete memStore[key];
      try { window.localStorage.removeItem(key); } catch (e) { /* abaikan */ }
    },
    getJSON(key, fallback) {
      const raw = this.get(key);
      if (raw === null) return fallback;
      try { return JSON.parse(raw); } catch (e) { return fallback; }
    },
    setJSON(key, value) { return this.set(key, JSON.stringify(value)); },
  };

  /* ---------- Pengacakan (Fisher–Yates) ---------- */
  function randInt(n) {
    if (window.crypto && window.crypto.getRandomValues) {
      const limit = Math.floor(4294967296 / n) * n;
      const buf = new Uint32Array(1);
      do { window.crypto.getRandomValues(buf); } while (buf[0] >= limit);
      return buf[0] % n;
    }
    return Math.floor(Math.random() * n);
  }
  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = randInt(i + 1);
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* ---------- Helper DOM (selalu textContent, tidak ada innerHTML dari data) ---------- */
  function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v === null || v === undefined || v === false) continue;
        if (k === "class") el.className = v;
        else if (k === "text") el.textContent = v;
        else if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v);
        else if (v === true) el.setAttribute(k, "");
        else el.setAttribute(k, v);
      }
    }
    for (const c of children.flat()) {
      if (c === null || c === undefined || c === false) continue;
      el.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    }
    return el;
  }
  function clear(el) { while (el.firstChild) el.removeChild(el.firstChild); }

  function pad(n) { return String(n).padStart(2, "0"); }
  function formatDuration(ms) {
    const total = Math.max(0, Math.round(ms / 1000));
    const hh = Math.floor(total / 3600), mm = Math.floor((total % 3600) / 60), ss = total % 60;
    return hh > 0 ? hh + ":" + pad(mm) + ":" + pad(ss) : pad(mm) + ":" + pad(ss);
  }
  function formatDate(ts) {
    try { return new Date(ts).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" }); }
    catch (e) { return new Date(ts).toISOString().slice(0, 16).replace("T", " "); }
  }
  function formatPercent(p) { return (Math.round(p * 10) / 10).toString().replace(".", ",") + "%"; }

  /* ================= Bank soal ================= */
  let bank = null;      // { byId: Map, list: [] }
  function loadBank() {
    let list = null;
    const saved = store.getJSON(KEYS.bank, null);
    if (saved && saved.version === BANK_VERSION && Array.isArray(saved.questions) && saved.questions.length === QUESTIONS.length) {
      list = saved.questions;
    } else {
      list = QUESTIONS;
      store.setJSON(KEYS.bank, { version: BANK_VERSION, questions: QUESTIONS });
    }
    const byId = new Map(list.map((q) => [q.id, q]));
    bank = { byId, list };
  }
  const compTitle = (id) => {
    const c = COMPETENCIES.find((x) => x.id === id);
    return c ? "Kompetensi " + c.code + " — " + c.title : id;
  };

  /* ================= Sesi ================= */
  let active = null;       // sesi aktif
  let resumedAt = null;    // penanda jam berjalan (hanya saat tampilan kuis)
  let tickTimer = null;
  let finishing = false;

  function createSession(qids, size) {
    const order = shuffle(qids).map((qid) => ({
      qid,
      optionIds: shuffle(bank.byId.get(qid).options.map((o) => o.id)),
    }));
    return {
      id: "s" + Date.now().toString(36) + randInt(46656).toString(36),
      createdAt: Date.now(),
      size: order.length,
      requestedSize: size,
      questions: order,
      answers: {},
      index: 0,
      elapsedMs: 0,
    };
  }

  function validSession(s) {
    if (!s || !Array.isArray(s.questions) || !s.questions.length || typeof s.answers !== "object") return false;
    return s.questions.every((it) => {
      const q = bank.byId.get(it.qid);
      if (!q || !Array.isArray(it.optionIds) || it.optionIds.length !== q.options.length) return false;
      const ids = new Set(q.options.map((o) => o.id));
      return it.optionIds.every((id) => ids.has(id));
    });
  }

  function loadActive() {
    const s = store.getJSON(KEYS.active, null);
    if (s && validSession(s)) {
      s.index = Math.min(Math.max(0, s.index | 0), s.questions.length - 1);
      s.elapsedMs = Number(s.elapsedMs) || 0;
      active = s;
    } else {
      if (s) store.remove(KEYS.active);
      active = null;
    }
  }
  function currentElapsed() {
    return active.elapsedMs + (resumedAt ? Date.now() - resumedAt : 0);
  }
  function persistActive() {
    if (!active) return;
    if (resumedAt) { active.elapsedMs = currentElapsed(); resumedAt = Date.now(); }
    store.setJSON(KEYS.active, active);
  }
  function startClock() { if (active && !resumedAt) resumedAt = Date.now(); }
  function stopClock() {
    if (active && resumedAt) { active.elapsedMs = currentElapsed(); resumedAt = null; persistActive(); }
  }
  function stopTick() { if (tickTimer) { clearInterval(tickTimer); tickTimer = null; } }

  /* ---------- Riwayat ---------- */
  function loadHistory() {
    const list = store.getJSON(KEYS.history, []);
    return Array.isArray(list) ? list : [];
  }
  function saveHistory(list) {
    let ok = store.setJSON(KEYS.history, list);
    // Bila penyimpanan penuh: pangkas rincian soal pada entri tertua (ringkasan tetap disimpan).
    let i = list.length - 2;
    while (!ok && i >= 0) {
      if (list[i].items) { delete list[i].items; list[i].trimmed = true; }
      ok = store.setJSON(KEYS.history, list);
      i--;
    }
    return ok;
  }

  /* ---------- Penilaian ---------- */
  function gradeSession(s) {
    const items = s.questions.map((it, i) => {
      const q = bank.byId.get(it.qid);
      const optById = new Map(q.options.map((o) => [o.id, o]));
      const key = ANSWER_KEY[it.qid];
      const chosenId = s.answers[it.qid] || null;
      const options = it.optionIds.map((id, k) => ({ id, label: LETTERS[k], text: optById.get(id).text }));
      const status = !chosenId ? "skip" : chosenId === key.correct ? "correct" : "wrong";
      return {
        qid: it.qid, position: i + 1, competency: q.competency, number: q.number, text: q.text,
        options, chosenId, correctId: key.correct, status,
        explanation: key.explanation, verify: !!key.verify,
      };
    });
    const correct = items.filter((x) => x.status === "correct").length;
    const wrong = items.filter((x) => x.status === "wrong").length;
    const unanswered = items.length - correct - wrong;
    return { items, correct, wrong, unanswered, percent: items.length ? (correct / items.length) * 100 : 0 };
  }

  function finishSession() {
    if (!active || finishing) return null;
    finishing = true;
    stopTick();
    if (resumedAt) { active.elapsedMs = currentElapsed(); resumedAt = null; }
    const g = gradeSession(active);
    const entry = {
      id: active.id, startedAt: active.createdAt, finishedAt: Date.now(), durationMs: active.elapsedMs,
      size: active.questions.length, correct: g.correct, wrong: g.wrong, unanswered: g.unanswered,
      percent: g.percent,
      competency: new Set(g.items.map((item) => item.competency)).size === 1 ? g.items[0].competency : null,
      items: g.items,
    };
    const history = loadHistory();
    history.push(entry);
    saveHistory(history);
    store.remove(KEYS.active);
    active = null;
    finishing = false;
    return entry;
  }

  /* ================= Modal ================= */
  let modalCleanup = null;
  function closeModal() {
    clear(modalRoot);
    if (modalCleanup) { modalCleanup(); modalCleanup = null; }
  }
  function openModal({ title, message, actions }) {
    closeModal();
    const previouslyFocused = document.activeElement;
    const btns = actions.map((a) =>
      h("button", { type: "button", class: "btn " + (a.kind || ""), onclick: () => { closeModal(); a.onClick && a.onClick(); } }, a.label));
    const box = h("div", { class: "modal", role: "alertdialog", "aria-modal": "true", "aria-labelledby": "m-title", "aria-describedby": "m-msg" },
      h("h2", { class: "h2", id: "m-title", text: title }),
      h("p", { id: "m-msg", text: message }),
      h("div", { class: "btn-row" }, btns));
    const overlay = h("div", { class: "overlay" }, box);
    modalRoot.appendChild(overlay);
    const focusables = () => Array.from(box.querySelectorAll("button"));
    const onKey = (e) => {
      if (e.key === "Escape") { e.preventDefault(); closeModal(); }
      else if (e.key === "Tab") {
        const f = focusables(); if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey, true);
    modalCleanup = () => {
      document.removeEventListener("keydown", onKey, true);
      if (previouslyFocused && previouslyFocused.focus && document.contains(previouslyFocused)) previouslyFocused.focus();
    };
    const f = focusables(); if (f.length) f[0].focus();
  }
  const modalOpen = () => modalRoot.childNodes.length > 0;

  /* ================= Navigasi tampilan ================= */
  let view = "home";
  function mount(node, focusTarget) {
    clear(app);
    app.appendChild(node);
    window.scrollTo(0, 0);
    if (focusTarget !== false) app.focus({ preventScroll: true });
  }
  function goHome() {
    stopClockAndTick();
    view = "home";
    renderHome();
  }
  function stopClockAndTick() { stopTick(); stopClock(); }

  /* ================= Memulai sesi ================= */
  function beginSession(qids, size) {
    const start = () => {
      stopClockAndTick();
      active = createSession(qids, size);
      store.setJSON(KEYS.active, active);
      renderQuiz();
    };
    if (active) {
      openModal({
        title: "Mulai sesi baru?",
        message: "Sesi yang sedang berjalan akan dibuang dan tidak masuk riwayat. Riwayat sesi yang sudah selesai tetap tersimpan.",
        actions: [
          { label: "Batal" },
          { label: "Mulai sesi baru", kind: "primary", onClick: start },
        ],
      });
    } else start();
  }
  function randomIds(size) {
    return shuffle(bank.list.map((q) => q.id)).slice(0, Math.min(size, bank.list.length));
  }
  function randomIdsForCompetency(size, competency) {
    const ids = bank.list.filter((q) => q.competency === competency).map((q) => q.id);
    return shuffle(ids).slice(0, Math.min(size, ids.length));
  }

  /* ================= Halaman awal ================= */
  function renderHome() {
    view = "home";
    const pref = store.getJSON(KEYS.pref, {});
    let size = SIZES.includes(pref.size) ? pref.size : 20;
    const total = bank.list.length;

    const radios = SIZES.map((n) => {
      const id = "size-" + n;
      return h("label", { for: id },
        h("input", { type: "radio", name: "size", id, value: String(n), checked: n === size, onchange: () => { size = n; store.setJSON(KEYS.pref, { size }); } }),
        h("span", { text: n + " soal" }));
    });

    const perComp = COMPETENCIES.map((c) => {
      const n = bank.list.filter((q) => q.competency === c.id).length;
      const ids = bank.list.filter((q) => q.competency === c.id).map((q) => q.id);
      return h("li", null,
        h("span", { text: "Kompetensi " + c.code + " — " + c.title }),
        h("span", { class: "count", text: n + " soal" }),
        h("button", { class: "btn", type: "button", onclick: () => beginSession(ids, n) }, "Mulai"));
    });

    const children = [
      h("h1", { class: "title", text: "Forensic Audit Quiz" }),
      h("p", { class: "lead", text: "Latihan pilihan ganda untuk kompetensi audit forensik. Kerjakan tanpa petunjuk, lalu tinjau jawaban dan pembahasan setelah sesi selesai." }),
    ];

    if (active) {
      const answered = Object.keys(active.answers).length;
      children.push(h("section", { class: "section" },
        h("div", { class: "panel", style: "padding:16px" },
          h("h2", { class: "h2", text: "Sesi belum selesai" }),
          h("p", { class: "muted small", style: "margin-top:4px", text: answered + " dari " + active.questions.length + " soal sudah dijawab." }),
          h("div", { class: "btn-row", style: "margin-top:14px" },
            h("button", { class: "btn primary", type: "button", onclick: () => renderQuiz() }, "Lanjutkan sesi")))));
    }

    children.push(
      h("section", { class: "section" },
        h("h2", { class: "h2", text: "Latihan per kompetensi" }),
        h("p", { class: "muted small", style: "margin-bottom:12px", text: "Pilih kompetensi untuk mengerjakan semua soal di dalamnya." }),
        h("div", { class: "panel" }, h("ul", { class: "list" }, perComp))),
      h("section", { class: "section" },
        h("h2", { class: "h2", text: "Kuis campuran" }),
        h("p", { class: "muted small", style: "margin-bottom:12px", text: total + " soal dari " + COMPETENCIES.length + " kompetensi." }),
        h("h3", { class: "small", style: "font-weight:500; margin-bottom:8px", text: "Jumlah soal dalam satu sesi" }),
        h("div", { class: "segmented", role: "radiogroup", "aria-label": "Jumlah soal" }, radios),
        h("p", { class: "muted small", style: "margin-top:12px", text: "Urutan soal dan pilihan jawaban diacak setiap sesi. Jika kurang dari 80, soal dipilih acak tanpa duplikasi." }),
        h("div", { class: "btn-row", style: "margin-top:20px" },
          h("button", { class: "btn primary", type: "button", onclick: () => beginSession(randomIds(size), size) }, "Mulai Kuis"))),
      h("section", { class: "section" },
        h("div", { class: "notice warn", text: "Dokumen sumber tidak menyertakan kunci jawaban. Kunci jawaban dan pembahasan dalam aplikasi ini adalah hasil analisis dan perlu diverifikasi sebelum dijadikan acuan belajar." })));

    const history = loadHistory().slice().reverse();
    if (history.length) {
      const shown = history.slice(0, 10);
      children.push(h("section", { class: "section" },
        h("h2", { class: "h2", text: "Riwayat sesi" }),
        h("div", { class: "panel" }, shown.map((e) =>
          h("div", { class: "history-item" },
            h("div", { class: "meta" },
              h("div", { class: "score", text: e.correct + " / " + e.size + " benar (" + formatPercent(e.percent) + ")" }),
              h("div", { class: "muted small", text: formatDate(e.finishedAt) + " · " + (e.competency ? compTitle(e.competency) + " · " : "") + e.size + " soal · " + formatDuration(e.durationMs) })),
            h("button", { class: "link-btn", type: "button", onclick: () => renderResult(e.id) }, "Lihat hasil")))),
        history.length > shown.length ? h("p", { class: "muted small", style: "margin-top:8px", text: "Menampilkan 10 sesi terbaru dari " + history.length + " sesi tersimpan." }) : null));
    }
    mount(h("div", null, children));
  }

  /* ================= Halaman kuis ================= */
  function renderQuiz() {
    if (!active) { goHome(); return; }
    view = "quiz";
    startClock();
    stopTick();

    const refs = {};
    const s = active;
    const n = s.questions.length;

    refs.count = h("span", { class: "count" });
    refs.timer = h("span", { class: "timer", "aria-hidden": "true" });
    refs.bar = h("div");
    refs.progressText = h("div", { class: "progress-text", "aria-live": "polite" });
    refs.meta = h("div", { class: "q-meta" });
    refs.text = h("p", { class: "q-text", id: "q-text" });
    refs.options = h("div", { class: "options", role: "radiogroup", "aria-labelledby": "q-text" });
    refs.prev = h("button", { class: "btn", type: "button", onclick: () => go(s.index - 1) }, "Sebelumnya");
    refs.next = h("button", { class: "btn primary", type: "button", onclick: () => go(s.index + 1) }, "Berikutnya");
    refs.grid = h("div", { class: "nav-grid" });
    refs.cells = s.questions.map((it, i) =>
      h("button", { class: "nav-cell", type: "button", "aria-label": "Soal " + (i + 1), onclick: () => go(i) }, String(i + 1)));
    refs.cells.forEach((c) => refs.grid.appendChild(c));

    const root = h("div", null,
      h("div", { class: "quiz-head" }, refs.count, refs.timer),
      h("div", { class: "progress", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(n), "aria-label": "Progres pengerjaan" }, refs.bar),
      refs.progressText,
      h("section", { class: "q-card", "aria-live": "off" }, refs.meta, refs.text, refs.options,
        h("p", { class: "muted small", style: "margin-top:10px", text: "Ketuk pilihan yang sama sekali lagi untuk membatalkannya." })),
      h("div", { class: "q-nav" }, refs.prev, refs.next),
      h("details", { class: "navigator", open: window.matchMedia && window.matchMedia("(min-width: 640px)").matches },
        h("summary", { text: "Navigasi nomor soal" }), refs.grid),
      h("div", { class: "finish-row" },
        h("button", { class: "btn", type: "button", onclick: confirmFinish }, "Selesaikan Sesi")));

    function chosenOf(qid) { return s.answers[qid] || null; }

    function refreshChrome() {
      const answered = Object.keys(s.answers).length;
      refs.count.textContent = "Soal " + (s.index + 1) + " dari " + n;
      refs.bar.style.width = (answered / n) * 100 + "%";
      refs.bar.parentNode.setAttribute("aria-valuenow", String(answered));
      refs.progressText.textContent = answered + " dari " + n + " terjawab";
      refs.cells.forEach((c, i) => {
        const done = !!s.answers[s.questions[i].qid];
        c.classList.toggle("answered", done);
        c.classList.toggle("current", i === s.index);
        c.setAttribute("aria-current", i === s.index ? "step" : "false");
        c.setAttribute("aria-label", "Soal " + (i + 1) + (done ? ", sudah dijawab" : ", belum dijawab"));
      });
      refs.prev.disabled = s.index === 0;
      refs.next.disabled = s.index === n - 1;
    }

    function showQuestion() {
      const it = s.questions[s.index];
      const q = bank.byId.get(it.qid);
      const optById = new Map(q.options.map((o) => [o.id, o]));
      refs.meta.textContent = compTitle(q.competency);
      refs.text.textContent = q.text;
      clear(refs.options);
      const chosen = chosenOf(it.qid);
      it.optionIds.forEach((oid, k) => {
        const btn = h("button", { type: "button", class: "option", role: "radio", "aria-checked": oid === chosen ? "true" : "false", "data-oid": oid },
          h("span", { class: "mark", text: LETTERS[k] }),
          h("span", { class: "opt-text", text: optById.get(oid).text }));
        btn.addEventListener("click", () => choose(it.qid, oid));
        refs.options.appendChild(btn);
      });
      refreshChrome();
    }

    function choose(qid, oid) {
      if (active !== s) return; // sesi sudah dikunci/diganti
      if (s.answers[qid] === oid) delete s.answers[qid]; else s.answers[qid] = oid;
      persistActive();
      refs.options.querySelectorAll(".option").forEach((b) => {
        b.setAttribute("aria-checked", b.getAttribute("data-oid") === s.answers[qid] ? "true" : "false");
      });
      refreshChrome();
    }

    function go(i) {
      if (active !== s || i < 0 || i >= n) return;
      s.index = i;
      persistActive();
      showQuestion();
      window.scrollTo(0, 0);
    }

    function confirmFinish() {
      const left = n - Object.keys(s.answers).length;
      openModal({
        title: "Selesaikan sesi?",
        message: (left > 0
          ? "Masih ada " + left + " soal yang belum dijawab dan akan dihitung tidak dijawab. "
          : "Semua soal sudah dijawab. ") +
          "Setelah dikonfirmasi, sesi dikunci dan jawaban tidak dapat diubah.",
        actions: [
          { label: "Kembali mengerjakan" },
          { label: "Selesaikan Sesi", kind: "primary", onClick: () => { const e = finishSession(); if (e) renderResult(e.id); } },
        ],
      });
    }

    const tick = () => { if (active === s) refs.timer.textContent = formatDuration(currentElapsed()); };
    tick();
    tickTimer = setInterval(tick, 1000);

    mount(root, false);
    showQuestion();

    // Pintasan papan ketik: ← → pindah soal, 1–4 memilih opsi
    quizKeyHandler = (e) => {
      if (view !== "quiz" || modalOpen() || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "ArrowRight") go(s.index + 1);
      else if (e.key === "ArrowLeft") go(s.index - 1);
      else if (/^[1-4]$/.test(e.key)) {
        const it = s.questions[s.index]; const oid = it.optionIds[Number(e.key) - 1];
        if (oid) choose(it.qid, oid);
      }
    };
  }
  let quizKeyHandler = null;
  document.addEventListener("keydown", (e) => { if (quizKeyHandler) quizKeyHandler(e); });

  /* ================= Halaman hasil ================= */
  function renderResult(entryId) {
    stopClockAndTick();
    quizKeyHandler = null;
    view = "result";
    const entry = loadHistory().find((e) => e.id === entryId);
    if (!entry) { goHome(); return; }

    const stat = (value, label, cls, wide) =>
      h("div", { class: "panel stat " + (cls || "") + (wide ? " wide" : "") }, h("div", { class: "v", text: value }), h("div", { class: "l", text: label }));

    const verifyCount = entry.items ? entry.items.filter((x) => x.verify).length : 0;
    const root = h("div", null,
      h("h1", { class: "title", text: entry.competency ? "Hasil per kompetensi" : "Hasil sesi" }),
      h("p", { class: "lead", text: (entry.competency ? compTitle(entry.competency) + " · " : "") + formatDate(entry.finishedAt) + " · " + entry.size + " soal" }),
      h("div", { class: "stats" },
        stat(entry.correct + " / " + entry.size, "Skor akhir", "", true),
        stat(String(entry.correct), "Jawaban benar", "good"),
        stat(String(entry.wrong), "Jawaban salah", "bad"),
        stat(String(entry.unanswered), "Tidak dijawab"),
        stat(formatPercent(entry.percent), "Persentase nilai"),
        stat(formatDuration(entry.durationMs), "Waktu pengerjaan")),
      h("div", { class: "btn-row", style: "margin-top:24px" },
        h("button", { class: "btn primary", type: "button", onclick: () => entry.items && beginSession(entry.items.map((x) => x.qid), entry.size), disabled: !entry.items }, "Ulangi Kuis"),
        h("button", { class: "btn", type: "button", onclick: () => beginSession(entry.competency ? randomIdsForCompetency(entry.size, entry.competency) : randomIds(entry.size), entry.size) }, "Mulai Sesi Baru"),
        h("button", { class: "btn", type: "button", onclick: goHome }, "Kembali ke Beranda")),
      h("div", { style: "margin-top:24px" },
        h("div", { class: "notice warn", text: "Kunci jawaban dan pembahasan adalah hasil analisis, bukan bagian dari dokumen sumber, dan perlu diverifikasi." + (verifyCount ? " Soal bertanda “Perlu verifikasi manual” (" + verifyCount + " pada sesi ini) paling perlu diperiksa." : "") })));

    if (!entry.items) {
      root.appendChild(h("div", { class: "section" }, h("div", { class: "notice", text: "Rincian soal untuk sesi ini sudah dipangkas karena penyimpanan peramban penuh. Ringkasan skor tetap tersimpan." })));
      mount(root); return;
    }

    const listBox = h("div");
    let filter = "all";
    const chips = [["all", "Semua"], ["wrong", "Salah"], ["skip", "Tidak dijawab"], ["verify", "Perlu verifikasi"]].map(([k, label]) =>
      h("button", { class: "chip", type: "button", "aria-pressed": k === filter ? "true" : "false", onclick: () => { filter = k; chips.forEach((c) => c.setAttribute("aria-pressed", c.getAttribute("data-k") === filter ? "true" : "false")); drawList(); }, "data-k": k }, label));

    function drawList() {
      clear(listBox);
      const items = entry.items.filter((x) => filter === "all" || (filter === "verify" ? x.verify : x.status === filter));
      if (!items.length) listBox.appendChild(h("p", { class: "muted", text: "Tidak ada soal pada filter ini." }));
      items.forEach((x) => listBox.appendChild(reviewCard(x)));
    }
    root.appendChild(h("section", { class: "section" },
      h("h2", { class: "h2", text: "Evaluasi per soal" }),
      h("div", { class: "filters", role: "group", "aria-label": "Filter evaluasi" }, chips),
      listBox));
    drawList();
    mount(root);
  }

  function reviewCard(x) {
    const label = (id) => { const o = x.options.find((o) => o.id === id); return o ? o.label + ". " + o.text : "—"; };
    const statusBadge = x.status === "correct" ? h("span", { class: "badge good", text: "Benar" })
      : x.status === "wrong" ? h("span", { class: "badge bad", text: "Salah" })
      : h("span", { class: "badge skip", text: "Tidak dijawab" });
    const opts = x.options.map((o) => {
      const isCorrect = o.id === x.correctId, isChosen = o.id === x.chosenId;
      let cls = "r-opt", tag = "";
      if (isCorrect) { cls += " correct"; tag = isChosen ? "Dipilih · Benar" : "Jawaban benar"; }
      else if (isChosen) { cls += " wrong"; tag = "Dipilih · Salah"; }
      return h("div", { class: cls }, h("span", { class: "mark", text: o.label }), h("span", { class: "body", text: o.text }), tag ? h("span", { class: "tag", text: tag }) : null);
    });
    return h("article", { class: "panel review" },
      h("div", { class: "review-head" },
        h("span", { class: "idx", text: "Soal " + x.position + " · " + compTitle(x.competency) }),
        h("span", null, statusBadge, x.verify ? h("span", { class: "badge verify", style: "margin-left:6px", text: "Perlu verifikasi manual" }) : null)),
      h("p", { class: "q-text", text: x.text }),
      h("div", { class: "r-options" }, opts),
      h("p", { class: "answer-line" }, h("b", { text: "Jawaban Anda: " }), x.chosenId ? label(x.chosenId) : "Tidak dijawab"),
      h("p", { class: "answer-line" }, h("b", { text: "Jawaban benar: " }), label(x.correctId)),
      h("div", { class: "explain" }, h("div", { class: "h", text: "Pembahasan" }), x.explanation));
  }

  /* ================= Inisialisasi ================= */
  document.getElementById("brand").addEventListener("click", () => { closeModal(); goHome(); });
  document.addEventListener("visibilitychange", () => {
    if (!active) return;
    if (document.hidden) { if (view === "quiz") stopClock(); }
    else if (view === "quiz") startClock();
  });
  window.addEventListener("pagehide", () => { if (active && view === "quiz") stopClock(); });

  function init() {
    loadBank();
    loadActive();
    if (active) renderQuiz(); else renderHome();
  }
  init();

  // Antarmuka kecil untuk pengujian
  window.QuizApp = { shuffle, createSession: (ids) => createSession(ids, ids.length), gradeSession, get bank() { return bank; } };
})();
