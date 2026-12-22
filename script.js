(function () {
  "use strict";

  var C = window.SITE_CONFIG;
  var $ = function (id) { return document.getElementById(id); };
  var STORE_UNLOCK = "since0108.unlocked";
  var STORE_LETTER = "since0108.letter";

  /* Safe storage wrappers (storage can be blocked in private modes). */
  function sGet(store, key) { try { return store.getItem(key); } catch (e) { return null; } }
  function sSet(store, key, val) { try { store.setItem(key, val); } catch (e) {} }
  function sDel(store, key) { try { store.removeItem(key); } catch (e) {} }


  /* ---------- Little sticker doodles (original inline SVGs, nothing to load) ---------- */
  var INK = "#1a1114";
  var BODY_D = "M24 106 C12 66 22 24 62 22 C100 20 110 58 102 88 C99 98 100 104 101 108Z";

  function stroke(d, w, c) {
    return '<path d="' + d + '" fill="none" stroke="' + (c || INK) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function blob(d, fill) {
    return '<path d="' + d + '" fill="' + (fill || "#fff") + '" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>';
  }
  function dot(cx, cy, r, fill, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '"' : "") + '/>';
  }
  function cheeks(y, x1, x2, rx) {
    return '<ellipse cx="' + x1 + '" cy="' + y + '" rx="' + (rx || 6) + '" ry="3.5" fill="#ffadc0"/>' +
           '<ellipse cx="' + x2 + '" cy="' + y + '" rx="' + (rx || 6) + '" ry="3.5" fill="#ffadc0"/>';
  }
  function heart(x, y, s) {
    return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0 9 C-13 -1 -11 -13 -4.5 -13 C-1.5 -13 0 -10 0 -8.5 C0 -10 1.5 -13 4.5 -13 C11 -13 13 -1 0 9Z" fill="#ff7f9a" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
  }
  function spark(x, y, s, d) {
    return '<path class="spark" style="animation-delay:' + d + 's" transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0 -7 Q1 -1 7 0 Q1 1 0 7 Q-1 1 -7 0 Q-1 -1 0 -7Z" fill="#f6d6c9"/>';
  }

  var EYES_LAUGH = stroke("M38 48 L53 55 L38 62") + stroke("M85 48 L70 55 L85 62");
  var EYES_HAPPY = stroke("M37 58 Q45 47 53 58") + stroke("M70 58 Q78 47 86 58");
  var SMILE = stroke("M53 70 Q61 79 69 70", 3.5);
  var SMILE_OPEN = '<path d="M52 68 Q61 86 70 68Z" fill="#ff7f9a" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>';

  var ICONS = {
    /* laughing blob */
    giggle:
      blob(BODY_D) + EYES_LAUGH + cheeks(68, 32, 91) + SMILE_OPEN +
      stroke("M108 30 L116 24", 3.5, "#f3b9c1") + stroke("M112 44 L121 42", 3.5, "#f3b9c1") + stroke("M6 40 L-2 35", 3.5, "#f3b9c1") +
      heart(96, 14, .9) + spark(12, 70, .8, 1.1),
    /* happy blob with a heart */
    yes:
      blob(BODY_D) + EYES_HAPPY + cheeks(68, 32, 91) + SMILE_OPEN +
      heart(100, 20, 1.15) + spark(10, 36, .9, 0) + spark(112, 62, .7, .8),
    /* blob proudly holding up a black hair tie */
    hairtie:
      blob(BODY_D) + EYES_HAPPY + cheeks(68, 32, 91) + SMILE +
      stroke("M101 80 Q119 64 110 38", 4.5) + dot(109, 34, 5.5, "#fff", 3.5) +
      '<ellipse cx="104" cy="20" rx="14" ry="9" fill="none" stroke="' + INK + '" stroke-width="8"/>' +
      stroke("M93 16 Q99 10 108 11", 1.8, "#fff") + spark(10, 30, .9, 0) + spark(60, 8, .6, .9),
    /* two shy blobs holding hands */
    holding:
      blob("M6 108 C-1 82 6 54 30 52 C52 50 59 74 55 92 C54 100 55 105 55 108Z") +
      blob("M65 108 C64 100 64 95 63 91 C59 72 68 50 90 52 C114 54 120 82 114 108Z", "#ffe9ee") +
      stroke("M16 70 Q21 62 26 70", 3.5) + stroke("M34 70 Q39 62 44 70", 3.5) + cheeks(79, 12, 48, 4) + stroke("M25 80 Q30 86 35 80", 3) +
      stroke("M78 70 Q83 62 88 70", 3.5) + stroke("M96 70 Q101 62 106 70", 3.5) + cheeks(79, 74, 110, 4) + stroke("M87 80 Q92 86 97 80", 3) +
      dot(60, 96, 7, "#fff", 3.5) + heart(60, 30, 1.1) + spark(14, 36, .8, 0) + spark(108, 34, .7, 1),
    /* blob holding a love letter */
    letter:
      blob(BODY_D) + EYES_HAPPY + cheeks(66, 32, 91) + SMILE +
      stroke("M24 88 Q24 104 34 104", 4) + stroke("M99 88 Q99 104 89 104", 4) +
      '<rect x="30" y="84" width="62" height="28" rx="4" fill="#ffe3e8" stroke="' + INK + '" stroke-width="4"/>' +
      stroke("M30 86 L61 101 L92 86", 3.5) + heart(61, 102, .55) + spark(104, 28, .9, 0) + spark(12, 40, .7, 1),
    /* happy blob holding a chocolate bar */
    chocolate:
      blob(BODY_D) + EYES_HAPPY + cheeks(66, 32, 91) + SMILE_OPEN +
      stroke("M24 88 Q24 104 34 104", 4) + stroke("M99 88 Q99 104 89 104", 4) +
      '<rect x="30" y="82" width="62" height="32" rx="5" fill="#8a5240" stroke="' + INK + '" stroke-width="4"/>' +
      '<rect x="30" y="82" width="62" height="10" rx="5" fill="#ff9fb5" stroke="' + INK + '" stroke-width="4"/>' +
      stroke("M45.5 94 L45.5 112", 2.5, "#5a3226") + stroke("M61 94 L61 112", 2.5, "#5a3226") + stroke("M76.5 94 L76.5 112", 2.5, "#5a3226") +
      stroke("M32 103 L90 103", 2.5, "#5a3226") + stroke("M36 98 L41 98", 2, "#c58a74") +
      heart(100, 22, 1) + spark(10, 40, .8, 0) + spark(112, 64, .6, .9),
    /* blob peeking over a gift */
    gift:
      blob(BODY_D) +
      dot(44, 40, 5.5, INK) + dot(78, 40, 5.5, INK) + dot(42.5, 38.4, 1.8, "#fff") + dot(76.5, 38.4, 1.8, "#fff") +
      cheeks(48, 31, 91, 5) + stroke("M55 47 Q61 54 67 47", 3.5) +
      '<rect x="29" y="82" width="64" height="28" rx="4" fill="#ffa9bb" stroke="' + INK + '" stroke-width="4"/>' +
      '<rect x="24" y="72" width="74" height="12" rx="4" fill="#ff7f9a" stroke="' + INK + '" stroke-width="4"/>' +
      '<rect x="56" y="72" width="10" height="38" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
      '<path d="M61 72 C48 72 40 60 47 56 C54 53 60 62 61 72Z" fill="#fff" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M61 72 C74 72 82 60 75 56 C68 53 62 62 61 72Z" fill="#fff" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      spark(108, 36, .9, 0) + spark(10, 48, .7, 1)
  };
  function iconSVG(name) {
    var body = ICONS[name];
    if (!body) return null;
    var wrap = document.createElement("span");
    wrap.innerHTML = '<svg viewBox="-6 0 132 120" role="presentation" focusable="false" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
    return wrap.firstChild;
  }
  function fillIcons() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-icon]"), function (el) {
      if (el.firstChild) return;
      var svg = iconSVG(el.getAttribute("data-icon"));
      if (svg) el.appendChild(svg);
    });
  }

  /* ---------- Ambient sky ---------- */
  function buildSky() {
    var sky = $("sky");
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var small = window.innerWidth < 720;
    var stars = small ? 36 : 70, hearts = small ? 4 : 7, i, el;
    var frag = document.createDocumentFragment();
    for (i = 0; i < stars; i++) {
      el = document.createElement("span");
      el.className = "star";
      var size = Math.random() * 2 + 1;
      el.style.cssText = "left:" + Math.random() * 100 + "%;top:" + Math.random() * 100 + "%;width:" + size + "px;height:" + size + "px;--d:" + (3 + Math.random() * 5) + "s;--delay:" + (-Math.random() * 6) + "s";
      frag.appendChild(el);
    }
    if (!reduce) {
      for (i = 0; i < hearts; i++) {
        el = document.createElement("span");
        el.className = "mini-heart";
        el.textContent = "♡";
        el.style.cssText = "left:" + Math.random() * 100 + "%;top:" + (100 + Math.random() * 10) + "%;--s:" + (10 + Math.random() * 10) + "px;--d:" + (20 + Math.random() * 18) + "s;--delay:" + (-Math.random() * 30) + "s;--x:" + (Math.random() * 60 - 30) + "px";
        frag.appendChild(el);
      }
    }
    sky.appendChild(frag);
  }

  /* ---------- Password ---------- */
  function sha256Hex(text) {
    var data = new TextEncoder().encode(text);
    return crypto.subtle.digest("SHA-256", data).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) {
        return ("0" + b.toString(16)).slice(-2);
      }).join("");
    });
  }

  function checkPassword(entered) {
    entered = entered.trim().toLowerCase(); /* not case-sensitive: phone keyboards love capitals */
    if (C.passwordHash) {
      if (!(window.crypto && crypto.subtle)) {
        return Promise.reject(new Error("Hashing needs HTTPS or localhost."));
      }
      return sha256Hex(entered).then(function (h) { return h === C.passwordHash.trim().toLowerCase(); });
    }
    return Promise.resolve(entered === String(C.password).trim().toLowerCase());
  }

  function unlock(instant) {
    var lock = $("lock");
    $("site").hidden = false;
    document.body.classList.remove("is-locked");
    if (instant) { lock.hidden = true; }
    else {
      lock.classList.add("is-leaving");
      setTimeout(function () { lock.hidden = true; }, 850);
    }
    startSite();
  }

  function setupLock() {
    var needsPassword = !!(C.passwordHash || C.password);
    if (!needsPassword || sGet(window.sessionStorage, STORE_UNLOCK) === "1") {
      unlock(true);
      return;
    }
    var form = $("lockForm"), input = $("pw"), err = $("pwError");
    input.focus();
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      err.textContent = "";
      checkPassword(input.value).then(function (ok) {
        if (ok) {
          sSet(window.sessionStorage, STORE_UNLOCK, "1");
          unlock(false);
        } else {
          err.textContent = "Hmm, that's not it. Try again?";
          form.classList.remove("shake");
          void form.offsetWidth;
          form.classList.add("shake");
          input.select();
        }
      }).catch(function (ex) { err.textContent = ex.message; });
    });
  }

  /* ---------- Content ---------- */
  function renderContent() {
    $("heroDate").textContent = C.heroDate;
    $("heroText").textContent = C.heroText;
    $("surpriseText").textContent = C.surpriseText;
    $("surpriseBtn").textContent = C.surpriseButton;
    renderLetter(sGet(window.localStorage, STORE_LETTER));
    renderTimeline();
    fillIcons();
  }

  function renderLetter(saved) {
    var body = $("letterBody"), sign = $("letterSign");
    body.textContent = "";
    var paras = C.letter, signature = C.letterSignature;
    if (saved) {
      try {
        var obj = JSON.parse(saved);
        if (obj && Array.isArray(obj.paras) && typeof obj.sign === "string") { paras = obj.paras; signature = obj.sign; }
      } catch (e) {}
    }
    paras.forEach(function (t) {
      var p = document.createElement("p");
      p.textContent = t;
      body.appendChild(p);
    });
    sign.textContent = signature;
  }

  function setupLetterEditing() {
    var body = $("letterBody"), sign = $("letterSign");
    var edit = $("editLetter"), reset = $("resetLetter"), note = $("editNote");
    var editing = false;

    function setEditable(on) {
      editing = on;
      body.contentEditable = on ? "true" : "false";
      sign.contentEditable = on ? "true" : "false";
      edit.textContent = on ? "Save letter" : "Edit letter";
      edit.setAttribute("aria-pressed", on ? "true" : "false");
      reset.hidden = !on && !sGet(window.localStorage, STORE_LETTER);
      note.hidden = !on;
      if (on) body.focus();
    }

    edit.addEventListener("click", function () {
      if (editing) {
        var paras = Array.prototype.map.call(body.querySelectorAll("p"), function (p) { return p.textContent; })
          .filter(function (t) { return t.trim(); });
        if (!paras.length) paras = [body.textContent.trim()];
        sSet(window.localStorage, STORE_LETTER, JSON.stringify({ paras: paras, sign: sign.textContent.trim() }));
        renderLetter(sGet(window.localStorage, STORE_LETTER));
        setEditable(false);
      } else {
        setEditable(true);
      }
    });
    reset.addEventListener("click", function () {
      sDel(window.localStorage, STORE_LETTER);
      renderLetter(null);
      setEditable(false);
    });
    setEditable(false);
  }

  /* ---------- Memories file parser (memories/memories.js) ---------- */
  var MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var MEMORY_KEYS = { date: 1, time: 1, approximate: 1, between: 1, title: 1, note: 1, icon: 1, image: 1 };
  var DEFAULT_ICONS = ["giggle", "yes", "letter", "gift"];

  function monthIndex(name) {
    var n = String(name).toLowerCase().replace(/\./g, "");
    for (var i = 0; i < 12; i++) {
      var full = MONTH_NAMES[i].toLowerCase();
      if (n === full || n === full.slice(0, 3) || (i === 8 && n === "sept")) return i;
    }
    return -1;
  }
  function validDate(y, m, d) {
    var t = new Date(Date.UTC(y, m, d));
    return t.getUTCFullYear() === y && t.getUTCMonth() === m && t.getUTCDate() === d ? { y: y, m: m, d: d } : null;
  }
  function parseDate(str) {
    var s = String(str || "").trim(), m, mo;
    if ((m = s.match(/^(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z.]+),?\s+(\d{4})$/))) { mo = monthIndex(m[2]); if (mo >= 0) return validDate(+m[3], mo, +m[1]); }
    if ((m = s.match(/^([A-Za-z.]+)\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})$/))) { mo = monthIndex(m[1]); if (mo >= 0) return validDate(+m[3], mo, +m[2]); }
    if ((m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/))) return validDate(+m[1], +m[2] - 1, +m[3]);
    if ((m = s.match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{4})$/))) return validDate(+m[3], +m[2] - 1, +m[1]); /* day/month/year */
    return null;
  }
  /* "5:30 PM", "5 pm", "17:30"  ->  minutes after midnight (or null) */
  function parseTime(str) {
    var s = String(str || "").trim(), m, h, min;
    if ((m = s.match(/^(\d{1,2})(?::(\d{2}))?\s*([ap])\.?\s*m\.?$/i))) {
      h = +m[1]; min = m[2] ? +m[2] : 0;
      if (h < 1 || h > 12 || min > 59) return null;
      h = h % 12 + (m[3].toLowerCase() === "p" ? 12 : 0);
      return h * 60 + min;
    }
    if ((m = s.match(/^(\d{1,2}):(\d{2})$/))) {
      h = +m[1]; min = +m[2];
      return h > 23 || min > 59 ? null : h * 60 + min;
    }
    return null;
  }
  function fmtTime(mins) {
    var h24 = Math.floor(mins / 60) % 24, mm = mins % 60;
    return (h24 % 12 || 12) + ":" + (mm < 10 ? "0" + mm : mm) + " " + (h24 < 12 ? "AM" : "PM");
  }

  function parseMemoryBlocks(text) {
    var blocks = [], cur = null, last = null;
    String(text || "").split(/\r?\n/).forEach(function (raw) {
      var line = raw.trim();
      if (!line || line.charAt(0) === "#") return;
      if (/^-{3,}$/.test(line)) { cur = null; last = null; return; }
      var m = line.match(/^([A-Za-z]+)\s*:\s*(.*)$/);
      var key = m ? m[1].toLowerCase() : "";
      if (m && Object.prototype.hasOwnProperty.call(MEMORY_KEYS, key)) {
        if (key === "date" && cur && cur.date) cur = null; /* a new date line starts a new memory */
        if (!cur) { cur = {}; blocks.push(cur); }
        cur[key] = m[2].trim();
        last = key;
      } else if (cur && last) {
        cur[last] = (cur[last] + " " + line).trim(); /* long note continued on the next line */
      }
    });
    return blocks;
  }

  function buildMemories(text) {
    var list = [], problems = [];
    parseMemoryBlocks(text).forEach(function (b, i) {
      var label = "Memory " + (i + 1) + (b.title ? ' ("' + b.title + '")' : "");
      var date = parseDate(b.date);
      if (!date || !b.title) {
        problems.push(label + ": needs a title and a date like 16 December 2026 - skipped.");
        return;
      }
      var between = null;
      if (b.between) {
        var parts = b.between.split(/\s*(?:-|–|—|\bto\b)\s*/i);
        var t1 = parts.length === 2 ? parseTime(parts[0]) : null, t2 = parts.length === 2 ? parseTime(parts[1]) : null;
        if (t1 !== null && t2 !== null) between = [t1, t2];
        else problems.push(label + ': could not read "between" - use something like 10:00 AM - 10:30 AM.');
      }
      var mins = parseTime(b.time);
      if (b.time && mins === null) problems.push(label + ': could not read the time "' + b.time + '" - use something like 5:30 PM.');
      if (mins === null && between) mins = Math.round((between[0] + between[1]) / 2);
      var approx = /^(y|yes|true|approx|approximate|approximately)$/i.test(b.approximate || "") || !!between;
      var icon = b.icon && ICONS[b.icon.toLowerCase()] ? b.icon.toLowerCase() : null;
      if (b.icon && !icon) problems.push(label + ': unknown icon "' + b.icon + '".');
      var image = "";
      if (b.image) {
        var im = b.image.trim();
        if (/^https?:\/\//i.test(im)) image = im;
        else if (/^[a-z][a-z0-9+.\-]*:/i.test(im) || im.charAt(0) === "/") problems.push(label + ': image "' + im + '" not allowed - put the photo in the memories folder and type just its file name.');
        else image = encodeURI(im.indexOf("/") === -1 ? "memories/" + im : im);
      }
      list.push({
        title: b.title,
        icon: icon || DEFAULT_ICONS[i % DEFAULT_ICONS.length],
        dateLabel: date.d + " " + MONTH_NAMES[date.m] + " " + date.y,
        timeLabel: mins === null ? "" : (approx ? "Approximately " : "") + fmtTime(mins),
        approximate: approx && mins !== null,
        timeNote: between ? "The actual time was somewhere between " + fmtTime(between[0]) + " and " + fmtTime(between[1]) + "." : "",
        description: b.note || "",
        image: image,
        sort: Date.UTC(date.y, date.m, date.d, 0, mins === null ? 0 : mins),
        order: i
      });
    });
    list.sort(function (a, b) { return a.sort - b.sort || a.order - b.order; });
    return { list: list, problems: problems };
  }

  function renderTimeline() {
    var list = $("timeline");
    list.textContent = "";
    var res = buildMemories(window.MEMORIES_TEXT);
    res.problems.forEach(function (p) { if (window.console) console.warn("[Since 01:08] " + p); });
    res.list.forEach(function (m) {
      var li = document.createElement("li");
      li.className = "memory";
      var card = document.createElement("div");
      card.className = "memory__card";

      var when = document.createElement("p");
      when.className = "memory__when";
      when.textContent = m.timeLabel ? m.dateLabel + " · " + m.timeLabel : m.dateLabel;
      if (m.approximate) {
        var tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = "Approximate";
        when.appendChild(tag);
      }

      var h = document.createElement("h3");
      h.className = "memory__title";
      h.textContent = m.title;

      var d = document.createElement("p");
      d.className = "memory__desc";
      d.textContent = m.description;

      var text = document.createElement("div");
      text.className = "memory__text";
      text.appendChild(when);
      text.appendChild(h);
      text.appendChild(d);
      if (m.timeNote) {
        var n = document.createElement("p");
        n.className = "memory__note";
        n.textContent = m.timeNote;
        text.appendChild(n);
      }
      if (m.image) {
        var img = document.createElement("img");
        img.className = "memory__photo";
        img.loading = "lazy";
        img.decoding = "async";
        img.alt = "Photo for: " + m.title;
        img.addEventListener("error", function () {
          img.remove();
          if (window.console) console.warn("[Since 01:08] Could not load photo: " + m.image);
        });
        img.src = m.image;
        text.appendChild(img);
      }
      var svg = m.icon ? iconSVG(m.icon) : null;
      if (svg) {
        var ic = document.createElement("div");
        ic.className = "memory__icon";
        ic.setAttribute("aria-hidden", "true");
        ic.appendChild(svg);
        card.appendChild(ic);
      }
      card.appendChild(text);
      li.appendChild(card);
      list.appendChild(li);
    });

    /* "More memories coming" card, always last */
    var soon = document.createElement("li");
    soon.className = "memory memory--soon";
    var sc = document.createElement("div");
    sc.className = "memory__card";
    var si = iconSVG("giggle");
    if (si) {
      var sw = document.createElement("div");
      sw.className = "memory__icon";
      sw.setAttribute("aria-hidden", "true");
      sw.appendChild(si);
      sc.appendChild(sw);
    }
    var st = document.createElement("div");
    st.className = "memory__text";
    var sh = document.createElement("h3");
    sh.className = "memory__title";
    sh.textContent = C.moreMemoriesTitle || "More memories coming…";
    st.appendChild(sh);
    if (C.moreMemoriesText) {
      var sp = document.createElement("p");
      sp.className = "memory__desc";
      sp.textContent = C.moreMemoriesText;
      st.appendChild(sp);
    }
    sc.appendChild(st);
    soon.appendChild(sc);
    list.appendChild(soon);

    /* Only when the address ends in ?check: list anything that couldn't be read */
    if (res.problems.length && /[?&]check\b/.test(window.location.search)) {
      var warn = document.createElement("p");
      warn.className = "note";
      warn.textContent = "Check memories.js: " + res.problems.join(" ");
      list.parentNode.appendChild(warn);
    }

    var items = list.querySelectorAll(".memory");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
        });
      }, { threshold: 0.15 });
      Array.prototype.forEach.call(items, function (it) { io.observe(it); });
    } else {
      Array.prototype.forEach.call(items, function (it) { it.classList.add("is-visible"); });
    }
  }

  /* ---------- Timer ----------
     Uses absolute time (Date.parse of an ISO string with +05:30), so it is
     correct in any viewer timezone. Handles a moment that is still ahead. */
  function setupTimer() {
    var target = Date.parse(C.momentISO);
    var els = { d: $("tDays"), h: $("tHours"), m: $("tMins"), s: $("tSecs") };
    var label = $("timerLabel");
    var pad = function (n) { return n < 10 ? "0" + n : String(n); };
    var lastMode = "";

    function tick() {
      var diff = Date.now() - target;
      var future = diff < 0;
      var mode = future ? "future" : "past";
      if (mode !== lastMode) {
        label.textContent = future ? "Counting down to 1:08 PM, 16 December 2026" : "Since 1:08 PM, 16 December 2026";
        lastMode = mode;
      }
      var total = Math.floor(Math.abs(diff) / 1000);
      var days = Math.floor(total / 86400);
      var hours = Math.floor((total % 86400) / 3600);
      var mins = Math.floor((total % 3600) / 60);
      var secs = total % 60;
      els.d.textContent = String(days);
      els.h.textContent = pad(hours);
      els.m.textContent = pad(mins);
      els.s.textContent = pad(secs);
    }
    tick();
    /* Align to the second boundary of the moment for a smooth tick. */
    setInterval(tick, 1000);
    document.addEventListener("visibilitychange", function () { if (!document.hidden) tick(); });
  }

  /* ---------- Surprise ---------- */
  function setupSurprise() {
    var btn = $("surpriseBtn"), box = $("surpriseBox");
    btn.addEventListener("click", function () {
      var open = box.classList.toggle("is-open");
      box.setAttribute("aria-hidden", open ? "false" : "true");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        btn.disabled = true;
        btn.textContent = "♡";
      }
    });
  }

  /* ---------- Music (optional, never autoplays) ---------- */
  function setupMusic() {
    var file = $("audioFile"), choose = $("audioChoose"), toggle = $("audioToggle"), audio = $("audio");
    var url = null;

    function setToggle(playing) {
      toggle.textContent = playing ? "❚❚ Pause" : "▶ Play";
      toggle.setAttribute("aria-label", playing ? "Pause music" : "Play music");
    }

    choose.addEventListener("click", function () { file.click(); });
    file.addEventListener("change", function () {
      var f = file.files && file.files[0];
      if (!f) return;
      if (url) URL.revokeObjectURL(url);
      url = URL.createObjectURL(f);
      audio.src = url;
      toggle.hidden = false;
      choose.textContent = "♪ Change";
      setToggle(false);
      /* Not autoplaying: the person presses Play. */
    });
    toggle.addEventListener("click", function () {
      if (audio.paused) {
        var p = audio.play();
        if (p && p.catch) p.catch(function () { setToggle(false); });
      } else {
        audio.pause();
      }
    });
    audio.addEventListener("play", function () { setToggle(true); });
    audio.addEventListener("pause", function () { setToggle(false); });
  }

  /* ---------- Active nav link ---------- */
  function setupNavHighlight() {
    var links = document.querySelectorAll(".nav__list a");
    if (!("IntersectionObserver" in window)) return;
    var map = {};
    Array.prototype.forEach.call(links, function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          Array.prototype.forEach.call(links, function (a) { a.classList.remove("is-active"); });
          if (map[en.target.id]) map[en.target.id].classList.add("is-active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) io.observe(s);
    });
  }

  var started = false;
  function startSite() {
    if (started) return;
    started = true;
    renderContent();
    setupLetterEditing();
    setupTimer();
    setupSurprise();
    setupMusic();
    setupNavHighlight();
  }

  buildSky();
  setupLock();
})();

