(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobileQuery = window.matchMedia("(max-width: 800px)");

  const stages = [
    {
      id: "school",
      short: "School",
      years: "1998–2009",
      title: "Lady Irwin Senior Secondary School",
      summary: "Gargi completed Class I to XII at Lady Irwin Senior Secondary School in New Delhi, in the CBSE science stream.",
      details: [
        "Science, non-medical: Physics, Chemistry, and Maths.",
        "School activities included a singing group, march past, drama, and racing.",
      ],
      marks: "Class 10: 70.2%. Class 12: 72%.",
      art: "crest",
      places: ["Lady Irwin Senior Secondary School"],
      yearsSince: 0,
      summer: 0,
      staff: 0,
    },
    {
      id: "college",
      short: "B.Tech",
      years: "2009–2013",
      title: "B.Tech in Aerospace Engineering",
      summary: "She earned a B.Tech in Aerospace Engineering from IGNOU, graduating First Class with Honours.",
      details: [
        "Indira Gandhi National Open University, 2009–2013.",
        "Aerospace, aeronautical, and astronautical engineering.",
      ],
      art: "degree",
      places: ["IGNOU"],
      yearsSince: 0,
      summer: 0,
      staff: 0,
    },
    {
      id: "mtech",
      short: "M.Tech",
      years: "2013–2015",
      title: "M.Tech and DRDO trainee",
      summary: "At Sharda University she completed an M.Tech in Machine Design and received a Certificate of Merit for 1st position.",
      details: [
        "M.Tech, Mechanical Engineering (Machine Design), Sharda University, 2013–2015.",
        "Certificate of Merit, August 2015, for 1st position in M.Tech (Machine Design).",
        "Project trainee at INMAS DRDO, Escorts, and SSPL DRDO, June 2014 – June 2015.",
      ],
      art: "medal",
      places: ["Sharda University", "INMAS DRDO", "Escorts", "SSPL DRDO"],
      yearsSince: 0,
      summer: 0,
      staff: 0,
    },
    {
      id: "faculty",
      short: "Faculty",
      years: "2015–2018",
      title: "Assistant Professor years",
      summary: "From 2015 she taught mechanical engineering, CAD, 3D printing, and engineering design in university classrooms.",
      details: [
        "Assistant Professor, Axis Institute of Technology and Management, Kanpur, August 2015 – January 2017.",
        "Professor of Mechanical Engineering, Pratap University, Jaipur, January – June 2017.",
        "Assistant Professor, CMR University, Bengaluru, 2017–2018. She built the university’s first project-based CAED course in 3D printing, laser cutting, AutoCAD, and Inventor, and organised a CAED exhibition.",
        "Guest faculty for AutoCAD and 3D printing at MSME-TC, New Delhi, June – July 2018.",
      ],
      art: "faculty",
      places: ["Axis Institute of Technology and Management", "Pratap University", "CMR University", "MSME-TC"],
      yearsSince: 3,
      summer: 0,
      staff: 0,
    },
    {
      id: "makerspace",
      short: "Makerspace",
      years: "2018–2019",
      title: "Makerspace, Cisco, and DEFY",
      summary: "She managed and consulted on makerspace work with Cisco thingQbator and Project DEFY in New Delhi.",
      details: [
        "Makerspace Manager and Consultant, Cisco thingQbator and Project DEFY, New Delhi, 2018–2019.",
      ],
      art: "maker",
      places: ["Cisco thingQbator", "Project DEFY"],
      yearsSince: 4,
      summer: 0,
      staff: 0,
    },
    {
      id: "aes",
      short: "AES",
      years: "2019–2023",
      title: "American Embassy School",
      summary: "As makerspace educator she taught CAD, rapid prototyping, carpentry, electronics, coding, and STEM to elementary and high school students.",
      details: [
        "Makerspace Educator, American Embassy School, New Delhi, 2019–2023.",
        "IPOP instructor, 2020–2023: jewellery making, game design, design thinking, laser cutting, 3D printing, and aeromodelling.",
        "Associate Coordinator, Extension Program, 2022–23.",
        "Managed the Turning Point Summer Camp, March – May 2023, for 100+ staff and 800+ student registrations, ages 3–18. The role covered HR, budget, procurement, and parent communication.",
        "Mentor of Change, Atal Tinkering Labs, NITI Aayog, 2019–2025. ATL Tinkerpreneur mentor in 2021.",
        "Online coding instructor, WhiteHat Jr, 2020–2022: JavaScript, HTML, CSS, and app and game building.",
        "Harvard Graduate School of Education: Thinking and Learning in the Maker-Centered Classroom, May 2020.",
      ],
      art: "aes",
      places: ["American Embassy School", "Atal Tinkering Labs", "WhiteHat Jr", "Harvard Graduate School of Education"],
      yearsSince: 8,
      summer: 800,
      staff: 100,
    },
    {
      id: "inventure",
      short: "Inventure",
      years: "2023–2026",
      title: "Inventure Academy and IIT Gandhinagar",
      summary: "She was the sole Design and Technology lead at Inventure Academy and built the Cambridge AS Level curriculum from the ground up.",
      details: [
        "Design and Technology Educator and Curriculum Architect, Inventure Academy, Bengaluru, 2023–2026.",
        "The curriculum covered woodwork, CAD, plastics, 3D printing, and metalwork, alongside the Grade 5–12 makerspace.",
        "From November 2024, Experiential Learning and Industry Collaboration Lead.",
        "Led and co-curated a hybrid Design and Technology internship with IIT Gandhinagar Maker Bhavan for Grade 11–12 Inventure students, November 2024 – August 2025.",
        "Maker Mentor, Maker’s Asylum, 2022–2026: drone and AR/VR curriculum for Grades 6–12.",
        "Content Creator, XSEED Education, 2024–2025.",
        "IB DP intern at EISB, observing Physics and Computer Science and joining CAS, TOK, and EE.",
        "Harvard Graduate School of Education: Teachers Mentoring Teachers, May 2023.",
      ],
      art: "inventure",
      places: ["Inventure Academy", "IIT Gandhinagar", "Maker’s Asylum", "XSEED Education", "EISB"],
      yearsSince: 11,
      summer: 800,
      staff: 100,
    },
    {
      id: "pgdie",
      short: "PGDIE",
      years: "2024–2025",
      title: "PGDIE in IB education",
      summary: "At Christ University she completed the Post Graduate Diploma in International Education, with distinction.",
      details: [
        "Christ University, Bangalore, July 2024 – June 2025.",
        "Post Graduate Diploma in International Education (IB), with distinction.",
      ],
      art: "diploma",
      places: ["Christ University"],
      yearsSince: 11,
      summer: 800,
      staff: 100,
    },
    {
      id: "author",
      short: "Author",
      years: "2025–2026",
      title: "Author and national mentor",
      summary: "She co-authored a Routledge chapter and became a Teacher Mentor with the National Council for Teacher Education.",
      details: [
        "Book chapter co-author, Routledge, Learning to Teach Design and Technology in the Secondary School, edited by Alison Hardy and Sarah Davies.",
        "Teacher Mentor, National Council for Teacher Education, February 2026 – present.",
        "Curriculum Head, Makerspace Masters Connect, April – June 2026.",
        "Product Design and Innovation foundation workshop, IISc, September 2025.",
        "A Level Design and Technology assessment grids, Pearson PD Academy, December 2025.",
      ],
      art: "book",
      places: ["Routledge", "National Council for Teacher Education", "Makerspace Masters Connect", "IISc", "Pearson PD Academy"],
      yearsSince: 11,
      summer: 800,
      staff: 100,
    },
    {
      id: "genesis",
      short: "Genesis",
      years: "2026–present",
      title: "Genesis Global School",
      summary: "She now teaches as an IB DP and MYP Educator at Genesis Global School in Noida.",
      details: [
        "IB DP and MYP Educator, Genesis Global School, Noida, July 2026 – present.",
      ],
      art: "genesis",
      places: ["Genesis Global School"],
      yearsSince: 11,
      summer: 800,
      staff: 100,
    },
  ];

  const points = stages.map(function (_, i) {
    const x = 120 + i * 210;
    const y = i % 2 === 0 ? 58 : 112;
    return { x: x, y: y };
  });

  const roadPath = points.map(function (p, i) {
    if (i === 0) return "M " + p.x + " " + p.y;
    const prev = points[i - 1];
    const cx = (prev.x + p.x) / 2;
    return "C " + cx + " " + prev.y + ", " + cx + " " + p.y + ", " + p.x + " " + p.y;
  }).join(" ");

  const els = {
    play: document.getElementById("journey-play"),
    replay: document.getElementById("journey-replay"),
    skip: document.getElementById("journey-skip"),
    viewport: document.getElementById("road-viewport"),
    track: document.getElementById("road-track"),
    layer: document.getElementById("milestone-layer"),
    base: document.getElementById("road-base"),
    draw: document.getElementById("road-draw"),
    identity: document.getElementById("identity-stage"),
    years: document.getElementById("panel-years"),
    title: document.getElementById("panel-title"),
    summary: document.getElementById("panel-summary"),
    details: document.getElementById("panel-details"),
    marks: document.getElementById("panel-marks"),
    statYears: document.getElementById("stat-years"),
    statStaff: document.getElementById("stat-staff"),
    statSummer: document.getElementById("stat-summer"),
    statStep: document.getElementById("stat-step"),
    staticWrap: document.getElementById("journey-static"),
    staticList: document.getElementById("static-list"),
  };

  let index = 0;
  let playing = !reduceMotion;
  let timer = 0;
  let drag = null;
  let cameraX = 0;

  function setStats(i) {
    const stage = stages[i];
    els.statYears.textContent = String(stage.yearsSince);
    els.statStaff.textContent = stage.staff ? stage.staff + "+" : "0";
    els.statSummer.textContent = stage.summer ? stage.summer + "+" : "0";
    els.statStep.textContent = String(i + 1).padStart(2, "0") + " / " + String(stages.length).padStart(2, "0");
  }

  function fillPanel(i) {
    const stage = stages[i];
    els.years.textContent = stage.years + " · " + stage.short;
    els.title.textContent = stage.title;
    els.summary.textContent = stage.summary;
    els.details.innerHTML = stage.details.map(function (item) { return "<li>" + item + "</li>"; }).join("");
    if (stage.marks) {
      els.marks.hidden = false;
      els.marks.textContent = stage.marks;
    } else {
      els.marks.hidden = true;
      els.marks.textContent = "";
    }
    setStats(i);
    els.skip.value = String(i);
    document.querySelectorAll(".milestone").forEach(function (btn, n) {
      btn.setAttribute("aria-current", n === i ? "true" : "false");
    });
  }

  function svgWrap(inner) {
    return '<svg viewBox="0 0 320 280" role="img">' + inner + "</svg>";
  }

  function artMarkup(kind) {
    if (kind === "crest") {
      return svgWrap(
        '<path class="draw crest-shield" d="M160 28 L246 62 V132 C246 188 206 228 160 248 C114 228 74 188 74 132 V62 Z"/>' +
        '<path class="draw draw-teal crest-inner" d="M160 58 L214 80 V128 C214 166 190 194 160 210 C130 194 106 166 106 128 V80 Z"/>' +
        '<path class="draw crest-book" d="M124 118 H196 M160 118 V168 M124 118 C136 108 148 108 160 118 C172 108 184 108 196 118 V168 C184 158 172 158 160 168 C148 158 136 158 124 168 Z"/>' +
        '<text class="crest-label" x="160" y="268" text-anchor="middle" fill="currentColor" font-size="16" font-family="Fraunces, Georgia, serif">Lady Irwin</text>'
      );
    }
    if (kind === "degree" || kind === "diploma") {
      const label = kind === "diploma" ? "PGDIE" : "B.Tech";
      return svgWrap(
        '<g class="cap">' +
          '<polygon class="paper-fill" points="160,36 262,78 160,120 58,78"/>' +
          '<path class="paper-fill" d="M112 86 C112 118 208 118 208 86 L208 104 C208 138 112 138 112 104 Z"/>' +
          '<circle cx="160" cy="78" r="5" fill="#c4783a"/>' +
          '<path class="draw tassel" d="M160 78 C214 86 228 118 214 156"/>' +
          '<path d="M206 156 h16 v22 h-16 z" fill="#c4783a"/>' +
        "</g>" +
        '<g class="scroll" opacity="0">' +
          '<rect class="paper-fill" x="78" y="78" width="164" height="108" rx="8"/>' +
          '<path class="draw" d="M102 112 H218 M102 136 H198 M102 160 H176"/>' +
          '<path d="M214 168 C236 168 246 188 228 204 C214 190 206 186 196 186" fill="#c4783a"/>' +
          '<text x="160" y="214" text-anchor="middle" fill="currentColor" font-size="16" font-family="Fraunces, Georgia, serif">' + label + "</text>" +
        "</g>"
      );
    }
    if (kind === "medal") {
      return svgWrap(
        '<path class="draw" d="M132 36 L160 92 L188 36"/>' +
        '<path d="M132 36 H188 L176 78 H144 Z" fill="#0f6f86"/>' +
        '<circle class="gold medal-disc" cx="160" cy="156" r="62"/>' +
        '<circle cx="160" cy="156" r="46" fill="none" stroke="#8a6410" stroke-width="2"/>' +
        '<text x="160" y="152" text-anchor="middle" fill="#3d2a08" font-size="22" font-family="Fraunces, Georgia, serif">1st</text>' +
        '<text x="160" y="176" text-anchor="middle" fill="#3d2a08" font-size="13">M.Tech</text>'
      );
    }
    if (kind === "book") {
      return svgWrap(
        '<path d="M70 64 H250 V214 H70 Z" fill="#0c2340"/>' +
        '<g class="book-left"><path class="paper-fill" d="M156 58 H78 C70 58 64 64 64 72 V206 C64 214 70 220 78 220 H156 Z"/><path class="draw" d="M86 92 H138 M86 116 H138 M86 140 H126"/></g>' +
        '<g class="book-right"><path class="paper-fill" d="M164 58 H242 C250 58 256 64 256 72 V206 C256 214 250 220 242 220 H164 Z"/><path class="draw" d="M182 92 H234 M182 116 H234 M182 140 H214"/></g>' +
        '<text x="160" y="250" text-anchor="middle" fill="currentColor" font-size="14" font-family="Fraunces, Georgia, serif">Routledge</text>'
      );
    }
    const cards = {
      faculty: { kicker: "Faculty", org: "University faculty", tone: "#143456" },
      maker: { kicker: "Makerspace", org: "Cisco and DEFY", tone: "#0f6f86" },
      aes: { kicker: "Staff", org: "American Embassy School", tone: "#0c2340" },
      inventure: { kicker: "D&T Lead", org: "Inventure Academy", tone: "#1a8aa3" },
      genesis: { kicker: "IB Educator", org: "Genesis Global School", tone: "#0c2340" },
    };
    const card = cards[kind] || cards.faculty;
    return svgWrap(
      '<path class="draw lanyard" d="M160 8 C160 8 118 46 118 78"/>' +
      '<path class="draw lanyard" d="M160 8 C160 8 202 46 202 78"/>' +
      '<rect x="148" y="70" width="24" height="16" rx="3" fill="#c4783a"/>' +
      '<g class="id-card">' +
        '<rect x="78" y="86" width="164" height="168" rx="16" fill="' + card.tone + '"/>' +
        '<rect x="92" y="104" width="52" height="64" rx="8" fill="#f4efe6"/>' +
        '<circle cx="118" cy="128" r="12" fill="#c4783a"/>' +
        '<path d="M100 160 C106 146 130 146 136 160" fill="#0f6f86"/>' +
        '<text class="print-line" x="154" y="122" fill="#f4efe6" font-size="11">Gargi Sharma</text>' +
        '<text class="print-line" x="154" y="142" fill="#e0a15a" font-size="11">' + card.kicker + "</text>" +
        '<text class="print-line" x="94" y="198" fill="#f4efe6" font-size="11">' + card.org + "</text>" +
      "</g>"
    );
  }

  function playArt(kind) {
    els.identity.querySelectorAll("svg").forEach(function (node) { node.remove(); });
    els.identity.insertAdjacentHTML("afterbegin", artMarkup(kind));
    if (reduceMotion || !window.gsap) return;
    const root = els.identity;
    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
    if (kind === "crest") {
      root.querySelectorAll(".draw").forEach(function (path) {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        tl.to(path, { strokeDashoffset: 0, duration: 0.7 }, 0);
      });
      tl.from(".crest-label", { opacity: 0, y: 8, duration: 0.4 }, 0.6);
    } else if (kind === "degree" || kind === "diploma") {
      tl.from(".cap", { y: -80, opacity: 0, duration: 0.7 });
      tl.to(".tassel", { rotation: 12, transformOrigin: "160px 92px", duration: 0.35, yoyo: true, repeat: 3 });
      tl.to(".cap", { opacity: 0, scale: 0.86, duration: 0.35 }, "+=0.1");
      tl.to(".scroll", { opacity: 1, duration: 0.45 }, "-=0.1");
      tl.from(".scroll", { scaleX: 0.2, transformOrigin: "center", duration: 0.5 }, "<");
    } else if (kind === "medal") {
      tl.from(".medal-disc", { rotation: 180, scale: 0.2, opacity: 0, transformOrigin: "center", duration: 0.9, ease: "back.out(1.4)" });
      tl.from(".medal-disc", { rotationY: 70, duration: 0.6 }, 0);
    } else if (kind === "book") {
      tl.from(".book-left", { rotationY: -70, transformOrigin: "right center", duration: 0.7 });
      tl.from(".book-right", { rotationY: 70, transformOrigin: "left center", duration: 0.7 }, 0);
    } else {
      tl.from(".lanyard", { opacity: 0, duration: 0.3 });
      tl.from(".id-card", { rotationY: 80, opacity: 0, transformOrigin: "center", duration: 0.7 }, 0.1);
      tl.from(".print-line", { opacity: 0, x: -8, stagger: 0.12, duration: 0.28 }, 0.55);
    }
  }

  function cameraTo(i, animate, fromScroll) {
    if (mobileQuery.matches) {
      els.track.style.transform = "none";
      if (!fromScroll) {
        const btn = els.layer.children[i];
        if (btn) btn.scrollIntoView({ block: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
      }
      return;
    }
    const view = els.viewport.clientWidth;
    const target = Math.max(0, Math.min(Math.max(0, 2200 - view), points[i].x - view / 2));
    cameraX = target;
    if (window.gsap && animate && !reduceMotion) {
      gsap.to(els.track, { x: -target, duration: 0.9, ease: "power2.inOut" });
      return;
    }
    if (window.gsap) gsap.set(els.track, { x: -target });
    else els.track.style.transform = "translateX(" + -target + "px)";
  }

  function drawRoad(i, animate) {
    if (!els.draw.getTotalLength) return;
    const len = els.draw.getTotalLength();
    const portion = stages.length === 1 ? 1 : i / (stages.length - 1);
    if (!animate || reduceMotion || !window.gsap) {
      els.draw.style.strokeDasharray = String(len);
      els.draw.style.strokeDashoffset = String(len * (1 - portion));
      return;
    }
    gsap.to(els.draw, { strokeDashoffset: len * (1 - portion), duration: 0.8, ease: "power1.inOut" });
  }

  function show(i, animate, fromScroll) {
    index = Math.max(0, Math.min(stages.length - 1, i));
    fillPanel(index);
    playArt(stages[index].art);
    cameraTo(index, animate, fromScroll);
    drawRoad(index, animate);
  }

  function stopTimer() {
    window.clearTimeout(timer);
    timer = 0;
  }

  function schedule() {
    stopTimer();
    if (!playing || reduceMotion) return;
    timer = window.setTimeout(function () {
      if (index >= stages.length - 1) {
        playing = false;
        syncPlay();
        return;
      }
      show(index + 1, true);
      schedule();
    }, 5200);
  }

  function syncPlay() {
    els.play.textContent = playing ? "Pause" : "Play";
    els.play.setAttribute("aria-pressed", playing ? "true" : "false");
  }

  function pauseForExplore() {
    if (!playing) return;
    playing = false;
    stopTimer();
    syncPlay();
  }

  function buildMilestones() {
    els.base.setAttribute("d", roadPath);
    els.draw.setAttribute("d", roadPath);
    const len = els.draw.getTotalLength();
    els.draw.style.strokeDasharray = String(len);
    els.draw.style.strokeDashoffset = String(len);
    stages.forEach(function (stage, i) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "milestone" + (i % 2 === 0 ? " high" : " low");
      btn.style.left = points[i].x + "px";
      btn.style.top = points[i].y + "px";
      btn.setAttribute("aria-label", stage.short + ": " + stage.title);
      btn.innerHTML = "<span>" + stage.short + "</span>";
      btn.addEventListener("click", function () {
        pauseForExplore();
        show(i, true);
      });
      els.layer.appendChild(btn);
      const opt = document.createElement("option");
      opt.value = String(i);
      opt.textContent = stage.short + " · " + stage.title;
      els.skip.appendChild(opt);
    });
  }

  function buildStatic() {
    els.staticList.innerHTML = stages.map(function (stage) {
      const marks = stage.marks ? '<p class="panel-marks">' + stage.marks + "</p>" : "";
      return "<article id=\"static-" + stage.id + "\"><p class=\"meta\">" + stage.years + "</p><h3>" + stage.title + "</h3><p>" + stage.summary + "</p><ul>" +
        stage.details.map(function (item) { return "<li>" + item + "</li>"; }).join("") + "</ul>" + marks + "</article>";
    }).join("");
  }

  function addParticles() {
    if (reduceMotion || mobileQuery.matches) return;
    for (let i = 0; i < 12; i += 1) {
      const dot = document.createElement("span");
      dot.className = "particle";
      dot.style.left = 12 + (i * 17) % 80 + "%";
      dot.style.top = 18 + (i * 23) % 64 + "%";
      els.identity.appendChild(dot);
      if (window.gsap) {
        gsap.to(dot, { y: -16, opacity: 0.15, duration: 2.4 + (i % 3), repeat: -1, yoyo: true, ease: "sine.inOut", delay: i * 0.08 });
      }
    }
  }

  function bindDrag() {
    els.viewport.addEventListener("pointerdown", function (event) {
      if (mobileQuery.matches) return;
      if (event.target.closest(".milestone")) return;
      drag = { x: event.clientX, start: cameraX, moved: false };
      els.viewport.classList.add("dragging");
      els.viewport.setPointerCapture(event.pointerId);
      pauseForExplore();
    });
    els.viewport.addEventListener("pointermove", function (event) {
      if (!drag) return;
      const next = Math.max(0, Math.min(Math.max(0, 2200 - els.viewport.clientWidth), drag.start - (event.clientX - drag.x)));
      if (Math.abs(event.clientX - drag.x) > 4) drag.moved = true;
      cameraX = next;
      if (window.gsap) gsap.set(els.track, { x: -next });
      else els.track.style.transform = "translateX(" + -next + "px)";
    });
    function endDrag() {
      if (!drag) return;
      drag = null;
      els.viewport.classList.remove("dragging");
      let nearest = 0;
      let best = Infinity;
      const center = cameraX + els.viewport.clientWidth / 2;
      points.forEach(function (p, i) {
        const d = Math.abs(p.x - center);
        if (d < best) { best = d; nearest = i; }
      });
      show(nearest, true);
    }
    els.viewport.addEventListener("pointerup", endDrag);
    els.viewport.addEventListener("pointercancel", endDrag);
    els.viewport.addEventListener("wheel", function (event) {
      if (mobileQuery.matches) return;
      if (Math.abs(event.deltaY) < 8 && Math.abs(event.deltaX) < 8) return;
      event.preventDefault();
      pauseForExplore();
      const dir = (event.deltaY + event.deltaX) > 0 ? 1 : -1;
      show(index + dir, true);
    }, { passive: false });
  }

  function bindMobileScroll() {
    let armed = false;
    window.addEventListener("touchmove", function () { armed = true; }, { passive: true });
    window.addEventListener("wheel", function () { armed = true; }, { passive: true });
    window.addEventListener("scroll", function () {
      if (!armed || !mobileQuery.matches || reduceMotion) return;
      armed = false;
      const buttons = Array.prototype.slice.call(els.layer.children);
      let nearest = index;
      let best = Infinity;
      buttons.forEach(function (btn, i) {
        const d = Math.abs(btn.getBoundingClientRect().top - 180);
        if (d < best) { best = d; nearest = i; }
      });
      if (nearest !== index) {
        pauseForExplore();
        show(nearest, false, true);
      }
    }, { passive: true });
  }

  buildMilestones();
  buildStatic();
  addParticles();
  bindDrag();
  bindMobileScroll();

  els.play.addEventListener("click", function () {
    playing = !playing;
    syncPlay();
    if (playing) schedule();
    else stopTimer();
  });
  els.replay.addEventListener("click", function () {
    playing = !reduceMotion;
    syncPlay();
    show(0, true);
    schedule();
  });
  els.skip.addEventListener("change", function () {
    pauseForExplore();
    const next = Number(els.skip.value);
    show(next, true);
    if (reduceMotion) {
      const target = document.getElementById("static-" + stages[next].id);
      if (target) target.scrollIntoView({ behavior: "auto", block: "start" });
    }
  });

  if (reduceMotion) {
    els.staticWrap.hidden = false;
    playing = false;
    syncPlay();
    show(0, false);
  } else {
    show(0, true);
    schedule();
  }
  syncPlay();
})();
