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

  /* ---------- Header / footer ---------- */
  function navLink(label, href, key) {
    var cur = key && key === page ? ' aria-current="page"' : "";
    return '<li><a href="' + href + '"' + cur + (href === "#" ? " data-soon" : "") + ">" + label + "</a></li>";
  }

  var header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML =
      '<div class="site-header__inner">' +
      '<div class="site-header__top">' +
      '<a class="site-header__logo" href="' + PAGES.home + '"><img src="' + I + 'logo.png" width="226" height="62" alt="EndoMD Texas home"></a>' +
      '<form class="search" role="search" action="' + PAGES.search + '" method="get"><img src="' + I + 'search.png" alt=""><label class="sr-only" for="q">Search</label><input id="q" name="q" type="search" placeholder="Search"></form>' +
      "</div>" +
      '<nav class="site-nav" aria-label="Main"><ul>' +
      navLink("Beginner’s Guide", PAGES.guide, "guide") +
      navLink("Advanced Guide", "#") +
      navLink("Managing the Costs", PAGES.costs, "costs") +
      navLink("For Health Professionals", "#") +
      navLink("Resources", PAGES.resources, "resources") +
      "</ul></nav></div>";
  }

  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML =
      '<div class="site-footer__inner">' +
      '<div class="site-footer__nav">' +
      '<form class="search" role="search" action="' + PAGES.search + '" method="get"><img src="' + I + 'search.png" alt=""><label class="sr-only" for="fq">Search</label><input id="fq" name="q" type="search" placeholder="Search"></form>' +
      "<div><h2>Quick Links</h2>" +
      '<div class="footer-links">' +
      '<ul><li><a href="' + PAGES.home + '">Home</a></li><li><a href="' + PAGES.guide + '">Beginner’s Guide</a></li><li><a href="' + PAGES.costs + '">Managing the Costs</a></li><li><a href="' + PAGES.resources + '">Diabetes Resources</a></li></ul>' +
      '<ul><li><a href="' + PAGES.glossary + '">Glossary</a></li><li><a href="' + PAGES.about + '">About Us</a></li><li><a href="' + PAGES.contact + '">Contact</a></li></ul>' +
      '<ul><li><a href="' + PAGES.community + '">Find Your Community</a></li><li><a href="#" data-soon>Terms of Use</a></li><li><a href="#" data-soon>Privacy Policy</a></li></ul>' +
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
      }, { rootMargin: "-200px 0px -60% 0px" });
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

  // Site search
  var SEARCH = [
    ["ARTICLE · TYPE 2 DIABETES", "What Is Type 2 Diabetes?", "How blood sugar works, why type 2 happens, who is at risk, and how it is managed.", "4 min read", PAGES.whatIs, "article", "type 2 diabetes insulin sugar glucose a1c blood pancreas risk"],
    ["ARTICLE · TYPE 2 DIABETES", "Complications of Type 2 Diabetes", "How high blood sugar affects your eyes, heart, kidneys, nerves and feet.", "6 min read", PAGES.complications, "article", "complications eyes heart kidney feet nerves neuropathy stroke"],
    ["ARTICLE · TYPE 2 DIABETES", "Sick Day Rules for Type 2", "Keep taking your insulin when you’re sick — and when to call the doctor.", "6 min read · Printable", PAGES.sickDay, "article", "sick day illness insulin fluids ketones flu"],
    ["ARTICLE · TYPE 2 DIABETES", "Reviewing Medications for Type 2 Diabetes", "How insulin and other diabetes medicines work, from metformin to GLP-1s.", "3 min read · Listen available", PAGES.meds, "article", "medications medicine insulin metformin ozempic glp-1 sglt-2 pills"],
    ["ARTICLE · CAREGIVERS", "When Someone You Love Has Type 2 Diabetes", "How to support a loved one without taking over.", "6 min read", PAGES.loved, "article", "caregiver family support loved one insulin meals"],
    ["ARTICLE · TYPE 1 DIABETES", "Diet and Exercise for People with Type 1 Diabetes", "Carbs, fiber, protein, fats, food labels and staying active with insulin.", "10 min read", PAGES.diet1, "article", "diet food exercise carbs insulin type 1 labels"],
    ["ARTICLE · GESTATIONAL DIABETES", "What Is Gestational Diabetes?", "Some women need insulin during pregnancy. Here’s what to expect.", "4 min read", PAGES.gdm, "article", "gestational pregnancy baby insulin glucose test"],
    ["ARTICLE · MANAGING THE COSTS", "Medicaid in Texas", "Who qualifies for Texas Medicaid and CHIP, and how to apply.", "6 min read", PAGES.medicaid, "article", "medicaid chip cost insurance texas income"],
    ["MANAGING THE COSTS", "Help Paying for Diabetes Care", "If you have Medicare, covered insulin costs no more than $35 a month.", "Guide", PAGES.costs, "guide", "cost pay money insulin medicare medicaid insurance cheap"],
    ["PREDIABETES", "Are You at Risk for Type 2 Diabetes?", "Answer six yes-or-no questions. Nothing is saved or shared.", "1-minute check", PAGES.risk, "guide", "risk prediabetes test quiz check"],
    ["NEWLY DIAGNOSED", "Your First 30 Days with Diabetes", "One small focus each week, with a printable checklist.", "Guide · Printable", PAGES.first30, "guide", "new diagnosed start checklist a1c questions doctor"],
    ["FIND YOUR COMMUNITY", "Find Diabetes Support Near You", "Support groups, clinics, classes and walking clubs across rural Texas.", "Directory", PAGES.community, "guide", "support group clinic community telehealth walking"],
    ["RESOURCES", "Helpful Resources", "Guides, printables, read-aloud articles and trusted links.", "Guide · Printable", PAGES.resources, "guide", "resources printables devices insulin pen recipes links"]
  ];
  var sres = document.getElementById("sresults");
  if (sres) {
    var sq = qs("q"), sin = document.getElementById("sq"), kind = "all";
    sin.value = sq;
    var GL = { insulin: "A hormone that moves sugar from your blood into your cells. Some people take it as a shot, pen or pump.", a1c: "A blood test that shows your average blood sugar over the past 2–3 months.", cgm: "Continuous glucose monitor — a small sensor worn on the skin that checks your sugar day and night.", hypoglycemia: "Low blood sugar, usually under 70.", carbohydrate: "Foods like bread, rice, tortillas, fruit and sweets that turn into sugar in your body." };
    function srun() {
      var q = sq.trim().toLowerCase();
      var words = q.split(/\s+/).filter(Boolean);
      var hits = !words.length ? [] : SEARCH.filter(function (r) {
        var hay = (r[1] + " " + r[2] + " " + r[6]).toLowerCase();
        return words.every(function (w) { return hay.indexOf(w) > -1; });
      });
      var gk = GL[q] ? q : null;
      var counts = { all: hits.length + (gk ? 1 : 0), article: 0, guide: 0, glossary: gk ? 1 : 0 };
      hits.forEach(function (h) { counts[h[5]]++; });
      document.querySelectorAll(".sfilters button").forEach(function (b) { b.querySelector("span:last-child").textContent = counts[b.getAttribute("data-k")]; b.setAttribute("aria-pressed", b.getAttribute("data-k") === kind ? "true" : "false"); });
      document.getElementById("scount").textContent = q ? counts.all + (counts.all === 1 ? " result" : " results") + " for “" + sq + "”." : "Type a word to search.";
      var html = "";
      if (gk && (kind === "all" || kind === "glossary")) html += '<div class="qa"><span class="kicker">Quick answer · from the glossary</span><h2>' + esc(gk.charAt(0).toUpperCase() + gk.slice(1)) + '</h2><p class="psub">' + esc(GL[gk]) + '</p><p style="margin-top:12px"><a class="tlink" href="' + PAGES.glossary + '">See all words in the glossary</a></p></div>';
      hits.filter(function (h) { return kind === "all" || h[5] === kind; }).forEach(function (h) {
        html += '<a class="result" href="' + h[4] + '"><span class="kicker">' + esc(h[0]) + "</span><h2>" + esc(h[1]) + "</h2><p>" + esc(h[2]) + "</p><small>" + esc(h[3]) + "</small></a>";
      });
      if (q && !counts.all) html = '<p class="psub">No results. Try a simple word like “sugar”, “feet” or “cost”.</p>';
      sres.innerHTML = html;
    }
    document.querySelector(".sfilters").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; kind = b.getAttribute("data-k"); srun(); });
    srun();
  }
})();
