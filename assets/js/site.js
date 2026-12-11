/* EndoMD Texas — desktop preview. Shared header, footer, journey picker and article tools. */
(function () {
  "use strict";
  var root = document.documentElement.getAttribute("data-root") || "";
  var page = document.documentElement.getAttribute("data-page") || "";
  var I = root + "assets/icons/";
  var IMG = root + "assets/img/";
  var A = root + "articles/";

  var PAGES = {
    home: root + "index.html",
    guide: root + "beginners-guide.html",
    whatIs: A + "what-is-type-2-diabetes.html",
    complications: A + "complications-of-type-2-diabetes.html",
    sickDay: A + "sick-day-rules-type-2.html",
    meds: A + "medications-for-type-2-diabetes.html",
    loved: A + "when-someone-you-love-has-type-2.html",
    diet1: A + "diet-and-exercise-type-1.html",
    gdm: A + "what-is-gestational-diabetes.html",
    medicaid: A + "medicaid-in-texas.html",
    risk: root + "risk-check.html",
    first30: root + "first-30-days.html",
    community: root + "find-your-community.html",
    resources: root + "resources.html",
    glossary: root + "glossary.html",
    costs: root + "help-paying.html",
    about: root + "about.html",
    story: root + "share-your-story.html",
    search: root + "search.html",
    contact: root + "contact.html"
  };

  /* ---------- Header / footer (from the Figma "Desktop Default Nav Bar", "Top Navigation Bar" and "Footer" components) ---------- */
  PAGES.sitemap = root + "sitemap.html";
  function navLink(label, href, key) {
    var cur = key && key === page ? ' aria-current="page"' : "";
    return '<li><a href="' + href + '"' + cur + (href === "#" ? ' data-soon="The For DM Educators section isn’t part of this preview yet."' : "") + ">" + label + "</a></li>";
  }
  var searchIcon = '<svg class="search__icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m21 21-5.6-5.6"/></svg>';
  function searchForm(id, cls) {
    return '<form class="search ' + (cls || "") + '" role="search" action="' + PAGES.search + '" method="get" autocomplete="off">' + searchIcon +
      '<label class="sr-only" for="' + id + '">Search EndoMD Texas</label>' +
      '<input id="' + id + '" name="q" type="search" placeholder="Search" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="' + id + '-list">' +
      '<ul class="suggest" id="' + id + '-list" role="listbox" hidden></ul></form>';
  }

  var header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML =
      '<div class="site-header__inner">' +
      '<a class="site-header__logo" href="' + PAGES.home + '"><img src="' + I + 'logo.png" width="226" height="62" alt="EndoMD Texas home"></a>' +
      '<nav class="site-nav" aria-label="Main"><ul>' +
      navLink("Beginner’s Guide", PAGES.guide, "guide") +
      navLink("Managing the Costs", PAGES.costs, "costs") +
      navLink("Resources", PAGES.resources, "resources") +
      navLink("For DM Educators", "#") +
      "</ul></nav>" +
      searchForm("q", "site-header__search") +
      '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="mobile-menu"><span class="sr-only">Menu</span><span class="menu-btn__bars" aria-hidden="true"></span></button>' +
      "</div>" +
      '<div class="mobile-menu" id="mobile-menu" hidden>' +
      searchForm("mq", "mobile-menu__search") +
      '<nav aria-label="Main"><ul>' +
      navLink("Beginner’s Guide", PAGES.guide, "guide") +
      navLink("Managing Diabetes", PAGES.costs, "costs") +
      navLink("Resources", PAGES.resources, "resources") +
      navLink("Glossary", PAGES.glossary, "glossary") +
      navLink("About Us", PAGES.about, "about") +
      "</ul></nav></div>";
    var menuBtn = header.querySelector(".menu-btn"), menu = header.querySelector(".mobile-menu");
    function setMenu(open) {
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menu.hidden = !open;
      document.documentElement.classList.toggle("menu-open", open);
    }
    menuBtn.addEventListener("click", function () { setMenu(menuBtn.getAttribute("aria-expanded") !== "true"); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) { setMenu(false); menuBtn.focus(); } });
    window.matchMedia("(min-width: 1081px)").addEventListener("change", function (m) { if (m.matches) setMenu(false); });
  }

  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML =
      '<div class="site-footer__inner">' +
      '<div class="site-footer__nav">' +
      searchForm("fq", "site-footer__search") +
      "<div><h2>Quick Links</h2>" +
      '<div class="footer-links">' +
      '<ul><li><a href="' + PAGES.home + '">Home</a></li><li><a href="' + PAGES.guide + '">Beginner’s Guide</a></li><li><a href="' + PAGES.costs + '">Managing Diabetes</a></li><li><a href="' + PAGES.resources + '">Diabetes Resources</a></li></ul>' +
      '<ul><li><a href="' + PAGES.glossary + '">Glossary</a></li><li><a href="' + PAGES.about + '">About Us</a></li><li><a href="' + PAGES.contact + '">Contact</a></li></ul>' +
      '<ul><li><a href="' + PAGES.sitemap + '"' + (page === "sitemap" ? ' aria-current="page"' : "") + '>Sitemap</a></li><li><a href="#" data-soon>Terms of Use</a></li><li><a href="#" data-soon>Privacy Policy</a></li></ul>' +
      "</div></div></div>" +
      '<div class="site-footer__brand">' +
      '<img class="logo" src="' + I + 'logo.png" width="290" height="80" alt="EndoMD Texas">' +
      '<div>Designed and Developed by the<img class="unt" src="' + I + 'unt.png" width="259" height="65" alt="UNT College of Visual Arts and Design"></div>' +
      '<div>Follow EndoMD on Social Media<img class="social" src="' + I + 'social.png" width="132" height="34" alt="Facebook and YouTube"></div>' +
      '<div class="site-footer__legal"><a href="#" data-soon>Terms of Use</a><a href="#" data-soon>Privacy Policy</a></div>' +
      "</div></div>";
  }

  /* ---------- "Not in this preview" toast ---------- */
  var toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  document.body.appendChild(toast);
  var toastTimer;
  function say(msg) {
    toast.textContent = msg;
    toast.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("is-on"); }, 2600);
  }
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-soon]");
    if (!el) return;
    e.preventDefault();
    var msg = el.getAttribute("data-soon");
    say(msg && msg.length > 1 ? msg : "That page isn’t part of this preview yet.");
  });
  document.addEventListener("submit", function (e) {
    if (e.target.hasAttribute("data-soon-form")) { e.preventDefault(); say("Search isn’t part of this preview yet."); }
  });

  /* ---------- Journey picker ---------- */
  var JOURNEYS = {
    prediabetes: {
      card: "I have Prediabetes", title: "Prediabetes", short: "Prediabetes",
      desc: "Prediabetes means your blood sugar is higher than normal, but not yet high enough to be type 2 diabetes. The good news: small changes — a daily walk, fewer sugary drinks, losing even a few pounds — can keep it from turning into diabetes. About 1 in 3 Texas adults has prediabetes, and most don’t know it.",
      cta: "Take the 1-minute risk check", ctaHref: PAGES.risk,
      articles: [
        ["fa-pre-1", "Am I at Risk?", "Answer six yes-or-no questions to see if you should get your blood sugar checked.", "Start", PAGES.risk],
        ["fa-pre-2", "Small Steps That Work", "Walking, water and smaller plates — changes that fit ranch and farm life.", "Read More"],
        ["fa-pre-3", "Eating Well on a Budget", "Healthy meals from the grocery store you already shop at.", "Read More"]
      ],
      links: [["Risk Check", PAGES.risk], "Getting Tested", "Walking Plan", "Healthy Eating", ["Help Paying for Care", PAGES.costs], ["Community Resources", PAGES.community]]
    },
    type1: {
      card: "I have Type 1 Diabetes", title: "Type 1 Diabetes", short: "Type 1 Diabetes",
      desc: "If you have type 1 diabetes, your pancreas does not make insulin or makes very little insulin. Type 1 diabetes can affect people at any age, but commonly develops in children and young adults. People living with type 1 diabetes need daily insulin injections to control their blood glucose levels. Maintaining access to insulin is essential to life with Type 1 Diabetes.",
      cta: "Read: Diet and Exercise in Type 1", ctaHref: PAGES.diet1,
      articles: [
        ["fa-t1-1", "Symptoms of Type 1 Diabetes", "It’s important to understand how you feel, and what to do when you aren’t well.", "Read More"],
        ["fa-t1-2", "Managing Type 1 Diabetes", "We’ll help you understand the parts of Medicare, what they cover, and what they cost.", "Read More"],
        ["fa-t1-3", "Diet and Exercise In Type 1 Diabetes", "Plan meals, find ways to stay active, and maintain healthy blood sugar levels.", "Read More", PAGES.diet1]
      ],
      links: ["Type 1 Symptoms", "Managing Type 1", "Children and Parents", "Insulin Usage", ["Diet and Exercise", PAGES.diet1], ["Community Resources", PAGES.community]]
    },
    type2: {
      card: "I have Type 2 Diabetes", title: "Type 2 Diabetes", short: "Type 2 Diabetes",
      desc: "Type 2 diabetes is a chronic condition where the body does not make enough insulin or use it well. This causes sugar to build up in the blood. Some of the most common signs of Type 2 diabetes are feeling really thirsty, feeling really tired, having to urinate frequently, and having blurred vision. You can manage it effectively by eating healthy foods, checking your blood sugar levels, and taking prescribed medicines.",
      cta: "Read the full article", ctaHref: PAGES.whatIs,
      articles: [
        ["fa-t2-1", "What is Type 2 Diabetes?", "This article provides an overview of how and why Type 2 occurs and what to do about it.", "Read More", PAGES.whatIs],
        ["fa-t2-2", "Complications of Type 2 Diabetes", "This article explains how high blood sugar levels affect different parts of your body.", "Read More", PAGES.complications],
        ["fa-t2-3", "Sick Day Rules for Type 2 Diabetes", "Diabetics who are sick need to take special care to maintain blood sugar levels.", "Read More", PAGES.sickDay]
      ],
      links: [["What Is Type 2?", PAGES.whatIs], ["Complications", PAGES.complications], ["Sick Day Rules", PAGES.sickDay], ["Medications", PAGES.meds], ["Medicaid in Texas", PAGES.medicaid], ["Community Resources", PAGES.community]]
    },
    gestational: {
      card: "I have Gestational Diabetes", title: "Gestational Diabetes", short: "Gestational Diabetes",
      desc: "Gestational diabetes is diabetes that starts during pregnancy. It usually goes away after your baby is born, but it needs care now to keep you and your baby healthy. Most women manage it with healthy meals, staying active and checking blood sugar — some also need insulin.",
      cta: "Read the full article", ctaHref: PAGES.gdm,
      articles: [
        ["fa-ges-1", "What Is Gestational Diabetes?", "What it is, why it happens, and how it affects you and your baby.", "Read More", PAGES.gdm],
        ["fa-ges-2", "Checking Your Blood Sugar", "When and how to check — and what your numbers mean.", "Read More"],
        ["fa-ges-3", "After Your Baby Is Born", "Why a follow-up test 4–12 weeks after delivery matters.", "Read More"]
      ],
      links: [["What Is Gestational Diabetes?", PAGES.gdm], "Pregnancy Meal Plan", "Blood Sugar Checks", "After Delivery", ["Medicaid in Texas", PAGES.medicaid], ["Community Resources", PAGES.community]]
    },
    caregiver: {
      card: "I am a Caregiver for someone with Diabetes", title: "Caring for Someone with Diabetes", short: "Caregivers",
      desc: "You don’t need medical training to make a big difference. Learn the warning signs of high and low blood sugar, how to help with medicines and meals, and how to look after yourself too. Many caregivers in rural Texas drive long distances to appointments — we’ll help you plan ahead.",
      cta: "Read: When Someone You Love Has Diabetes", ctaHref: PAGES.loved,
      articles: [
        ["fa-care-1", "When Someone You Love Has Diabetes", "How to support without taking over — and how to talk about it.", "Read More", PAGES.loved],
        ["fa-care-2", "Spotting Low Blood Sugar", "Shaky, sweaty or confused? Know the signs and the 15-15 rule.", "Read More"],
        ["fa-care-3", "Find Support Near You", "Caregiver groups and respite help across rural Texas.", "Find Support", PAGES.community]
      ],
      links: [["Supporting a Loved One", PAGES.loved], "Warning Signs", ["Medicines", PAGES.meds], ["Help Paying for Care", PAGES.costs], ["Caregiver Support", PAGES.community], ["Community Resources", PAGES.community]]
    }
  };
  var ORDER = ["prediabetes", "type1", "type2", "gestational", "caregiver"];

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function hrefAttr(h) { return h ? 'href="' + h + '"' : 'href="#" data-soon'; }
  var arrow = '<img src="' + I + 'arrow-white.png" width="16" height="12" alt="">';
  var bookIcon = '<img src="' + I + 'article-icon.png" width="30" height="30" alt="">';

  function chips(list, soft) {
    return '<div class="chip-row">' + list.map(function (l) {
      var label = Array.isArray(l) ? l[0] : l, href = Array.isArray(l) ? l[1] : null;
      return '<a class="chip' + (soft ? " chip--soft" : "") + '" ' + hrefAttr(href) + "><span>" + esc(label) + "</span>" + bookIcon + "</a>";
    }).join("") + "</div>";
  }

  function renderPanel(picker, key) {
    var j = JOURNEYS[key];
    var body = picker.querySelector(".jpanel__body");
    var isHome = picker.classList.contains("journey--home");
    var html =
      '<h3 class="h-3" id="jpanel-title">' + esc(j.title) + "</h3>" +
      '<p class="jpanel__desc">' + esc(j.desc) + "</p>" +
      '<a class="btn" ' + hrefAttr(j.ctaHref) + ">" + esc(j.cta) + arrow + "</a>";
    if (isHome) {
      html += '<p class="jpanel__sub"><b>' + esc(j.short) + " Resources Links</b></p>" + chips(j.links, true);
    } else {
      html += '<p class="jpanel__sub"><b>Focused</b> Articles</p><div class="focus-cards">' +
        j.articles.map(function (a, i) {
          return '<article class="fcard"><img src="' + IMG + a[0] + '.jpg" width="327" height="185" alt="" loading="lazy">' +
            '<div class="fcard__body"><div><h3>' + esc(a[1]) + "</h3><p><b>Part " + (i + 1) + ".</b> " + esc(a[2]) + "</p></div>" +
            '<a class="btn" ' + hrefAttr(a[4]) + ">" + esc(a[3]) + arrow + "</a></div></article>";
        }).join("") + "</div>" +
        '<p class="jpanel__sub">Quick Links to Other <b>' + esc(j.short) + "</b> Articles</p>" + chips(j.links, false);
    }
    body.innerHTML = html;
  }

  function select(picker, key, focus) {
    var cards = picker.querySelectorAll(".jcard");
    var idx = ORDER.indexOf(key);
    cards.forEach(function (c, i) {
      var on = i === idx;
      c.setAttribute("aria-selected", on ? "true" : "false");
      c.tabIndex = on ? 0 : -1;
      if (on && focus) c.focus();
    });
    var arrowEl = picker.querySelector(".jpanel__arrow");
    var card = cards[idx], panel = picker.querySelector(".jpanel");
    if (arrowEl && card && panel) {
      var cr = card.getBoundingClientRect(), pr = panel.getBoundingClientRect();
      arrowEl.style.left = (cr.left + cr.width / 2 - pr.left) + "px";
    }
    renderPanel(picker, key);
    picker.setAttribute("data-current", key);
  }

  document.querySelectorAll("[data-journey]").forEach(function (picker) {
    var list = picker.querySelector(".journey__cards");
    var prefix = picker.classList.contains("journey--home") ? "home-card-" : "bg-card-";
    list.innerHTML = ORDER.map(function (k) {
      return '<button class="jcard" role="tab" type="button" data-key="' + k + '" aria-controls="jpanel" aria-selected="false">' +
        '<img src="' + IMG + prefix + k + '.jpg" width="249" height="' + (prefix === "home-card-" ? 415 : 198) + '" alt="">' +
        '<span class="jcard__title">' + esc(JOURNEYS[k].card) + "</span></button>";
    }).join("");
    list.addEventListener("click", function (e) {
      var b = e.target.closest(".jcard");
      if (!b) return;
      select(picker, b.getAttribute("data-key"));
      if (history.replaceState && picker.classList.contains("journey--bg")) history.replaceState(null, "", "#" + b.getAttribute("data-key"));
    });
    list.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var cur = ORDER.indexOf(picker.getAttribute("data-current"));
      var next = (cur + (e.key === "ArrowRight" ? 1 : -1) + ORDER.length) % ORDER.length;
      select(picker, ORDER[next], true);
      e.preventDefault();
    });
    var hash = location.hash.replace("#", "");
    var start = JOURNEYS[hash] ? hash : picker.getAttribute("data-journey");
    select(picker, start);
    window.addEventListener("resize", function () { select(picker, picker.getAttribute("data-current")); });
  });

  /* ---------- Article tools ---------- */
  var content = document.querySelector(".content");
  var toc = document.querySelector(".toc");
  if (content && toc) {
    var secs = content.querySelectorAll("section[id]");
    toc.innerHTML = Array.prototype.map.call(secs, function (s) {
      var h = s.querySelector("h2");
      return '<li><a href="#' + s.id + '">' + esc(s.getAttribute("data-toc") || h.getAttribute("data-toc") || h.textContent) + "</a></li>";
    }).join("");
    if ("IntersectionObserver" in window) {
      var links = toc.querySelectorAll("a");
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          links.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id); });
        });
      }, { rootMargin: "-110px 0px -60% 0px" });
      secs.forEach(function (s) { io.observe(s); });
    }
  }
  var printBtn = document.querySelector("[data-print]");
  if (printBtn) printBtn.addEventListener("click", function () { window.print(); });
  var shareBtn = document.querySelector("[data-share]");
  if (shareBtn) shareBtn.addEventListener("click", function () {
    if (navigator.share) { navigator.share({ title: document.title, url: location.href }).catch(function () {}); }
    else if (navigator.clipboard) { navigator.clipboard.writeText(location.href).then(function () { say("Link copied."); }); }
  });
  var brief = document.querySelector("[data-brief]");
  if (brief && content) brief.addEventListener("click", function () {
    var on = brief.getAttribute("aria-pressed") !== "true";
    brief.setAttribute("aria-pressed", on ? "true" : "false");
    content.classList.toggle("is-brief", on);
  });
  /* ---------- Supporting pages ---------- */
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function qs(name) { var m = new RegExp("[?&]" + name + "=([^&]*)").exec(location.search); return m ? decodeURIComponent(m[1].replace(/\+/g, " ")) : ""; }

  // Listen to this page (browser text-to-speech; nothing is downloaded)
  document.querySelectorAll("[data-listen]").forEach(function (b) {
    if (!("speechSynthesis" in window)) { b.hidden = true; return; }
    b.addEventListener("click", function () {
      if (speechSynthesis.speaking) { speechSynthesis.cancel(); b.setAttribute("aria-pressed", "false"); return; }
      var main = document.getElementById("main");
      var u = new SpeechSynthesisUtterance(main.innerText.replace(/\s+/g, " ").slice(0, 4000));
      u.lang = "en-US";
      u.onend = function () { b.setAttribute("aria-pressed", "false"); };
      b.setAttribute("aria-pressed", "true");
      speechSynthesis.speak(u);
    });
  });
  document.querySelectorAll("[data-print-page]").forEach(function (b) { b.addEventListener("click", function () { window.print(); }); });
  function speak(text) {
    if (!("speechSynthesis" in window)) { say("Your browser can’t read words out loud."); return; }
    speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(text); u.lang = "en-US"; u.rate = 0.85; speechSynthesis.speak(u);
  }

  // Prediabetes risk check
  var quiz = document.getElementById("quiz");
  if (quiz) {
    var qs6 = quiz.querySelectorAll(".qq");
    var bar = document.querySelector(".progress__bar span"), count = document.getElementById("answered");
    function upd() {
      var n = 0;
      qs6.forEach(function (q) { var done = !!q.querySelector("input:checked"); q.classList.toggle("is-done", done); if (done) n++; });
      count.textContent = n; bar.style.width = (n / qs6.length * 100) + "%";
      return n;
    }
    quiz.addEventListener("change", upd);
    quiz.addEventListener("reset", function () { setTimeout(upd, 0); document.getElementById("quiz-err").textContent = ""; });
    quiz.addEventListener("submit", function (e) {
      e.preventDefault();
      if (upd() < qs6.length) {
        document.getElementById("quiz-err").textContent = "Please answer all six questions.";
        var first = quiz.querySelector(".qq:not(.is-done) input"); if (first) first.focus();
        return;
      }
      var yes = quiz.querySelectorAll('input[value="yes"]:checked').length;
      location.href = "risk-result.html?yes=" + yes;
    });
    upd();
  }
  var result = document.getElementById("risk-result");
  if (result) {
    var yes = parseInt(qs("yes"), 10);
    if (isNaN(yes)) yes = 4;
    var level = yes >= 4 ? 2 : yes >= 2 ? 1 : 0;
    var heads = ["Your risk looks lower.", "You may have some risk.", "You may be at higher risk."];
    result.querySelector("[data-r-title]").textContent = heads[level];
    result.querySelector("[data-r-yes]").textContent = yes;
    result.querySelectorAll(".meter__labels span").forEach(function (s, i) { if (i === level) s.setAttribute("aria-current", "true"); });
  }

  // Checklists remember ticks on this device
  document.querySelectorAll("[data-checklist]").forEach(function (list) {
    var key = "endomd-" + list.getAttribute("data-checklist");
    var saved = (store(key) || "").split(",");
    list.querySelectorAll('input[type="checkbox"]').forEach(function (c, i) {
      if (saved.indexOf(String(i)) > -1) c.checked = true;
      c.addEventListener("change", function () {
        var on = []; list.querySelectorAll('input[type="checkbox"]').forEach(function (x, j) { if (x.checked) on.push(j); });
        store(key, on.join(","));
      });
    });
  });

  // Glossary
  var gl = document.getElementById("glossary");
  if (gl) {
    var entries = gl.querySelectorAll(".gentry"), gin = document.getElementById("gq"), az = document.querySelector(".az"), empty = document.getElementById("gempty"), letter = "";
    var have = {}; entries.forEach(function (e) { have[e.getAttribute("data-letter")] = 1; });
    az.innerHTML = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(function (L) {
      return '<button type="button" aria-pressed="false"' + (have[L] ? "" : " disabled") + ">" + L + "</button>";
    }).join("");
    function filt() {
      var q = gin.value.trim().toLowerCase(), n = 0;
      entries.forEach(function (e) {
        var ok = (!letter || e.getAttribute("data-letter") === letter) && (!q || e.textContent.toLowerCase().indexOf(q) > -1);
        e.hidden = !ok; if (ok) n++;
      });
      empty.hidden = n > 0;
    }
    gin.addEventListener("input", function () { letter = ""; az.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", "false"); }); filt(); });
    az.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b || b.disabled) return;
      var on = b.getAttribute("aria-pressed") !== "true";
      az.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
      b.setAttribute("aria-pressed", on ? "true" : "false"); letter = on ? b.textContent : ""; gin.value = ""; filt();
    });
    gl.addEventListener("click", function (e) { var b = e.target.closest(".speak"); if (b) speak(b.getAttribute("data-say")); });
    if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
    var q0 = qs("q"); if (q0) { gin.value = q0; filt(); }
  }

  // Find your community filters
  var locs = document.getElementById("locs");
  if (locs) {
    var fbar = document.querySelector(".filters"), cards = locs.querySelectorAll(".loc"), lcount = document.getElementById("loc-count");
    function lfilt() {
      var need = []; fbar.querySelectorAll('button[aria-pressed="true"]').forEach(function (b) { need.push(b.getAttribute("data-f")); });
      var n = 0;
      cards.forEach(function (c) {
        var tags = c.getAttribute("data-tags").split(" ");
        var any = need.filter(function (f) { return ["group", "clinic", "tele", "walk"].indexOf(f) > -1; });
        var all = need.filter(function (f) { return any.indexOf(f) < 0; });
        var ok = (!any.length || any.some(function (f) { return tags.indexOf(f) > -1; })) && all.every(function (f) { return tags.indexOf(f) > -1; });
        c.hidden = !ok; if (ok) n++;
      });
      lcount.textContent = n + (n === 1 ? " place" : " places");
    }
    fbar.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true"); lfilt();
    });
    lfilt();
  }

  // Forms in this preview don't send anything
  document.querySelectorAll("form[data-demo]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = f.querySelector(".form-ok");
      ok.hidden = false; ok.focus();
    });
  });

  // Audio sample on Resources
  var play = document.querySelector("[data-play]");
  if (play) play.addEventListener("click", function () {
    speak("Insulin resistance means your body makes insulin, but your cells don’t respond to it well. So sugar stays in your blood instead of going into your cells for energy.");
  });

  /* ---------- Site search (client-side, index built by scripts/build-search-index.py) ---------- */
  var indexWaiters = null;
  function withIndex(cb) {
    if (window.ENDOMD_SEARCH) return cb(window.ENDOMD_SEARCH);
    if (indexWaiters) { indexWaiters.push(cb); return; }
    indexWaiters = [cb];
    var sc = document.createElement("script");
    sc.src = root + "assets/js/search-index.js";
    sc.onload = function () { var w = indexWaiters; indexWaiters = null; w.forEach(function (f) { f(window.ENDOMD_SEARCH || []); }); };
    document.head.appendChild(sc);
  }
  var STOP = { the: 1, a: 1, an: 1, of: 1, to: 1, for: 1, and: 1, or: 1, is: 1, are: 1, i: 1, my: 1, me: 1, what: 1, how: 1, do: 1, does: 1, can: 1, in: 1, on: 1, with: 1, about: 1, it: 1, be: 1, if: 1, when: 1 };
  var SYN = {
    sugar: ["glucose"], glucose: ["sugar"], cost: ["pay", "price", "afford", "money", "medicaid", "medicare"], money: ["cost", "pay"], pay: ["cost"], cheap: ["cost", "pay"],
    shot: ["insulin", "inject"], injection: ["insulin", "inject"], feet: ["foot"], foot: ["feet"], eye: ["vision", "retinopathy"], vision: ["eye"],
    pregnant: ["pregnancy", "gestational"], pregnancy: ["pregnant", "gestational"], baby: ["pregnancy", "gestational"],
    medicine: ["medication", "drug", "pill"], medication: ["medicine"], pill: ["medication", "medicine"], drug: ["medication", "medicine"],
    low: ["hypoglycemia"], high: ["hyperglycemia"], diet: ["food", "eat", "meal"], food: ["diet", "eat", "meal"], eat: ["food", "diet", "meal"],
    exercise: ["active", "walk", "activity"], walk: ["exercise", "walking"], doctor: ["clinic", "provider"], clinic: ["doctor"],
    sick: ["illness", "flu"], kidney: ["kidneys", "nephropathy"], nerve: ["neuropathy"], heart: ["stroke", "cardio"], help: ["support"],
    caregiver: ["family", "loved"], family: ["caregiver", "loved"], test: ["check", "a1c"], check: ["test"], insurance: ["medicaid", "medicare", "chip"]
  };
  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’']/g, ""); }
  function stem(w) { return w.length > 4 ? w.replace(/(ies)$/, "y").replace(/(ing|es|s)$/, "") : w; }
  function parseQuery(q) {
    var words = norm(q).split(/[^a-z0-9]+/).filter(function (w) { return w && !STOP[w]; });
    return words.map(function (w) {
      var alts = [stem(w)];
      (SYN[w] || SYN[stem(w)] || []).forEach(function (x) { alts.push(stem(x)); });
      return alts;
    });
  }
  function hitsIn(text, alts) { for (var i = 0; i < alts.length; i++) if (text.indexOf(alts[i]) > -1) return alts[i] === alts[0] ? 2 : 1; return 0; }
  function countIn(text, alt) { var n = 0, i = 0; while ((i = text.indexOf(alt, i)) > -1 && n < 6) { n++; i += alt.length; } return n; }

  function searchIndex(idx, q, needAll) {
    var terms = parseQuery(q);
    if (!terms.length) return [];
    var nq = norm(q).trim();
    var out = [];
    idx.forEach(function (r) {
      if (!r._n) r._n = { t: norm(r.t), d: norm(r.d), s: r.s.map(function (s) { return { h: norm(s.h), x: norm(s.x) }; }) };
      var n = r._n, total = 0, matched = 0, secScores = n.s.map(function () { return 0; });
      terms.forEach(function (alts) {
        var got = 0, m;
        if ((m = hitsIn(n.t, alts))) got += 12 * m;
        if ((m = hitsIn(n.d, alts))) got += 4 * m;
        n.s.forEach(function (s, i) {
          var sc = 0;
          if ((m = hitsIn(s.h, alts))) sc += 6 * m;
          alts.forEach(function (a, j) { sc += countIn(s.x, a) * (j ? 0.5 : 1); });
          secScores[i] += sc; got += Math.min(sc, 10);
        });
        if (got) matched++;
        total += got;
      });
      if (!matched || (needAll && matched < terms.length)) return;
      if (r.k === "glossary" && n.t === nq) total += 60;
      if (n.t.indexOf(nq) > -1) total += 15;
      var best = 0; secScores.forEach(function (v, i) { if (v > secScores[best]) best = i; });
      out.push({ r: r, score: total * (matched / terms.length), sec: r.s[best], terms: terms });
    });
    out.sort(function (a, b) { return b.score - a.score; });
    return out;
  }
  function hrefFor(h) {
    var u = root + h.r.u;
    if (h.r.k !== "glossary" && h.sec && h.sec.a && h.sec !== h.r.s[0]) u += "#" + h.sec.a;
    return u;
  }
  function snippet(h) {
    var text = (h.sec && h.sec.x) || h.r.d || "";
    if (h.r.k === "glossary") text = h.r.d;
    var low = norm(text), at = -1;
    h.terms.some(function (alts) { return alts.some(function (a) { var i = low.indexOf(a); if (i > -1) { at = i; return true; } return false; }); });
    if (at < 0) return esc(h.r.d || text.slice(0, 200));
    var start = Math.max(0, text.lastIndexOf(" ", Math.max(0, at - 70)));
    var end = Math.min(text.length, at + 170);
    var cut = text.slice(start, end);
    var lowCut = norm(cut), marks = [];
    h.terms.forEach(function (alts) { alts.forEach(function (a) { var i = 0; while ((i = lowCut.indexOf(a, i)) > -1) { marks.push([i, i + a.length]); i += a.length; } }); });
    marks.sort(function (a, b) { return a[0] - b[0]; });
    var html = "", pos = 0;
    marks.forEach(function (m) { if (m[0] < pos) return; html += esc(cut.slice(pos, m[0])) + "<mark>" + esc(cut.slice(m[0], m[1])) + "</mark>"; pos = m[1]; });
    html += esc(cut.slice(pos));
    return (start > 0 ? "… " : "") + html + (end < text.length ? " …" : "");
  }
  function runSearch(idx, q) {
    var hits = searchIndex(idx, q, true), loose = false;
    if (!hits.length) { hits = searchIndex(idx, q, false); loose = hits.length > 0; }
    return { hits: hits, loose: loose };
  }

  // Suggestions under every search box (header, mobile menu, footer)
  document.querySelectorAll("form.search").forEach(function (form) {
    var input = form.querySelector("input"), list = form.querySelector(".suggest"), active = -1, items = [];
    if (!list) return;
    function close() { list.hidden = true; input.setAttribute("aria-expanded", "false"); input.removeAttribute("aria-activedescendant"); active = -1; }
    function paint() {
      list.querySelectorAll("li").forEach(function (li, i) { li.setAttribute("aria-selected", i === active ? "true" : "false"); });
      if (active > -1) input.setAttribute("aria-activedescendant", list.id + "-" + active); else input.removeAttribute("aria-activedescendant");
    }
    function update() {
      var q = input.value.trim();
      if (q.length < 2) { close(); return; }
      withIndex(function (idx) {
        if (input.value.trim() !== q) return;
        var res = runSearch(idx, q).hits.slice(0, 5);
        items = res.map(function (h) { return { href: hrefFor(h), html: '<span class="suggest__kind">' + esc(h.r.c || "") + "</span><span>" + esc(h.r.t) + "</span>" }; });
        items.push({ href: PAGES.search + "?q=" + encodeURIComponent(q), html: '<span class="suggest__all">' + (res.length ? "See all results for “" : "No quick matches. Search for “") + esc(q) + "”</span>" });
        list.innerHTML = items.map(function (it, i) { return '<li id="' + list.id + "-" + i + '" role="option" aria-selected="false"><a href="' + it.href + '" tabindex="-1">' + it.html + "</a></li>"; }).join("");
        active = -1; list.hidden = false; input.setAttribute("aria-expanded", "true");
      });
    }
    input.addEventListener("input", update);
    input.addEventListener("focus", function () { withIndex(function () {}); if (input.value.trim().length > 1) update(); });
    input.addEventListener("keydown", function (e) {
      if (list.hidden) return;
      if (e.key === "ArrowDown") { active = (active + 1) % items.length; paint(); e.preventDefault(); }
      else if (e.key === "ArrowUp") { active = (active - 1 + items.length) % items.length; paint(); e.preventDefault(); }
      else if (e.key === "Escape") { close(); e.stopPropagation(); }
      else if (e.key === "Enter" && active > -1) { e.preventDefault(); location.href = items[active].href; }
    });
    form.addEventListener("focusout", function () { setTimeout(function () { if (!form.contains(document.activeElement)) close(); }, 120); });
    form.addEventListener("submit", function (e) { if (!input.value.trim()) { e.preventDefault(); input.focus(); } });
  });

  // Search results page
  var sres = document.getElementById("sresults");
  if (sres) {
    var sin = document.getElementById("sq"), kind = "all";
    sin.value = qs("q");
    var LABEL = { article: "Article", guide: "Guide or page", glossary: "Glossary word" };
    function srun() {
      var q = sin.value.trim();
      withIndex(function (idx) {
        if (sin.value.trim() !== q) return;
        var res = q ? runSearch(idx, q) : { hits: [], loose: false }, hits = res.hits;
        var counts = { all: hits.length, article: 0, guide: 0, glossary: 0 };
        hits.forEach(function (h) { counts[h.r.k]++; });
        document.querySelectorAll(".sfilters button").forEach(function (b) {
          b.querySelector("span:last-child").textContent = counts[b.getAttribute("data-k")];
          b.setAttribute("aria-pressed", b.getAttribute("data-k") === kind ? "true" : "false");
        });
        document.getElementById("scount").textContent = q
          ? (res.loose ? "No page has every word. Showing " + counts.all + " that match some of them, for “" + q + "”." : counts.all + (counts.all === 1 ? " result" : " results") + " for “" + q + "”.")
          : "Type a word to search.";
        var html = "", top = hits[0];
        if (top && top.r.k === "glossary" && norm(top.r.t) === norm(q) && (kind === "all" || kind === "glossary")) {
          html += '<div class="qa"><span class="kicker">Quick answer · from the glossary</span><h2>' + esc(top.r.t) + '</h2><p class="psub">' + esc(top.r.d) + '</p><p style="margin-top:12px"><a class="tlink" href="' + hrefFor(top) + '">See it in the glossary</a></p></div>';
        }
        hits.filter(function (h) { return (kind === "all" || h.r.k === kind) && !(html && h === top); }).forEach(function (h) {
          var where = h.r.k !== "glossary" && h.sec && h.sec.h && h.sec !== h.r.s[0] ? " · " + esc(h.sec.h) : "";
          html += '<a class="result" href="' + hrefFor(h) + '"><span class="kicker">' + esc(h.r.c || LABEL[h.r.k]) + "</span><h2>" + esc(h.r.t) + "</h2><p>" + snippet(h) + "</p><small>" + LABEL[h.r.k] + where + "</small></a>";
        });
        if (q && !counts.all) html = '<p class="psub">No results for “' + esc(q) + '”. Try a simple word like “sugar”, “feet” or “cost”, or look in the <a class="tlink" href="' + PAGES.glossary + '">glossary</a>.</p>';
        sres.innerHTML = html;
      });
    }
    document.querySelector(".sfilters").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; kind = b.getAttribute("data-k"); srun(); });
    var st;
    sin.addEventListener("input", function () {
      clearTimeout(st);
      st = setTimeout(function () { if (history.replaceState) history.replaceState(null, "", "?q=" + encodeURIComponent(sin.value.trim())); srun(); }, 150);
    });
    sin.closest("form").addEventListener("submit", function (e) { e.preventDefault(); if (history.replaceState) history.replaceState(null, "", "?q=" + encodeURIComponent(sin.value.trim())); srun(); });
    srun();
  }
})();
