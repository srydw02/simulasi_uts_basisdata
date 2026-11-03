/* Logika simulasi: pilih bank soal, mode ujian/latihan/kunci, soal pilihan ganda
   dan esai, timer, power-up, penilaian, keluar tengah sesi, dan review. */
(function () {
  "use strict";

  var BANKS = window.QUIZ_BANKS || {};
  var BANK_KEYS = Object.keys(BANKS);
  var LETTERS = ["A", "B", "C", "D"];
  var RATIO_LABEL = { 1: "Sesuai", 0.5: "Sebagian", 0: "Belum sesuai" };

  var id = function (x) {
    return document.getElementById(x);
  };

  var dom = {
    brandMark: id("brandMark"),
    brandText: id("brandText"),
    btnExit: id("btnExit"),
    timerPill: id("timerPill"),
    timerText: id("timerText"),
    streakPill: id("streakPill"),
    streakText: id("streakText"),
    scorePill: id("scorePill"),
    scoreText: id("scoreText"),
    progress: id("progress"),
    progressFill: id("progressFill"),
    dots: id("dots"),
    screens: {
      banks: id("screenBanks"),
      modes: id("screenModes"),
      quiz: id("screenQuiz"),
      result: id("screenResult"),
      review: id("screenReview")
    },
    bankList: id("bankList"),
    modeBankName: id("modeBankName"),
    modeBankNote: id("modeBankNote"),
    modeSimNote: id("modeSimNote"),
    btnChangeBank: id("btnChangeBank"),
    shuffleInput: id("shuffleInput"),
    qBadge: id("qBadge"),
    qType: id("qType"),
    qText: id("qText"),
    options: id("options"),
    essayBox: id("essayBox"),
    essayInput: id("essayInput"),
    btnReveal: id("btnReveal"),
    keyBox: id("keyBox"),
    keyBody: id("keyBody"),
    feedbackLabel: id("feedbackLabel"),
    btnNext: id("btnNext"),
    dock: id("dock"),
    counts: { fifty: id("countFifty"), skip: id("countSkip"), double: id("countDouble") },
    modal: id("modal"),
    modalText: id("modalText"),
    resultBadge: id("resultBadge"),
    scoreRing: id("scoreRing"),
    resultPercent: id("resultPercent"),
    resultCorrect: id("resultCorrect"),
    resultStats: id("resultStats"),
    reviewChips: id("reviewChips"),
    reviewList: id("reviewList")
  };

  var CHECK =
    '<svg class="opt__mark" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 13 4.5 4.5L19 7"/></svg>';
  var CROSS =
    '<svg class="opt__mark" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';

  var bank = null;
  var ITEMS = [];
  var TOTAL = 0;
  var LIMIT = 30;
  var s = null;
  var tickId = null;
  var autoId = null;

  /* ---------------- util ---------------- */

  function shuffleArray(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  function fmt(sec) {
    var m = Math.floor(sec / 60);
    var r = Math.floor(sec % 60);
    return (m < 10 ? "0" : "") + m + ":" + (r < 10 ? "0" : "") + r;
  }

  function num(n) {
    return n.toLocaleString("id-ID");
  }

  function plain(html) {
    var d = document.createElement("div");
    d.innerHTML = html;
    return d.textContent;
  }

  function current() {
    return ITEMS[s.pos];
  }

  /* ---------------- layar ---------------- */

  function show(name) {
    Object.keys(dom.screens).forEach(function (k) {
      dom.screens[k].classList.toggle("is-active", k === name);
    });

    var quiz = name === "quiz";
    var timed = quiz && s && s.mode === "simulasi";
    dom.btnExit.hidden = !quiz;
    dom.brandMark.hidden = quiz;
    dom.brandText.hidden = quiz;
    dom.dock.hidden = !(timed && current().type === "mcq");
    dom.progress.hidden = !quiz;
    dom.timerPill.hidden = !timed;
    dom.scorePill.hidden = !quiz;
    dom.streakPill.hidden = !quiz;
    closeModal();
    window.scrollTo(0, 0);
  }

  function renderBanks() {
    dom.bankList.textContent = "";
    BANK_KEYS.forEach(function (key) {
      var b = BANKS[key];
      var kinds = b.mcq.length + " pilihan ganda";
      if (b.essay.length) kinds += " &middot; " + b.essay.length + " esai";

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bank";
      btn.style.setProperty("--accent", b.accent);
      btn.innerHTML =
        '<span class="bank__kicker">' +
        b.kicker +
        "</span>" +
        '<strong class="bank__name">' +
        b.name +
        "</strong>" +
        '<small class="bank__note">' +
        b.note +
        "</small>" +
        '<span class="bank__meta">' +
        kinds +
        "</span>" +
        '<span class="bank__go">Pilih</span>';
      btn.addEventListener("click", function () {
        openModes(b);
      });
      dom.bankList.appendChild(btn);
    });
  }

  function openModes(b) {
    bank = b;
    dom.modeBankName.textContent = b.name;
    dom.modeBankNote.innerHTML = b.note;
    dom.modeSimNote.textContent =
      b.secondsPerQuestion + " detik per soal pilihan ganda, poin dihitung otomatis.";
    show("modes");
  }

  /* ---------------- sesi ---------------- */

  function start(mode, shuffled) {
    ITEMS = [];
    var pg = 0;
    var es = 0;
    bank.mcq.forEach(function (q) {
      pg += 1;
      ITEMS.push({
        type: "mcq",
        label: "PG " + pg,
        question: q.question,
        options: q.options,
        answer: q.answer,
        src: q.src
      });
    });
    bank.essay.forEach(function (q) {
      es += 1;
      ITEMS.push({ type: "essay", label: "Esai " + es, question: q.question, key: q.answer, src: q.src });
    });
    TOTAL = ITEMS.length;
    LIMIT = bank.secondsPerQuestion;

    var order = [];
    for (var i = 0; i < TOTAL; i++) order.push(i);
    if (shuffled) shuffleArray(order);

    s = {
      mode: mode,
      order: order,
      pos: 0,
      records: new Array(TOTAL).fill(null),
      score: 0,
      streak: 0,
      best: 0,
      powers: { fifty: 2, skip: 2, double: 2 },
      armed: false,
      locked: false,
      left: LIMIT,
      startedAt: Date.now()
    };

    dom.reviewChips.querySelectorAll(".chip").forEach(function (c) {
      c.classList.toggle("is-on", c.dataset.filter === "all");
    });

    if (mode === "kunci") {
      dom.reviewChips.hidden = true;
      renderReview("all", true);
      show("review");
      return;
    }

    dom.reviewChips.hidden = false;
    buildDots();
    paintHud();
    renderQuestion();
    show("quiz");
  }

  function buildDots() {
    dom.dots.textContent = "";
    for (var i = 0; i < TOTAL; i++) {
      var d = document.createElement("span");
      d.className = "dot";
      dom.dots.appendChild(d);
    }
  }

  function paintHud() {
    dom.scoreText.textContent = num(s.score);
    dom.streakText.textContent = String(s.streak);
    dom.timerText.textContent = fmt(s.left);
    dom.timerPill.classList.toggle("is-low", s.mode === "simulasi" && s.left <= 5);
    dom.progressFill.style.width = (s.pos / TOTAL) * 100 + "%";

    var dots = dom.dots.children;
    for (var i = 0; i < dots.length; i++) {
      var rec = s.records[s.order[i]];
      var cls = "dot" + (i === s.pos ? " is-now" : "");
      if (rec && rec.skipped) cls += " is-skip";
      else if (rec && rec.ratio >= 1) cls += " is-good";
      else if (rec && rec.ratio > 0) cls += " is-part";
      else if (rec) cls += " is-bad";
      dots[i].className = cls;
    }

    Object.keys(s.powers).forEach(function (k) {
      dom.counts[k].textContent = String(s.powers[k]);
    });
    var isMcq = current().type === "mcq";
    document.querySelectorAll(".power").forEach(function (b) {
      var k = b.dataset.power;
      b.disabled = s.powers[k] <= 0 || s.locked || (k === "fifty" && !isMcq);
      b.classList.toggle("is-armed", k === "double" && s.armed);
    });
    dom.dock.hidden = !(s.mode === "simulasi" && isMcq && dom.screens.quiz.classList.contains("is-active"));
  }

  function renderQuestion() {
    var item = current();
    s.locked = false;
    s.left = LIMIT;

    dom.qBadge.textContent = item.label + "  ·  " + (s.pos + 1) + "/" + TOTAL;
    dom.qType.textContent = item.type === "mcq" ? "Pilihan Ganda" : "Esai Uraian";
    dom.qType.className = "qtype" + (item.type === "mcq" ? "" : " qtype--essay");
    dom.qText.innerHTML = item.question;
    dom.options.textContent = "";
    dom.feedbackLabel.textContent = "";
    dom.feedbackLabel.className = "feedback__label";
    dom.btnNext.hidden = true;

    var isMcq = item.type === "mcq";
    dom.options.hidden = !isMcq;
    dom.essayBox.hidden = isMcq;

    if (isMcq) {
      item.options.forEach(function (text, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "opt";
        b.innerHTML =
          '<span class="opt__key">' +
          LETTERS[i] +
          "</span>" +
          '<span class="opt__text">' +
          text +
          "</span>" +
          '<span class="opt__slot"></span>';
        b.addEventListener("click", function () {
          resolve(i);
        });
        dom.options.appendChild(b);
      });
    } else {
      dom.essayInput.value = "";
      dom.essayInput.disabled = false;
      dom.keyBox.hidden = true;
      dom.btnReveal.hidden = false;
      dom.btnReveal.disabled = false;
    }

    paintHud();
    startTimer();
  }

  function startTimer() {
    stopTimer();
    if (s.mode !== "simulasi" || current().type !== "mcq") return;
    tickId = setInterval(function () {
      s.left -= 0.1;
      if (s.left <= 0) {
        s.left = 0;
        paintHud();
        resolve(null);
        return;
      }
      paintHud();
    }, 100);
  }

  function stopTimer() {
    if (tickId) clearInterval(tickId);
    if (autoId) clearTimeout(autoId);
    tickId = autoId = null;
  }

  /* ---------------- menjawab ---------------- */

  function resolve(picked) {
    if (s.locked) return;
    s.locked = true;
    stopTimer();

    var item = current();
    var ratio = picked === item.answer ? 1 : 0;
    var gained = scoreFor(item, ratio);

    s.records[s.order[s.pos]] = {
      type: "mcq",
      picked: picked,
      ratio: ratio,
      skipped: false,
      text: null,
      ms: s.mode === "simulasi" ? Math.round((LIMIT - s.left) * 1000) : null
    };

    paintOptions(item, picked);
    say(
      ratio === 1
        ? "Benar" + (gained ? "  +" + num(gained) + " poin" : "")
        : picked === null
          ? "Waktu habis - kunci: " + plain(item.options[item.answer])
          : "Kurang tepat - kunci: " + plain(item.options[item.answer]),
      ratio === 1 ? "is-good" : picked === null ? "is-time" : "is-bad"
    );
    afterAnswer(ratio === 1);
  }

  function resolveEssay(ratio) {
    if (s.locked) return;
    s.locked = true;
    stopTimer();

    var item = current();
    var gained = scoreFor(item, ratio);

    s.records[s.order[s.pos]] = {
      type: "essay",
      picked: null,
      ratio: ratio,
      skipped: false,
      text: dom.essayInput.value.trim(),
      ms: null
    };

    dom.essayInput.disabled = true;
    dom.btnReveal.hidden = true;

    say(
      RATIO_LABEL[ratio] + (gained ? "  +" + num(gained) + " poin" : ""),
      ratio >= 1 ? "is-good" : ratio > 0 ? "is-time" : "is-bad"
    );
    afterAnswer(ratio >= 1);
  }

  function scoreFor(item, ratio) {
    if (ratio <= 0) {
      s.streak = 0;
      s.armed = false;
      return 0;
    }
    var base = item.type === "mcq" ? 100 + (s.mode === "simulasi" ? Math.round(60 * (s.left / LIMIT)) : 0) : 100;
    var gained = Math.round(base * ratio);
    if (s.armed) {
      gained *= 2;
      s.armed = false;
    }
    s.score += gained;
    s.streak += 1;
    s.best = Math.max(s.best, s.streak);
    return gained;
  }

  function say(text, cls) {
    dom.feedbackLabel.textContent = text;
    dom.feedbackLabel.className = "feedback__label " + cls;
    dom.btnNext.hidden = false;
    paintHud();
    if (s.mode === "simulasi") {
      autoId = setTimeout(advance, cls === "is-good" ? 1200 : 2400);
    }
  }

  function paintOptions(item, picked) {
    var btns = dom.options.children;
    for (var i = 0; i < btns.length; i++) {
      btns[i].disabled = true;
      var slot = btns[i].querySelector(".opt__slot");
      if (i === item.answer) {
        btns[i].classList.add("is-correct");
        slot.innerHTML = CHECK;
      } else if (i === picked) {
        btns[i].classList.add("is-wrong");
        slot.innerHTML = CROSS;
      } else {
        btns[i].classList.add("is-dim");
      }
    }
  }

  function advance() {
    stopTimer();
    if (s.pos + 1 >= TOTAL) {
      finish();
      return;
    }
    s.pos += 1;
    renderQuestion();
  }

  /* ---------------- power-up ---------------- */

  function skipQuestion() {
    if (s.locked || s.powers.skip <= 0) return;
    s.powers.skip -= 1;
    s.records[s.order[s.pos]] = { type: current().type, picked: null, ratio: 0, skipped: true, text: null, ms: null };
    advance();
  }

  function useFifty() {
    if (s.locked || s.powers.fifty <= 0 || current().type !== "mcq") return;
    var item = current();
    var wrong = [];
    for (var i = 0; i < item.options.length; i++) {
      if (i !== item.answer) wrong.push(i);
    }
    shuffleArray(wrong);
    s.powers.fifty -= 1;
    wrong.slice(0, 2).forEach(function (k) {
      dom.options.children[k].classList.add("is-out");
      dom.options.children[k].disabled = true;
    });
    paintHud();
  }

  function armDouble() {
    if (s.locked || s.powers.double <= 0 || s.armed) return;
    s.powers.double -= 1;
    s.armed = true;
    paintHud();
  }

  /* ---------------- hasil ---------------- */

  function tally() {
    var sum = 0;
    var full = 0;
    var part = 0;
    var essayDone = 0;
    var unanswered = 0;
    s.records.forEach(function (r) {
      if (!r || r.skipped) {
        unanswered += 1;
        return;
      }
      sum += r.ratio;
      if (r.ratio >= 1) full += 1;
      else if (r.ratio > 0) part += 1;
      if (r.type === "essay") essayDone += 1;
    });
    return { sum: sum, full: full, part: part, essayDone: essayDone, unanswered: unanswered };
  }

  function finish() {
    stopTimer();
    var secs = Math.max(1, Math.round((Date.now() - s.startedAt) / 1000));
    var t = tally();
    var pct = Math.round((t.sum / TOTAL) * 100);
    var nEssay = bank.essay.length;

    dom.resultBadge.textContent =
      pct >= 80 ? "Lulus dengan baik" : pct >= 65 ? "Cukup" : "Masih perlu latihan";
    dom.scoreRing.style.setProperty("--pct", pct);
    dom.resultPercent.textContent = pct + "%";
    dom.resultCorrect.textContent = t.full + " benar penuh dari " + TOTAL + " soal";

    var stats = [
      ["Nilai", pct],
      ["Poin", num(s.score)],
      ["Benar", t.full + "/" + TOTAL],
      ["Sebagian", t.part]
    ];
    if (nEssay) stats.push(["Esai dinilai", t.essayDone + "/" + nEssay]);
    stats.push(["Waktu", fmt(secs)], ["Streak", s.best], ["Belum dijawab", t.unanswered]);

    dom.resultStats.textContent = "";
    stats.forEach(function (row) {
      var d = document.createElement("div");
      d.className = "stat";
      d.innerHTML = "<b>" + row[1] + "</b><span>" + row[0] + "</span>";
      dom.resultStats.appendChild(d);
    });

    show("result");
  }

  /* ---------------- review / kunci ---------------- */

  function renderReview(filter, isKeyOnly) {
    dom.reviewList.textContent = "";
    var shown = 0;

    ITEMS.forEach(function (item, idx) {
      var rec = s ? s.records[idx] : null;
      var state = !rec || rec.skipped ? (isKeyOnly ? "all" : "wrong") : rec.ratio >= 1 ? "correct" : "wrong";
      if (filter !== "all" && state !== filter) return;

      shown += 1;
      var card = document.createElement("article");
      card.className = "rev";

      var head =
        '<p class="rev__q"><span class="rev__num">' +
        item.label.replace(/\s+/g, "") +
        "</span><span>" +
        item.question +
        "</span></p>";

      var body = "";
      if (item.type === "mcq") {
        body = '<div class="rev__opts">';
        item.options.forEach(function (text, i) {
          var isKey = i === item.answer;
          var isMineBad = rec && rec.picked === i && rec.ratio < 1;
          var cls = "rev__opt" + (isKey ? " is-key" : "") + (isMineBad ? " is-mine-bad" : "");
          var tag = isKey ? '<span class="tag tag-key">Kunci</span>' : "";
          if (isMineBad) tag += '<span class="tag tag-mine">Jawabanmu</span>';
          body +=
            '<div class="' + cls + '"><b>' + LETTERS[i] + "</b><span>" + text + "</span>" + tag + "</div>";
        });
        body += "</div>";
      } else {
        body =
          '<div class="rev__key"><span class="tag tag-key">Kunci</span><div class="rev__keybody">' +
          item.key +
          "</div></div>";
        if (rec && rec.text)
          body +=
            '<p class="rev__mine"><span>Jawabanmu</span>' + escapeHtml(rec.text) + "</p>";
      }

      var foot = "";
      if (rec && rec.skipped) foot = "Soal dilewati dengan power-up.";
      else if (!rec && !isKeyOnly) foot = "Soal tidak dijawab.";
      else if (rec && rec.type === "essay") foot = "Penilaian mandiri: " + RATIO_LABEL[rec.ratio] + ".";
      else if (rec && rec.ms !== null) foot = "Waktu jawab: " + (rec.ms / 1000).toFixed(1) + " detik.";

      if (item.src) foot += (foot ? " &middot; " : "") + "Sumber: " + item.src;

      card.innerHTML = head + body + (foot ? '<p class="rev__foot">' + foot + "</p>" : "");
      dom.reviewList.appendChild(card);
    });

    if (!shown) {
      var p = document.createElement("p");
      p.className = "rev__foot";
      p.textContent = "Tidak ada soal pada filter ini.";
      dom.reviewList.appendChild(p);
    }
  }

  function escapeHtml(t) {
    return t.replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  /* ---------------- modal keluar ---------------- */

  function openModal() {
    var t = tally();
    var done = TOTAL - t.unanswered;
    dom.modalText.textContent =
      done === 0
        ? "Sesi ini belum ada yang dijawab. Progres akan dibuang."
        : "Baru " +
          done +
          " dari " +
          TOTAL +
          " soal yang dinilai. Keluar membuang progres, atau selesaikan dulu untuk melihat hasil.";
    dom.modal.hidden = false;
    id("modalStay").focus();
  }

  function closeModal() {
    dom.modal.hidden = true;
  }

  /* ---------------- event ---------------- */

  document.querySelectorAll(".mode").forEach(function (btn) {
    btn.addEventListener("click", function () {
      start(btn.dataset.mode, dom.shuffleInput.checked);
    });
  });

  dom.btnChangeBank.addEventListener("click", function () {
    show("banks");
  });
  id("btnToBanks").addEventListener("click", function () {
    show("banks");
  });

  dom.btnNext.addEventListener("click", advance);
  id("btnRetry").addEventListener("click", function () {
    start(s && s.mode === "latihan" ? "latihan" : "simulasi", dom.shuffleInput.checked);
  });

  dom.btnReveal.addEventListener("click", function () {
    dom.keyBody.innerHTML = current().key;
    dom.keyBox.hidden = false;
    dom.btnReveal.hidden = true;
  });

  dom.keyBox.addEventListener("click", function (e) {
    var b = e.target.closest(".grade");
    if (b) resolveEssay(Number(b.dataset.ratio));
  });

  id("btnReviewWrong").addEventListener("click", function () {
    dom.reviewChips.hidden = false;
    setFilter("wrong");
    show("review");
  });

  id("btnReviewAll").addEventListener("click", function () {
    dom.reviewChips.hidden = false;
    setFilter("all");
    show("review");
  });

  id("btnBack").addEventListener("click", function () {
    show(s && s.mode !== "kunci" && s.records.some(Boolean) ? "result" : "banks");
  });

  function setFilter(f) {
    dom.reviewChips.querySelectorAll(".chip").forEach(function (c) {
      c.classList.toggle("is-on", c.dataset.filter === f);
    });
    renderReview(f, s ? s.mode === "kunci" : true);
  }

  dom.reviewChips.addEventListener("click", function (e) {
    var b = e.target.closest(".chip");
    if (b) setFilter(b.dataset.filter);
  });

  dom.dock.addEventListener("click", function (e) {
    var b = e.target.closest(".power");
    if (!b || b.disabled) return;
    if (b.dataset.power === "fifty") useFifty();
    if (b.dataset.power === "skip") skipQuestion();
    if (b.dataset.power === "double") armDouble();
  });

  dom.btnExit.addEventListener("click", openModal);
  id("modalStay").addEventListener("click", closeModal);
  id("modalQuit").addEventListener("click", function () {
    stopTimer();
    s = null;
    show("banks");
  });
  id("modalFinish").addEventListener("click", function () {
    closeModal();
    finish();
  });

  document.addEventListener("keydown", function (e) {
    if (!dom.modal.hidden) {
      if (e.key === "Escape") closeModal();
      return;
    }
    if (!dom.screens.quiz.classList.contains("is-active")) return;
    if (e.key === "Escape") {
      openModal();
      return;
    }
    if (current().type === "mcq" && e.key >= "1" && e.key <= "4") {
      var b = dom.options.children[Number(e.key) - 1];
      if (b && !b.disabled) b.click();
    }
    if (e.key === "Enter" && !dom.btnNext.hidden) advance();
  });

  renderBanks();
  show("banks");
})();
