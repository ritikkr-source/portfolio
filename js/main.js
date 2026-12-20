/* Edit these once; every link on the page follows. An empty value shows "Link coming soon". */
var PROFILE = {
  email: "ritikk.ug25.cs@nitp.ac.in",
  linkedin: "https://www.linkedin.com/in/ritik-kumar-97661b380",
  github: "https://github.com/ritikkr-source",
  leetcode: "https://leetcode.com/u/QKWLvCx8dO/",
  codeforces: "https://codeforces.com/profile/ritik_1601"
};

(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* Links */
  function shortUrl(u) { return u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""); }
  $$("[data-link]").forEach(function (el) {
    var url = PROFILE[el.getAttribute("data-link")];
    var slot = $(".where", el) || $(".val", el);
    if (url) {
      el.href = url; el.target = "_blank"; el.rel = "noopener";
      if (slot) slot.textContent = shortUrl(url);
    } else {
      el.removeAttribute("href"); el.setAttribute("aria-disabled", "true"); el.classList.add("pending", "off");
      if (slot) slot.textContent = "Link coming soon";
    }
  });
  var emailRow = $("[data-email]");
  if (PROFILE.email) { $(".val", emailRow).textContent = PROFILE.email; }
  else { emailRow.classList.add("off"); $(".val", emailRow).textContent = "Address coming soon"; }

  /* Skills index */
  var CATS = [
    { id: "lang", name: "Programming languages", items: ["C", "C++", "Python"] },
    { id: "ai", name: "AI and machine learning", items: ["Machine Learning Fundamentals", "Deep Learning", "Convolutional Neural Networks (CNN)", "Natural Language Processing Fundamentals", "Large Language Models (LLMs)", "Generative AI", "Retrieval-Augmented Generation (RAG)", "Prompt Engineering"] },
    { id: "fw", name: "AI frameworks and technologies", items: ["Hugging Face Transformers", "LangChain", ["LangGraph", "learning"], "Google Gemini API", "ChromaDB", "Vector Embeddings"] },
    { id: "api", name: "Backend development", items: ["Python", "FastAPI", "REST API Development", "API Integration"] },
    { id: "db", name: "Databases", items: ["MySQL", "PostgreSQL", "ChromaDB"] },
    { id: "cs", name: "Computer science fundamentals", items: ["Data Structures and Algorithms", "Object-Oriented Programming", "Database Management Systems", "Operating Systems", ["Computer Networks", "learning"]] },
    { id: "tools", name: "Development tools", items: ["Git", "GitHub", "Jupyter Notebook", "Google Colab", "VS Code"] }
  ];
  var BY = {};
  var catsEl = $("#cats");
  CATS.forEach(function (c) {
    BY[c.id] = c;
    var b = document.createElement("button");
    b.type = "button"; b.className = "cat"; b.dataset.cat = c.id; b.setAttribute("aria-pressed", "false");
    b.innerHTML = '<span class="t">' + c.name + '</span><span class="c">' + (c.items.length < 10 ? "0" : "") + c.items.length + "</span>";
    catsEl.appendChild(b);
  });
  function select(id) {
    var c = BY[id];
    $$(".cat").forEach(function (el) { el.setAttribute("aria-pressed", el.dataset.cat === id ? "true" : "false"); });
    $("#catCount").textContent = c.items.length + (c.items.length === 1 ? " item" : " items");
    $("#catName").textContent = c.name;
    $("#catItems").innerHTML = c.items.map(function (it) {
      return Array.isArray(it) ? "<li><span>" + it[0] + "</span><em>" + it[1] + "</em></li>" : "<li><span>" + it + "</span></li>";
    }).join("");
  }
  catsEl.addEventListener("click", function (e) { var t = e.target.closest(".cat"); if (t) select(t.dataset.cat); });
  select("ai");

  /* Hero type slides apart on scroll */
  var hero = $("#top"), name = $("#name"), ticking = false;
  function onScroll() {
    ticking = false;
    var p = Math.max(0, Math.min(1, window.scrollY / (hero.offsetHeight * 0.9)));
    name.style.setProperty("--p", p.toFixed(3));
  }
  if (!reduce) {
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  }

  /* Active sheet */
  var links = $$(".hud nav a"), sheet = $("#sheet");
  if (window.IntersectionObserver) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        sheet.textContent = e.target.dataset.sheet;
        links.forEach(function (a) { a.setAttribute("aria-current", a.dataset.sec === e.target.id ? "true" : "false"); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section").forEach(function (s) { io.observe(s); });
  }

  /* Contact form */
  var form = $("#form"), status = $("#status");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var nm = $("#f-name").value.trim(), mail = $("#f-email").value.trim(), msg = $("#f-msg").value.trim();
    if (!nm || !msg || !/^\S+@\S+\.\S+$/.test(mail)) {
      status.className = "status err";
      status.textContent = "Add your name, a valid email address and a message, then send again.";
      return;
    }
    var text = "From: " + nm + " <" + mail + ">\n\n" + msg;
    var where = PROFILE.email ? "Paste it into an email to " + PROFILE.email + "." : "Ritik's email address isn't listed yet, so use one of the channels on the left.";
    status.className = "status";
    function done(copied) {
      if (copied) {
        status.textContent = "Message ready and copied to your clipboard. This page can't send mail on its own. " + where;
      } else {
        status.innerHTML = "Message ready. This page can't send mail on its own, so copy it from the box below. " + where + '<textarea id="out" readonly></textarea>';
        var o = $("#out"); o.value = text; o.focus(); o.select();
      }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
    } else { done(false); }
  });
})();
