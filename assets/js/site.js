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
    sickDay: A + "sick-day-rules-type-2.html"
  };

  /* ---------- Header / footer / TED ---------- */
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
      '<form class="search" role="search" data-soon-form><img src="' + I + 'search.png" alt=""><label class="sr-only" for="q">Search</label><input id="q" type="search" placeholder="Search"></form>' +
      "</div>" +
      '<nav class="site-nav" aria-label="Main"><ul>' +
      navLink("Beginner’s Guide", PAGES.guide, "guide") +
      navLink("Advanced Guide", "#") +
      navLink("Managing the Costs", "#") +
      navLink("For Health Professionals", "#") +
      navLink("Resources", "#") +
      "</ul></nav></div>";
  }

  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML =
      '<div class="site-footer__inner">' +
      '<div class="site-footer__nav">' +
      '<form class="search" role="search" data-soon-form><img src="' + I + 'search.png" alt=""><label class="sr-only" for="fq">Search</label><input id="fq" type="search" placeholder="Search"></form>' +
      "<div><h2>Quick Links</h2>" +
      '<div class="footer-links">' +
      '<ul><li><a href="' + PAGES.home + '">Home</a></li><li><a href="' + PAGES.guide + '">Beginner’s Guide</a></li><li><a href="#" data-soon>Managing Diabetes</a></li><li><a href="#" data-soon>Diabetes Resources</a></li></ul>' +
      '<ul><li><a href="#" data-soon>Glossary</a></li><li><a href="#" data-soon>About Us</a></li><li><a href="#" data-soon>Contact</a></li></ul>' +
      '<ul><li><a href="#" data-soon>Sitemap</a></li><li><a href="#" data-soon>Terms of Use</a></li><li><a href="#" data-soon>Privacy Policy</a></li></ul>' +
      "</div></div></div>" +
      '<div class="site-footer__brand">' +
      '<img class="logo" src="' + I + 'logo.png" width="290" height="80" alt="EndoMD Texas">' +
      '<div>Designed and Developed by the<img class="unt" src="' + I + 'unt.png" width="259" height="65" alt="UNT College of Visual Arts and Design"></div>' +
      '<div>Follow EndoMD on Social Media<img class="social" src="' + I + 'social.png" width="132" height="34" alt="Facebook and YouTube"></div>' +
      '<div class="site-footer__legal"><a href="#" data-soon>Terms of Use</a><a href="#" data-soon>Privacy Policy</a></div>' +
      "</div></div>";
  }

  var ted = document.createElement("button");
  ted.className = "ted";
  ted.type = "button";
  ted.setAttribute("data-soon", "TED, the diabetes guide, isn’t part of this preview yet.");
  ted.innerHTML = '<span class="ted__avatar" aria-hidden="true">T</span><span class="ted__label"><b>Ask TED</b><span>Your diabetes guide</span></span>';
  document.body.appendChild(ted);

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
      cta: "Take the 1-minute risk check",
      articles: [
        ["fa-pre-1", "Am I at Risk?", "Answer six yes-or-no questions to see if you should get your blood sugar checked.", "Start"],
        ["fa-pre-2", "Small Steps That Work", "Walking, water and smaller plates — changes that fit ranch and farm life.", "Read More"],
        ["fa-pre-3", "Eating Well on a Budget", "Healthy meals from the grocery store you already shop at.", "Read More"]
      ],
      links: ["Risk Check", "Getting Tested", "Walking Plan", "Healthy Eating", "Diet and Exercise", "Community Resources"]
    },
    type1: {
      card: "I have Type 1 Diabetes", title: "Type 1 Diabetes", short: "Type 1 Diabetes",
      desc: "If you have type 1 diabetes, your pancreas does not make insulin or makes very little insulin. Type 1 diabetes can affect people at any age, but commonly develops in children and young adults. People living with type 1 diabetes need daily insulin injections to control their blood glucose levels. Maintaining access to insulin is essential to life with Type 1 Diabetes.",
      cta: "Read the full article",
      articles: [
        ["fa-t1-1", "Symptoms of Type 1 Diabetes", "It’s important to understand how you feel, and what to do when you aren’t well.", "Read More"],
        ["fa-t1-2", "Managing Type 1 Diabetes", "We’ll help you understand the parts of Medicare, what they cover, and what they cost.", "Read More"],
        ["fa-t1-3", "Diet and Exercise In Type 1 Diabetes", "Plan meals, find ways to stay active, and maintain healthy blood sugar levels.", "Read More"]
      ],
      links: ["Type 1 Symptoms", "Managing Type 1", "Children and Parents", "Insulin Usage", "Diet and Exercise", "Community Resources"]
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
      links: [["What Is Type 2?", PAGES.whatIs], ["Complications", PAGES.complications], ["Sick Day Rules", PAGES.sickDay], "Insulin Usage", "Diet and Exercise", "Community Resources"]
    },
    gestational: {
      card: "I have Gestational Diabetes", title: "Gestational Diabetes", short: "Gestational Diabetes",
      desc: "Gestational diabetes is diabetes that starts during pregnancy. It usually goes away after your baby is born, but it needs care now to keep you and your baby healthy. Most women manage it with healthy meals, staying active and checking blood sugar — some also need insulin.",
      cta: "Read the full article",
      articles: [
        ["fa-ges-1", "What Is Gestational Diabetes?", "What it is, why it happens, and how it affects you and your baby.", "Read More"],
        ["fa-ges-2", "Checking Your Blood Sugar", "When and how to check — and what your numbers mean.", "Read More"],
        ["fa-ges-3", "After Your Baby Is Born", "Why a follow-up test 4–12 weeks after delivery matters.", "Read More"]
      ],
      links: ["Pregnancy Meal Plan", "Blood Sugar Checks", "Insulin in Pregnancy", "After Delivery", "Diet and Exercise", "Community Resources"]
    },
    caregiver: {
      card: "I am a Caregiver for someone with Diabetes", title: "Caring for Someone with Diabetes", short: "Caregivers",
      desc: "You don’t need medical training to make a big difference. Learn the warning signs of high and low blood sugar, how to help with medicines and meals, and how to look after yourself too. Many caregivers in rural Texas drive long distances to appointments — we’ll help you plan ahead.",
      cta: "Read: When Someone You Love Has Diabetes",
      articles: [
        ["fa-care-1", "When Someone You Love Has Diabetes", "How to support without taking over — and how to talk about it.", "Read More"],
        ["fa-care-2", "Spotting Low Blood Sugar", "Shaky, sweaty or confused? Know the signs and the 15-15 rule.", "Read More"],
        ["fa-care-3", "Find Support Near You", "Caregiver groups and respite help across rural Texas.", "Find Support"]
      ],
      links: ["Warning Signs", "Medicines", "Meals", "Doctor Visits", "Caregiver Support", "Community Resources"]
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
      return '<li><a href="#' + s.id + '">' + esc(h.getAttribute("data-toc") || h.textContent) + "</a></li>";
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
})();
