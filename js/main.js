(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const icons = {
    linkedin:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V23h-4V8.5zM8.5 8.5h3.8v2h.05c.53-1 1.84-2.05 3.79-2.05 4.05 0 4.8 2.67 4.8 6.14V23h-4v-6.6c0-1.57-.03-3.6-2.19-3.6-2.2 0-2.53 1.71-2.53 3.48V23h-4V8.5z"/></svg>',
    orcid:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zM7.37 4.38c.53 0 .95.43.95.95s-.42.95-.95.95-.95-.43-.95-.95.42-.95.95-.95zm-.72 3.04h1.44v10.15H6.65V7.42zm3.56 0h3.9c3.71 0 5.34 2.65 5.34 5.08 0 2.58-2.01 5.07-5.32 5.07h-3.92V7.42zm1.44 1.3v7.54h2.3c2.73 0 3.86-1.87 3.86-3.77 0-2.1-1.34-3.77-3.9-3.77h-2.26z"/></svg>',
    email:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5v-13zm2.2.5 7.8 5.7L19.8 6H4.2zM20 8.1l-7.4 5.4a1 1 0 0 1-1.2 0L4 8.1V18h16V8.1z"/></svg>',
  };

  function renderSocial() {
    const links = window.SOCIAL_LINKS || [];
    document.querySelectorAll("[data-social-bar]").forEach(function (bar) {
      bar.innerHTML = "";
      links.forEach(function (item) {
        const a = document.createElement("a");
        a.href = item.href;
        a.setAttribute("aria-label", item.label);
        a.title = item.label;
        if (item.href.indexOf("http") === 0) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        a.innerHTML = icons[item.id] || item.label;
        bar.appendChild(a);
      });
    });
  }

  function setupTheme() {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = stored || (prefersDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
    const btn = document.querySelector("[data-theme-toggle]");
    if (!btn) return;
    function sync() {
      const current = document.documentElement.getAttribute("data-theme");
      btn.setAttribute("aria-pressed", current === "dark" ? "true" : "false");
      btn.setAttribute("aria-label", current === "dark" ? "Switch to light theme" : "Switch to dark theme");
      btn.textContent = current === "dark" ? "Light" : "Dark";
    }
    sync();
    btn.addEventListener("click", function () {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
      sync();
    });
  }

  function setupMenu() {
    const btn = document.querySelector("[data-menu]");
    const nav = document.querySelector("#site-nav");
    if (!btn || !nav) return;
    btn.addEventListener("click", function () {
      const open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      });
    });
  }

  function setupTagline() {
    const el = document.querySelector("[data-tagline]");
    if (!el) return;
    const words = ["Design Thinking", "Robotics", "Makerspace", "IB MYP/DP"];
    if (reduceMotion) {
      el.innerHTML = "Design Thinking, Robotics, Makerspace, and IB MYP/DP.";
      return;
    }
    let word = 0;
    let char = 0;
    let deleting = false;
    function tick() {
      const current = words[word];
      char += deleting ? -1 : 1;
      el.innerHTML = 'Teaching with <strong>' + current.slice(0, char) + "</strong>";
      let delay = deleting ? 40 : 80;
      if (!deleting && char === current.length) {
        delay = 1400;
        deleting = true;
      } else if (deleting && char === 0) {
        deleting = false;
        word = (word + 1) % words.length;
        delay = 280;
      }
      window.setTimeout(tick, delay);
    }
    tick();
  }

  function setupReveal() {
    const items = document.querySelectorAll(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("in"); });
      document.querySelectorAll(".bars").forEach(function (el) { el.classList.add("in"); });
      return;
    }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16 });
    items.forEach(function (el) { io.observe(el); });
    document.querySelectorAll(".bars").forEach(function (el) { io.observe(el); });
  }

  function setupCounters() {
    const nodes = document.querySelectorAll("[data-count]");
    function run(el) {
      const target = Number(el.getAttribute("data-count"));
      const suffix = el.getAttribute("data-suffix") || "";
      if (reduceMotion) {
        el.textContent = target + suffix;
        return;
      }
      const start = performance.now();
      const duration = 1100;
      function frame(now) {
        const t = Math.min(1, (now - start) / duration);
        el.textContent = Math.round(target * t) + suffix;
        if (t < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }
    if (!("IntersectionObserver" in window)) {
      nodes.forEach(run);
      return;
    }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          run(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    nodes.forEach(function (el) { io.observe(el); });
  }

  function setupTimeline() {
    const buttons = document.querySelectorAll("[data-timeline] button");
    const panels = document.querySelectorAll("[data-panel]");
    if (!buttons.length) return;
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.getAttribute("aria-controls");
        buttons.forEach(function (b) { b.setAttribute("aria-selected", "false"); });
        panels.forEach(function (p) { p.hidden = p.id !== id; });
        btn.setAttribute("aria-selected", "true");
      });
    });
  }

  function setupFilters() {
    const buttons = document.querySelectorAll("[data-filter]");
    const cards = document.querySelectorAll("[data-tags]");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const filter = btn.getAttribute("data-filter");
        buttons.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
        cards.forEach(function (card) {
          const tags = card.getAttribute("data-tags").split(" ");
          card.hidden = !(filter === "all" || tags.indexOf(filter) !== -1);
        });
      });
    });
  }

  function setupParallax() {
    if (reduceMotion) return;
    const orbs = document.querySelectorAll("[data-parallax]");
    if (!orbs.length) return;
    window.addEventListener("scroll", function () {
      const y = window.scrollY;
      orbs.forEach(function (orb, i) {
        orb.style.transform = "translateY(" + y * (i === 0 ? 0.08 : -0.05) + "px)";
      });
    }, { passive: true });
  }

  function setupForm() {
    const form = document.querySelector("[data-contact-form]");
    if (!form) return;
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const message = String(data.get("message") || "").trim();
      const subject = encodeURIComponent("Portfolio enquiry from " + name);
      const body = encodeURIComponent(message + "\n\nFrom: " + name + " <" + email + ">");
      window.location.href = "mailto:gargisharma.aero@gmail.com?subject=" + subject + "&body=" + body;
    });
  }

  function setupStatSources() {
    const buttons = document.querySelectorAll(".stat-info");
    function closeAll(except) {
      buttons.forEach(function (btn) {
        if (btn === except) return;
        btn.setAttribute("aria-expanded", "false");
        const panel = document.getElementById(btn.getAttribute("aria-controls"));
        if (panel) panel.hidden = true;
      });
    }
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const open = btn.getAttribute("aria-expanded") === "true";
        closeAll(btn);
        btn.setAttribute("aria-expanded", String(!open));
        const panel = document.getElementById(btn.getAttribute("aria-controls"));
        if (panel) panel.hidden = open;
      });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeAll();
    });
  }

  renderSocial();
  setupTheme();
  setupMenu();
  setupTagline();
  setupReveal();
  setupCounters();
  setupStatSources();
  setupTimeline();
  setupFilters();
  setupParallax();
  setupForm();
})();
