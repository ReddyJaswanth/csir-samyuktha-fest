(function () {
  'use strict';

  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Attach web app manifest only over HTTP/HTTPS so file:// previews trigger zero CORS errors
  if (window.location.protocol !== 'file:') {
    var manifestLink = document.createElement('link');
    manifestLink.rel = 'manifest';
    manifestLink.href = 'manifest.webmanifest';
    document.head.appendChild(manifestLink);
  }

  /* ---------- 1. Orchestrated Page-Load Reveal ---------- */
  var revealCurtain = document.getElementById('revealCurtain');

  function completeReveal() {
    if (revealCurtain) revealCurtain.classList.add('is-done');
    document.body.classList.add('is-loaded');
    requestAnimationFrame(function () {
      positionActiveBubble(getActiveNavBtn());
    });
  }

  if (prefersReduced) {
    completeReveal();
  } else {
    setTimeout(completeReveal, 760);
  }

  /* ---------- 2. Lightweight Ambient Parrot-Green Molecular Canvas (Single Paint on Init/Resize) ---------- */
  var bgCanvas = document.getElementById('ambientGlassCanvas');
  var bgCtx = bgCanvas ? bgCanvas.getContext('2d') : null;
  var nodes = [];
  var rings = [];

  function createHexSprite(r, stroke) {
    var pad = 6;
    var size = Math.ceil((r + pad) * 2);
    var c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    var ctx = c.getContext('2d');
    ctx.translate(size / 2, size / 2);
    ctx.beginPath();
    for (var i = 0; i < 6; i++) {
      var a = (Math.PI / 3) * i;
      var px = Math.cos(a) * r;
      var py = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, r * 0.56, 0, Math.PI * 2);
    ctx.setLineDash([4, 4]);
    ctx.stroke();
    return c;
  }

  function initCanvas() {
    if (!bgCanvas || !bgCtx) return;
    var w = window.innerWidth;
    var h = window.innerHeight;
    bgCanvas.width = w;
    bgCanvas.height = h;

    var count = Math.max(14, Math.min(24, Math.floor((w * h) / 56000)));
    nodes = [];
    for (var i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 2 + Math.random() * 2.2,
        color: i % 3 === 0 ? 'rgba(13, 148, 136, 0.28)' : 'rgba(50, 195, 30, 0.30)'
      });
    }

    rings = [
      { x: w * 0.14, y: h * 0.30, angle: 0.2, sprite: createHexSprite(48, 'rgba(31, 163, 33, 0.14)') },
      { x: w * 0.86, y: h * 0.70, angle: 0.9, sprite: createHexSprite(62, 'rgba(13, 148, 136, 0.13)') },
      { x: w * 0.50, y: h * 0.14, angle: 0.5, sprite: createHexSprite(38, 'rgba(126, 217, 38, 0.16)') }
    ];
  }

  function drawAmbientFrame() {
    if (!bgCanvas || !bgCtx) return;
    var w = bgCanvas.width;
    var h = bgCanvas.height;
    bgCtx.clearRect(0, 0, w, h);

    for (var k = 0; k < rings.length; k++) {
      var rg = rings[k];
      bgCtx.save();
      bgCtx.translate(rg.x, rg.y);
      bgCtx.rotate(rg.angle);
      bgCtx.drawImage(rg.sprite, -rg.sprite.width / 2, -rg.sprite.height / 2);
      bgCtx.restore();
    }

    for (var i = 0; i < nodes.length; i++) {
      var p = nodes[i];
      for (var j = i + 1; j < nodes.length; j++) {
        var q = nodes[j];
        var dx = p.x - q.x;
        var dy = p.y - q.y;
        var distSq = dx * dx + dy * dy;
        if (distSq < 25600) {
          var alpha = (1 - Math.sqrt(distSq) / 160) * 0.13;
          bgCtx.beginPath();
          bgCtx.moveTo(p.x, p.y);
          bgCtx.lineTo(q.x, q.y);
          bgCtx.strokeStyle = 'rgba(31, 163, 33, ' + alpha.toFixed(3) + ')';
          bgCtx.lineWidth = 1;
          bgCtx.stroke();
        }
      }

      bgCtx.beginPath();
      bgCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      bgCtx.fillStyle = p.color;
      bgCtx.fill();
    }
  }

  initCanvas();
  drawAmbientFrame();

  /* ---------- 3. Fest Data: Timeline, Speakers, Campus Routes & Venues ---------- */
  var ONE_DAY_EVENTS = [
    {
      time: '08:30 AM',
      duration: '60 mins',
      venue: 'Platinum Jubilee Foyer',
      category: 'scientific',
      badgeClass: 'cat-badge--parrot',
      categoryLabel: 'Registration & Coffee',
      title: 'Scholar Check-In, Kit Distribution & Morning Tea',
      desc: 'ID verification for CSIR-IICT scholars, lanyard pickup, poster board assignment, and informal networking before the opening ceremony.',
      trackValue: 'Inaugural Keynote & Plenary'
    },
    {
      time: '09:30 AM',
      duration: '90 mins',
      venue: 'Platinum Jubilee Auditorium',
      category: 'scientific',
      badgeClass: 'cat-badge--parrot',
      categoryLabel: 'Scientific Symposia',
      title: 'Inaugural Lamp Lighting & Chief Guest Plenary',
      desc: 'Welcome address by CSIR-IICT leadership followed by the keynote lecture on next-generation green catalysis and sustainable drug discovery.',
      trackValue: 'Inaugural Keynote & Plenary'
    },
    {
      time: '11:00 AM',
      duration: '90 mins',
      venue: 'Golden Jubilee Atrium',
      category: 'scientific',
      badgeClass: 'cat-badge--parrot',
      categoryLabel: 'Scientific Symposia',
      title: 'Doctoral Poster Expo & Rapid Flash Talks',
      desc: 'Over 60 AcSIR scholars showcase research across organic synthesis, natural products, polymers, lipid science, and analytical chemistry.',
      trackValue: 'Doctoral Poster & Flash-Talk Expo'
    },
    {
      time: '12:30 PM',
      duration: '75 mins',
      venue: 'Campus Dining Pavilion',
      category: 'workshops',
      badgeClass: 'cat-badge--teal',
      categoryLabel: 'Interactive Forum',
      title: 'Community Fellowship Lunch & Instrument Demo Booths',
      desc: 'Interactive lunch with visiting speakers alongside live benchtop spectroscopy and chromatography demonstrations by industry partners.',
      trackValue: 'Lab-to-Market Fireside Panel'
    },
    {
      time: '01:45 PM',
      duration: '75 mins',
      venue: 'Discovery Block Seminar Hall',
      category: 'competitions',
      badgeClass: 'cat-badge--teal',
      categoryLabel: 'Competition',
      title: 'Green Catalysis 3-Minute Thesis Pitch',
      desc: 'Scholars distill their doctoral problem into a sharp three-minute single-slide pitch judged on scientific clarity and real-world impact.',
      trackValue: 'Green Catalysis 3-Min Pitch'
    },
    {
      time: '03:00 PM',
      duration: '75 mins',
      venue: 'Platinum Jubilee Auditorium',
      category: 'competitions',
      badgeClass: 'cat-badge--teal',
      categoryLabel: 'Competition',
      title: 'Spectro-Quiz Bowl: Chemistry & Molecular Trivia',
      desc: 'High-energy buzzer rounds testing spectral puzzles, reaction mechanisms, Nobel laureate trivia, and Indian chemical milestones.',
      trackValue: 'Spectro-Quiz Bowl'
    },
    {
      time: '04:15 PM',
      duration: '60 mins',
      venue: 'Platinum Jubilee Auditorium',
      category: 'workshops',
      badgeClass: 'cat-badge--teal',
      categoryLabel: 'Interactive Forum',
      title: 'Lab-to-Market Fireside: Pharma R&D & Alumni Careers',
      desc: 'Candid conversation with CSIR-IICT alumni and Hyderabad pharma leaders on transitioning from doctoral benches to industrial leadership.',
      trackValue: 'Lab-to-Market Fireside Panel'
    },
    {
      time: '05:30 PM',
      duration: '60 mins',
      venue: 'Platinum Jubilee Auditorium',
      category: 'cultural',
      badgeClass: 'cat-badge--amber',
      categoryLabel: 'Cultural & Showcase',
      title: 'Molecular Art Exhibition & PhD Short Film Screening',
      desc: 'Premiering scholar-directed short films and crystal macro-photography capturing humor and life inside CSIR-IICT laboratories.',
      trackValue: 'Molecular Art & Short Film Reel'
    },
    {
      time: '06:30 PM',
      duration: '150 mins',
      venue: 'Main Building Lawn',
      category: 'cultural',
      badgeClass: 'cat-badge--amber',
      categoryLabel: 'Cultural & Showcase',
      title: 'Valedictory Awards & Samyuktha Cultural Finale',
      desc: 'Best Poster and Quiz Bowl awards followed by classical-contemporary dance mashups, live student bands, and dinner under the campus lights.',
      trackValue: 'Samyuktha Cultural & Ensemble Night'
    }
  ];

  var SPEAKERS = [
    {
      roleType: 'chief',
      roleLabel: 'Chief Guest — Inaugural Plenary',
      monogram: 'CG',
      badgeTone: 'monogram--amber',
      name: 'Distinguished National Science Leader (Slot Reserved)',
      affiliation: 'Council of Scientific & Industrial Research / National Academy',
      topic: 'Translational Chemistry for Societal Impact: Eight Decades of Indian Chemical R&D',
      time: '09:30 AM',
      venue: 'Platinum Jubilee Auditorium'
    },
    {
      roleType: 'keynote',
      roleLabel: 'Plenary Keynote — Sustainable Catalysis',
      monogram: 'K1',
      badgeTone: 'monogram--parrot',
      name: 'Invited Professor of Green Catalysis (To Be Announced)',
      affiliation: 'Catalysis & Fine Chemicals Track',
      topic: 'Earth-Abundant Metal Catalysts and Continuous Flow Synthesis for APIs',
      time: '10:15 AM',
      venue: 'Platinum Jubilee Auditorium'
    },
    {
      roleType: 'keynote',
      roleLabel: 'Keynote — Medicinal & Natural Products',
      monogram: 'K2',
      badgeTone: 'monogram--parrot',
      name: 'Invited Leader in Drug Discovery (To Be Announced)',
      affiliation: 'Natural Products & Medicinal Chemistry Track',
      topic: 'Bioactive Molecular Scaffolds from Bench Synthesis to Clinical Candidates',
      time: '02:15 PM',
      venue: 'Discovery Block Seminar Hall'
    },
    {
      roleType: 'panel',
      roleLabel: 'Fireside Panelists — Industry & Alumni',
      monogram: 'FP',
      badgeTone: 'monogram--teal',
      name: 'Hyderabad Pharma & Process Engineering Leaders',
      affiliation: 'CSIR-IICT Alumni & Industrial R&D Network',
      topic: 'Scaling Laboratory Reactions, Pilot-Plant Safety, and Research Careers',
      time: '04:15 PM',
      venue: 'Platinum Jubilee Auditorium'
    }
  ];

  var CAMPUS_COORDS = '17.4221,78.5393';
  var CAMPUS_ROUTES = [
    {
      id: 'habsiguda-shortest',
      kind: 'shortest',
      kindLabel: 'Shortest Distance',
      badgeClass: 'cat-badge--teal',
      title: 'Habsiguda Metro Station (Gate B) → CSIR-IICT Main Gate',
      subtitle: 'Fastest point-to-point campus access via Hyderabad Metro Blue Line.',
      originQuery: 'Habsiguda Metro Station, Hyderabad',
      distance: '200 m',
      time: '3 mins',
      mode: 'Metro + Walk',
      highlight: 'Shortest walk to gate',
      steps: [
        'Arrive at Habsiguda Metro Station on the Hyderabad Metro Blue Line (Nagole–Raidurg corridor).',
        'Exit via Gate B toward Uppal Road / Tarnaka direction.',
        'Walk 200 meters straight west along the paved Uppal Road sidewalk to CSIR-IICT Main Gate.'
      ]
    },
    {
      id: 'secunderabad-popular',
      kind: 'popular',
      kindLabel: 'Popular Route',
      badgeClass: 'cat-badge--parrot',
      title: 'Secunderabad Railway Station → CSIR-IICT Campus',
      subtitle: 'Most popular intercity rail arrival route with direct Blue Line Metro connectivity.',
      originQuery: 'Secunderabad Junction Railway Station, Hyderabad',
      distance: '5.2 km',
      time: '12–18 mins',
      mode: 'Blue Line Metro',
      highlight: 'Zero traffic via Metro',
      steps: [
        'Walk to Secunderabad East Metro Station outside Platform 1 / Clock Tower side.',
        'Board the Blue Line Metro heading toward Nagole (3 stops: Mettuguda → Tarnaka → Habsiguda).',
        'Alight at Habsiguda Metro Station and walk 200 m to CSIR-IICT Main Gate (or take an auto from Tarnaka).'
      ]
    },
    {
      id: 'tarnaka-shortest',
      kind: 'shortest',
      kindLabel: 'Shortest Distance',
      badgeClass: 'cat-badge--teal',
      title: 'Tarnaka Metro Station → CSIR-IICT Campus',
      subtitle: 'Closest western Metro approach along Uppal Road.',
      originQuery: 'Tarnaka Metro Station, Hyderabad',
      distance: '1.1 km',
      time: '4 mins auto / 12 mins walk',
      mode: 'Metro + Auto',
      highlight: '1 stop west of campus',
      steps: [
        'Exit Tarnaka Metro Station toward Uppal Road (eastbound).',
        'Take a 4-minute shared auto or brisk 12-minute walk east past Osmania University / IICT residential quarters.',
        'Enter through the CSIR-IICT Main Gate on the left side of Uppal Road.'
      ]
    },
    {
      id: 'rgia-popular',
      kind: 'popular',
      kindLabel: 'Popular Route',
      badgeClass: 'cat-badge--parrot',
      title: 'RGIA Shamshabad Airport → CSIR-IICT Hyderabad',
      subtitle: 'Recommended airport corridor for visiting speakers, alumni, and dignitaries.',
      originQuery: 'Rajiv Gandhi International Airport, Hyderabad',
      distance: '31.5 km',
      time: '45–55 mins',
      mode: 'Cab via ORR / PVNR',
      highlight: 'Recommended airport route',
      steps: [
        'Take a prepaid Airport Cab or ride-share via Nehru Outer Ring Road (ORR) toward Ghatkesar / Uppal Exit, OR PVNR Expressway → Amberpet → Tarnaka.',
        'Merge onto Uppal Road (NH-163) heading west toward Tarnaka Junction.',
        'CSIR-IICT Main Gate sits 200 m past Habsiguda Metro Station.'
      ]
    },
    {
      id: 'hitec-popular',
      kind: 'popular',
      kindLabel: 'Popular Route',
      badgeClass: 'cat-badge--parrot',
      title: 'HITEC City / Madhapur → CSIR-IICT Campus',
      subtitle: 'Direct single-train Blue Line commute across the city with zero transfers.',
      originQuery: 'HITEC City Metro Station, Hyderabad',
      distance: '22.0 km',
      time: '42–48 mins',
      mode: 'Direct Blue Line',
      highlight: 'No metro line change',
      steps: [
        'Board the Blue Line Metro at Raidurg or HITEC City heading toward Nagole.',
        'Stay on the same train through Jubilee Hills, Ameerpet, Begumpet, and Secunderabad East.',
        'Alight at Habsiguda Metro Station (Gate B) and walk 200 m to the CSIR-IICT Main Gate.'
      ]
    },
    {
      id: 'uppal-shortest',
      kind: 'shortest',
      kindLabel: 'Shortest Distance',
      badgeClass: 'cat-badge--teal',
      title: 'Uppal Ring Road / Inner Ring Road → CSIR-IICT',
      subtitle: 'Shortest direct highway approach for eastern suburbs, LB Nagar, and Warangal Highway.',
      originQuery: 'Uppal X Road, Hyderabad',
      distance: '3.2 km',
      time: '8–10 mins',
      mode: 'Cab / Auto / Metro',
      highlight: 'Straight road, minimal turns',
      steps: [
        'Start westbound from Uppal Ring Road onto Uppal Main Road (NH-163) or board Blue Line Metro at Uppal.',
        'Travel straight past Survey of India and NGRI Metro Station.',
        'Continue past Habsiguda Junction for 200 m to reach CSIR-IICT Main Gate.'
      ]
    },
    {
      id: 'mgbs-popular',
      kind: 'popular',
      kindLabel: 'Popular Route',
      badgeClass: 'cat-badge--parrot',
      title: 'MGBS (Mahatma Gandhi Bus Station) → CSIR-IICT',
      subtitle: 'Popular interstate bus hub link via Metro or direct TSRTC eastern corridor buses.',
      originQuery: 'MGBS Bus Stand, Hyderabad',
      distance: '10.8 km',
      time: '28–35 mins',
      mode: 'Metro / TSRTC Bus',
      highlight: 'Frequent bus & metro link',
      steps: [
        'Board Metro at MGBS (Green Line to Parade Ground or Red Line to Ameerpet) and transfer to Blue Line toward Nagole.',
        'Alternatively, take direct TSRTC buses 290U, 18, or 71 toward Uppal / Habsiguda.',
        'Get off at CSIR-IICT / Habsiguda Bus Stop right outside the campus entrance.'
      ]
    },
    {
      id: 'kachiguda-shortest',
      kind: 'shortest',
      kindLabel: 'Shortest Distance',
      badgeClass: 'cat-badge--teal',
      title: 'Kachiguda Railway Station → CSIR-IICT Campus',
      subtitle: 'Shortest road corridor from South-Central Hyderabad rail terminal.',
      originQuery: 'Kachiguda Railway Station, Hyderabad',
      distance: '8.4 km',
      time: '22–28 mins',
      mode: 'Auto / Cab',
      highlight: 'Shortest rail road link',
      steps: [
        'Exit Kachiguda Station toward Barkatpura / Fever Hospital Road.',
        'Drive via Amberpet X Road and Osmania University Road (DD Colony) to Tarnaka Junction.',
        'Turn right onto Uppal Road; CSIR-IICT Main Gate is 900 m ahead on the left.'
      ]
    }
  ];

  var CAMPUS_VENUES = {
    gate: {
      title: 'CSIR-IICT Main Gate (Uppal Road)',
      desc: 'Primary entry point 200 m west of Habsiguda Metro Station (Gate B). Present your Institute / AcSIR ID or Samyuktha digital scholar pass at Security Reception.'
    },
    auditorium: {
      title: 'Platinum Jubilee Auditorium (220 m from Main Gate)',
      desc: 'Walk straight down the central avenue past the Main Building portico and follow the parrot-green Samyuktha directional signage on your right. Hosts Check-In (8:30 AM), Plenaries, Quiz Bowl, Fireside Panel, and Film Screening.'
    },
    atrium: {
      title: 'Golden Jubilee Atrium (260 m from Main Gate)',
      desc: 'Located adjacent to the central research blocks and Platinum Jubilee Auditorium walkway. Hosts the Doctoral Poster Expo (11:00 AM) and Industry Instrumentation Demo Booths.'
    },
    discovery: {
      title: 'Discovery Block Seminar Hall (340 m from Main Gate)',
      desc: 'Continue past the central fountain quadrangle toward the modern glass-and-stone laboratory wing. Hosts the 3-Minute Thesis Pitch (1:45 PM) and Afternoon Keynote.'
    },
    lawn: {
      title: 'Main Building Lawn (160 m from Main Gate)',
      desc: 'Expansive manicured lawn directly fronting the heritage 1954 Main Building. Hosts the Valedictory Awards, Cultural Finale, Student Bands, and Campus Dinner (6:30 PM – 9:00 PM).'
    }
  };

  /* ---------- 4. State & DOM Refs ---------- */
  var state = {
    view: 'home',
    slideIndex: 0,
    carouselPaused: false,
    carouselTimer: null,
    eventFilter: 'all',
    speakerFilter: 'all',
    routeFilter: 'all',
    selectedRouteId: CAMPUS_ROUTES[0].id,
    customOrigin: '',
    toastTimer: null,
    lastModalTrigger: null
  };

  var views = {
    home: document.getElementById('view-home'),
    samyuktha: document.getElementById('view-samyuktha'),
    speakers: document.getElementById('view-speakers'),
    directions: document.getElementById('view-directions'),
    organizers: document.getElementById('view-organizers'),
    sponsors: document.getElementById('view-sponsors'),
    registration: document.getElementById('view-registration')
  };

  var mobileToggle = document.getElementById('mobileToggle');
  var mobileDrawer = document.getElementById('mobileDrawer');
  var toastEl = document.getElementById('toast');
  var routeAnnouncer = document.getElementById('routeAnnouncer');

  function announce(msg) {
    if (routeAnnouncer) routeAnnouncer.textContent = msg;
  }

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, 2800);
  }

  /* ---------- 5. Seamless Navbar Bubble Effect Controller ---------- */
  var navList = document.getElementById('navList');
  var navBubbleActive = document.getElementById('navBubbleActive');
  var navBubbleHover = document.getElementById('navBubbleHover');
  var navButtons = navList ? Array.prototype.slice.call(navList.querySelectorAll('[data-nav]')) : [];

  function getActiveNavBtn() {
    return navList ? navList.querySelector('[aria-current="page"]') : null;
  }

  function applyBubbleGeometry(bubbleEl, targetBtn) {
    if (!bubbleEl || !targetBtn || !navList) return false;
    var w = targetBtn.offsetWidth;
    var h = targetBtn.offsetHeight;
    if (w === 0 || h === 0) return false;
    var x = targetBtn.offsetLeft;
    var y = targetBtn.offsetTop;
    bubbleEl.style.width = w + 'px';
    bubbleEl.style.height = h + 'px';
    bubbleEl.style.transform = 'translate3d(' + x + 'px, ' + y + 'px, 0)';
    return true;
  }

  function positionActiveBubble(targetBtn) {
    if (!navBubbleActive || !targetBtn) return;
    if (!applyBubbleGeometry(navBubbleActive, targetBtn)) return;
    navBubbleActive.classList.add('is-ready');
    navBubbleActive.classList.toggle('is-cta', targetBtn.classList.contains('nav-pill-register'));
    navBubbleActive.classList.add('is-morphing');
    setTimeout(function () {
      navBubbleActive.classList.remove('is-morphing');
    }, 420);
  }

  function showHoverBubble(targetBtn) {
    if (!navBubbleHover || !targetBtn) return;
    if (!applyBubbleGeometry(navBubbleHover, targetBtn)) return;
    navBubbleHover.classList.add('is-visible');
  }

  function hideHoverBubble() {
    if (!navBubbleHover) return;
    navBubbleHover.classList.remove('is-visible');
  }

  if (navList) {
    navButtons.forEach(function (btn) {
      btn.addEventListener('pointerenter', function () {
        showHoverBubble(btn);
      });
      btn.addEventListener('focus', function () {
        showHoverBubble(btn);
      });
    });

    navList.addEventListener('pointerleave', hideHoverBubble);
    navList.addEventListener('focusout', function (e) {
      if (!navList.contains(e.relatedTarget)) {
        hideHoverBubble();
      }
    });
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      positionActiveBubble(getActiveNavBtn());
    });
  }

  /* ---------- 6. Bouncy Keyboard & Pointer Interaction Enhancer ---------- */
  function wireArrowNavigation(container, selector) {
    if (!container) return;
    container.addEventListener('keydown', function (e) {
      var items = Array.prototype.slice.call(container.querySelectorAll(selector));
      if (!items.length) return;
      var idx = items.indexOf(document.activeElement);
      if (idx === -1) return;

      var nextIdx = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        nextIdx = (idx + 1) % items.length;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        nextIdx = (idx - 1 + items.length) % items.length;
      } else if (e.key === 'Home') {
        nextIdx = 0;
      } else if (e.key === 'End') {
        nextIdx = items.length - 1;
      }

      if (nextIdx !== null) {
        e.preventDefault();
        items[nextIdx].focus();
      }
    });
  }

  wireArrowNavigation(navList, '[data-nav]');
  wireArrowNavigation(document.getElementById('eventFilters'), '.filter-pill');
  wireArrowNavigation(document.getElementById('speakerFilters'), '.filter-pill');
  wireArrowNavigation(document.getElementById('routeFilters'), '.filter-pill');
  wireArrowNavigation(document.getElementById('campusVenuesStrip'), '.venue-chip');
  wireArrowNavigation(document.getElementById('carouselDots'), '.carousel-dot');

  // Keyboard press/release spring bounce on Enter / Space
  var BOUNCE_SELECTOR = 'button, a.btn-glossy, a.btn-glass, .filter-pill, .venue-chip, .route-card, .carousel-ctrl';

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var el = document.activeElement;
    if (el && el.matches(BOUNCE_SELECTOR)) {
      el.classList.add('is-key-pressed');
    }
  });

  document.addEventListener('keyup', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var pressed = document.querySelectorAll('.is-key-pressed');
    pressed.forEach(function (el) {
      el.classList.remove('is-key-pressed');
    });
  });

  document.addEventListener('blur', function (e) {
    if (e.target && e.target.classList) {
      e.target.classList.remove('is-key-pressed');
    }
  }, true);

  /* ---------- 7. Navigation & View Switching ---------- */
  function closeMobileMenu() {
    if (!mobileDrawer || !mobileToggle) return;
    mobileDrawer.classList.remove('is-open');
    mobileToggle.setAttribute('aria-expanded', 'false');
  }

  function setView(targetView, options) {
    if (!views[targetView]) targetView = 'home';
    state.view = targetView;

    Object.keys(views).forEach(function (key) {
      var active = key === targetView;
      views[key].classList.toggle('is-active', active);
    });

    document.querySelectorAll('[data-nav]').forEach(function (el) {
      if (el.classList.contains('nav-pill') || el.classList.contains('nav-pill-register')) {
        if (el.getAttribute('data-nav') === targetView) {
          el.setAttribute('aria-current', 'page');
        } else {
          el.removeAttribute('aria-current');
        }
      }
    });

    positionActiveBubble(getActiveNavBtn());
    closeMobileMenu();

    var heading = views[targetView].querySelector('h1');
    if (heading) {
      announce('Navigated to ' + heading.textContent.trim());
    }

    // If focus was inside a view that just became hidden, move focus to main landmark
    var activeEl = document.activeElement;
    var mainEl = document.getElementById('appMain');
    if (mainEl && activeEl && mainEl.contains(activeEl) && !views[targetView].contains(activeEl)) {
      mainEl.focus({ preventScroll: true });
    }

    if (options && options.preselectTrack) {
      document.querySelectorAll('#trackCheckboxes input[type="checkbox"]').forEach(function (box) {
        if (box.value === options.preselectTrack) box.checked = true;
      });
      showToast('Pre-selected "' + options.preselectTrack + '" for registration');
    }

    if (window.location.hash !== '#' + targetView) {
      try {
        history.replaceState(null, '', '#' + targetView);
      } catch (err) {}
    }

    if (targetView === 'directions') {
      ensureMapLoaded();
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  if (mobileToggle) {
    mobileToggle.addEventListener('click', function () {
      var isOpen = mobileDrawer.classList.contains('is-open');
      mobileDrawer.classList.toggle('is-open', !isOpen);
      mobileToggle.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
    });
  }

  document.addEventListener('click', function (e) {
    var navBtn = e.target.closest('[data-nav]');
    if (navBtn) {
      setView(navBtn.getAttribute('data-nav'));
    }
  });

  window.addEventListener('hashchange', function () {
    var hashView = window.location.hash.replace('#', '');
    if (views[hashView] && hashView !== state.view) setView(hashView);
  });

  /* ---------- 8. Animated Carousel ---------- */
  var festCarousel = document.getElementById('festCarousel');
  var slides = Array.prototype.slice.call(document.querySelectorAll('.carousel-slide'));
  var dots = Array.prototype.slice.call(document.querySelectorAll('.carousel-dot'));
  var prevBtn = document.getElementById('carouselPrev');
  var nextBtn = document.getElementById('carouselNext');
  var pauseBtn = document.getElementById('carouselPause');
  var pauseIconSlot = document.getElementById('pauseIconSlot');

  function renderSlide(index) {
    if (!slides.length) return;
    state.slideIndex = (index + slides.length) % slides.length;
    slides.forEach(function (slide, i) {
      var active = i === state.slideIndex;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', active ? 'false' : 'true');
    });
    dots.forEach(function (dot, i) {
      dot.classList.remove('is-active', 'is-paused');
      dot.setAttribute('aria-selected', i === state.slideIndex ? 'true' : 'false');
      void dot.offsetWidth;
      if (i === state.slideIndex) {
        dot.classList.add('is-active');
        if (state.carouselPaused) dot.classList.add('is-paused');
      }
    });
  }

  function startCarouselTimer() {
    if (state.carouselTimer) clearInterval(state.carouselTimer);
    if (state.carouselPaused || prefersReduced) return;
    state.carouselTimer = setInterval(function () {
      renderSlide(state.slideIndex + 1);
    }, 5500);
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      renderSlide(state.slideIndex - 1);
      startCarouselTimer();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      renderSlide(state.slideIndex + 1);
      startCarouselTimer();
    });
  }

  if (pauseBtn) {
    pauseBtn.addEventListener('click', function () {
      state.carouselPaused = !state.carouselPaused;
      pauseBtn.setAttribute('aria-pressed', state.carouselPaused ? 'true' : 'false');
      pauseBtn.setAttribute('aria-label', state.carouselPaused ? 'Play carousel' : 'Pause carousel');
      pauseIconSlot.innerHTML = state.carouselPaused
        ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>'
        : '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>';
      if (state.carouselPaused) {
        if (state.carouselTimer) clearInterval(state.carouselTimer);
        if (dots[state.slideIndex]) dots[state.slideIndex].classList.add('is-paused');
      } else {
        renderSlide(state.slideIndex);
        startCarouselTimer();
      }
    });
  }

  dots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      renderSlide(parseInt(dot.getAttribute('data-goto'), 10));
      startCarouselTimer();
    });
  });

  if (festCarousel) {
    festCarousel.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') {
        renderSlide(state.slideIndex - 1);
        startCarouselTimer();
      } else if (e.key === 'ArrowRight') {
        renderSlide(state.slideIndex + 1);
        startCarouselTimer();
      }
    });
  }

  /* ---------- 9. One-Day Timeline & Speakers Rendering ---------- */
  var scheduleTimeline = document.getElementById('scheduleTimeline');
  function renderTimeline() {
    if (!scheduleTimeline) return;
    var filtered = ONE_DAY_EVENTS.filter(function (ev) {
      return state.eventFilter === 'all' || ev.category === state.eventFilter;
    });

    scheduleTimeline.innerHTML = filtered.map(function (ev) {
      return (
        '<article class="timeline-card-node glass-card" data-cat="' + ev.category + '">' +
          '<div class="timeline-meta">' +
            '<span class="timeline-time">' + ev.time + '</span>' +
            '<span class="timeline-duration">' + ev.duration + '</span>' +
            '<span class="timeline-venue">' + ev.venue + '</span>' +
          '</div>' +
          '<div>' +
            '<span class="cat-badge ' + ev.badgeClass + '">' + ev.categoryLabel + '</span>' +
            '<h2 class="card-title">' + ev.title + '</h2>' +
            '<p class="card-copy">' + ev.desc + '</p>' +
          '</div>' +
          '<div class="timeline-action">' +
            '<button type="button" class="btn-glass btn-sm register-track-btn" data-track="' + ev.trackValue + '">Join event</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  var eventFiltersEl = document.getElementById('eventFilters');
  if (eventFiltersEl) {
    eventFiltersEl.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-filter]');
      if (!btn) return;
      state.eventFilter = btn.getAttribute('data-filter');
      eventFiltersEl.querySelectorAll('.filter-pill').forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      renderTimeline();
      announce('Filtered timeline to ' + btn.textContent.trim());
    });
  }

  if (scheduleTimeline) {
    scheduleTimeline.addEventListener('click', function (e) {
      var btn = e.target.closest('.register-track-btn');
      if (!btn) return;
      setView('registration', { preselectTrack: btn.getAttribute('data-track') });
    });
  }

  var speakersGrid = document.getElementById('speakersGrid');
  function renderSpeakers() {
    if (!speakersGrid) return;
    var filtered = SPEAKERS.filter(function (sp) {
      return state.speakerFilter === 'all' || sp.roleType === state.speakerFilter;
    });

    speakersGrid.innerHTML = filtered.map(function (sp) {
      return (
        '<article class="glass-card speaker-card">' +
          '<div class="speaker-head">' +
            '<div class="monogram ' + sp.badgeTone + '" aria-hidden="true">' + sp.monogram + '</div>' +
            '<div>' +
              '<div class="org-eyebrow">' + sp.roleLabel + '</div>' +
              '<h2 class="card-title" style="margin-bottom:0.2rem;">' + sp.name + '</h2>' +
              '<div class="stat-label" style="margin-top:0;">' + sp.affiliation + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="speaker-focus"><strong>Session focus:</strong> ' + sp.topic + '</div>' +
          '<div class="speaker-footer">' +
            '<span>' + sp.time + ', ' + sp.venue + '</span>' +
            '<button type="button" class="btn-glass btn-sm" data-nav="samyuktha">See in timeline</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  var speakerFiltersEl = document.getElementById('speakerFilters');
  if (speakerFiltersEl) {
    speakerFiltersEl.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-sfilter]');
      if (!btn) return;
      state.speakerFilter = btn.getAttribute('data-sfilter');
      speakerFiltersEl.querySelectorAll('.filter-pill').forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      renderSpeakers();
      announce('Filtered speakers to ' + btn.textContent.trim());
    });
  }

  /* ---------- 10. Campus Navigation, Embedded Map & Recommended Routes ---------- */
  var campusMapFrame = document.getElementById('campusMapFrame');
  var mapLoadingOverlay = document.getElementById('mapLoadingOverlay');
  var mapCurrentLabel = document.getElementById('mapCurrentLabel');
  var externalGoogleMapsLink = document.getElementById('externalGoogleMapsLink');
  var routesGrid = document.getElementById('routesGrid');

  function getSelectedRoute() {
    for (var i = 0; i < CAMPUS_ROUTES.length; i++) {
      if (CAMPUS_ROUTES[i].id === state.selectedRouteId) return CAMPUS_ROUTES[i];
    }
    return CAMPUS_ROUTES[0];
  }

  function ensureMapLoaded() {
    if (!campusMapFrame || campusMapFrame.getAttribute('src')) return;
    var initialSrc = campusMapFrame.getAttribute('data-src');
    if (initialSrc) {
      if (mapLoadingOverlay) mapLoadingOverlay.classList.add('is-loading');
      campusMapFrame.setAttribute('src', initialSrc);
    }
  }

  function updateEmbeddedMap(originQuery, labelText) {
    if (!campusMapFrame) return;
    if (mapLoadingOverlay) mapLoadingOverlay.classList.add('is-loading');

    var nextSrc = originQuery
      ? 'https://maps.google.com/maps?saddr=' + encodeURIComponent(originQuery) + '&daddr=' + encodeURIComponent('CSIR-IICT, Uppal Road, Tarnaka, Hyderabad') + '&output=embed'
      : 'https://maps.google.com/maps?q=CSIR-IICT,Uppal+Road,Tarnaka,Hyderabad&t=&z=16&ie=UTF8&iwloc=&output=embed';

    campusMapFrame.src = nextSrc;

    if (externalGoogleMapsLink) {
      externalGoogleMapsLink.href = originQuery
        ? 'https://www.google.com/maps/dir/?api=1&origin=' + encodeURIComponent(originQuery) + '&destination=' + CAMPUS_COORDS
        : 'https://www.google.com/maps/dir/?api=1&destination=' + CAMPUS_COORDS;
    }

    if (mapCurrentLabel && labelText) {
      mapCurrentLabel.textContent = labelText;
    }
  }

  if (campusMapFrame && mapLoadingOverlay) {
    campusMapFrame.addEventListener('load', function () {
      mapLoadingOverlay.classList.remove('is-loading');
    });
  }

  function updateSpotlight(route) {
    if (!route) return;
    var badgesEl = document.getElementById('spotlightBadges');
    var titleEl = document.getElementById('spotlightTitle');
    var subEl = document.getElementById('spotlightSubtitle');
    var distEl = document.getElementById('spotlightDist');
    var timeEl = document.getElementById('spotlightTime');
    var modeEl = document.getElementById('spotlightMode');
    var stepsEl = document.getElementById('spotlightSteps');

    if (badgesEl) {
      badgesEl.innerHTML =
        '<span class="cat-badge ' + route.badgeClass + '">' + route.kindLabel + '</span>' +
        '<span class="cat-badge cat-badge--amber">' + route.highlight + '</span>';
    }
    if (titleEl) titleEl.textContent = route.title;
    if (subEl) subEl.textContent = route.subtitle;
    if (distEl) distEl.textContent = route.distance;
    if (timeEl) timeEl.textContent = route.time;
    if (modeEl) modeEl.textContent = route.mode;
    if (stepsEl) {
      stepsEl.innerHTML = route.steps.map(function (step) {
        return '<li>' + step + '</li>';
      }).join('');
    }
  }

  function renderRoutes() {
    if (!routesGrid) return;
    var filtered = CAMPUS_ROUTES.filter(function (rt) {
      return state.routeFilter === 'all' || rt.kind === state.routeFilter;
    });

    routesGrid.innerHTML = filtered.map(function (rt) {
      var selected = !state.customOrigin && rt.id === state.selectedRouteId;
      return (
        '<button type="button" class="glass-card is-interactive route-card' + (selected ? ' is-selected' : '') + '" data-route-id="' + rt.id + '" aria-pressed="' + (selected ? 'true' : 'false') + '">' +
          '<div class="route-card-top">' +
            '<span class="cat-badge ' + rt.badgeClass + '" style="margin-bottom:0;">' + rt.kindLabel + '</span>' +
            '<span class="stat-label" style="margin-top:0; font-weight:700; color:var(--parrot-deep);">' + rt.highlight + '</span>' +
          '</div>' +
          '<h3 class="card-title" style="margin-bottom:0;">' + rt.title + '</h3>' +
          '<p class="card-copy">' + rt.subtitle + '</p>' +
          '<div class="route-metrics">' +
            '<span class="route-metric-pill">Distance: ' + rt.distance + '</span>' +
            '<span class="route-metric-pill">Est: ' + rt.time + '</span>' +
            '<span class="route-metric-pill">' + rt.mode + '</span>' +
          '</div>' +
        '</button>'
      );
    }).join('');
  }

  if (routesGrid) {
    routesGrid.addEventListener('click', function (e) {
      var card = e.target.closest('[data-route-id]');
      if (!card) return;
      state.customOrigin = '';
      state.selectedRouteId = card.getAttribute('data-route-id');
      var rt = getSelectedRoute();
      renderRoutes();
      updateSpotlight(rt);
      updateEmbeddedMap(rt.originQuery, 'Showing route: ' + rt.title);
      showToast('Map updated: ' + rt.title);
      announce('Selected route ' + rt.title);
    });
  }

  var routeFiltersEl = document.getElementById('routeFilters');
  if (routeFiltersEl) {
    routeFiltersEl.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-rfilter]');
      if (!btn) return;
      state.routeFilter = btn.getAttribute('data-rfilter');
      routeFiltersEl.querySelectorAll('.filter-pill').forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      renderRoutes();
      announce('Filtered routes to ' + btn.textContent.trim());
    });
  }

  var resetCampusPinBtn = document.getElementById('resetCampusPinBtn');
  if (resetCampusPinBtn) {
    resetCampusPinBtn.addEventListener('click', function () {
      state.customOrigin = '';
      updateEmbeddedMap('', 'Showing: CSIR-IICT Main Campus, Uppal Road, Tarnaka');
      showToast('Centered map on CSIR-IICT Hyderabad');
    });
  }

  var customRouteForm = document.getElementById('customRouteForm');
  var customOriginInput = document.getElementById('customOriginInput');
  if (customRouteForm && customOriginInput) {
    customRouteForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var origin = customOriginInput.value.trim();
      if (!origin) {
        customOriginInput.setAttribute('aria-invalid', 'true');
        customOriginInput.focus();
        showToast('Enter a starting landmark in Hyderabad');
        return;
      }
      customOriginInput.removeAttribute('aria-invalid');
      state.customOrigin = origin;
      renderRoutes();
      updateSpotlight({
        kindLabel: 'Custom Route',
        badgeClass: 'cat-badge--parrot',
        highlight: 'Live Google Maps',
        title: origin + ' → CSIR-IICT Hyderabad',
        subtitle: 'Custom point-to-point navigation plotted directly to Main Gate, Uppal Road, Tarnaka.',
        distance: 'Live on Map',
        time: 'Live ETA',
        mode: 'Transit / Drive',
        steps: [
          'Inspect the live route plotted in the embedded map panel.',
          'For metro connections, transfer onto the Blue Line toward Nagole and alight at Habsiguda Station (200 m walk).',
          'For road arrival, aim for Uppal Road (NH-163) between Tarnaka and Habsiguda Metro Station.'
        ]
      });
      updateEmbeddedMap(origin + ', Hyderabad', 'Showing custom route: ' + origin + ' → CSIR-IICT');
      showToast('Plotted route from ' + origin);
    });
  }

  var campusVenuesStrip = document.getElementById('campusVenuesStrip');
  var venueDetailTitle = document.getElementById('venueDetailTitle');
  var venueDetailDesc = document.getElementById('venueDetailDesc');
  if (campusVenuesStrip) {
    campusVenuesStrip.addEventListener('click', function (e) {
      var chip = e.target.closest('[data-venue]');
      if (!chip) return;
      var key = chip.getAttribute('data-venue');
      var info = CAMPUS_VENUES[key];
      if (!info) return;
      campusVenuesStrip.querySelectorAll('.venue-chip').forEach(function (c) {
        var active = c === chip;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      if (venueDetailTitle) venueDetailTitle.textContent = info.title;
      if (venueDetailDesc) venueDetailDesc.textContent = info.desc;
    });
  }

  /* ---------- 11. Copy Utility ---------- */
  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(successMsg);
      }, function () {
        fallbackCopy(text, successMsg);
      });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch (err) {
      showToast(text);
    }
    document.body.removeChild(ta);
  }

  var copyDeskBtn = document.getElementById('copyDeskEmail');
  if (copyDeskBtn) {
    copyDeskBtn.addEventListener('click', function () {
      copyText('samyuktha.desk@csiriict-students.org', 'Organizing desk email copied');
    });
  }

  /* ---------- 12. Accessible Sponsorship Modal (Focus Trap & Restore) ---------- */
  var sponsorModal = document.getElementById('sponsorModal');
  var spTierSelect = document.getElementById('spTier');
  var closeSponsorModalBtn = document.getElementById('closeSponsorModal');

  function openSponsorModal(presetTier, triggerEl) {
    if (!sponsorModal) return;
    state.lastModalTrigger = triggerEl || document.activeElement;
    if (presetTier && spTierSelect) spTierSelect.value = presetTier;
    sponsorModal.classList.add('is-open');
    var firstInput = document.getElementById('spOrg');
    if (firstInput) firstInput.focus();
  }

  function closeSponsorModal() {
    if (!sponsorModal || !sponsorModal.classList.contains('is-open')) return;
    sponsorModal.classList.remove('is-open');
    if (state.lastModalTrigger && typeof state.lastModalTrigger.focus === 'function') {
      state.lastModalTrigger.focus();
      state.lastModalTrigger = null;
    }
  }

  var openSponsorModalBtn = document.getElementById('openSponsorModal');
  if (openSponsorModalBtn) {
    openSponsorModalBtn.addEventListener('click', function () {
      openSponsorModal('Title Patron', this);
    });
  }

  document.querySelectorAll('.sponsor-tier-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openSponsorModal(btn.getAttribute('data-tier'), btn);
    });
  });

  if (closeSponsorModalBtn) {
    closeSponsorModalBtn.addEventListener('click', closeSponsorModal);
  }

  if (sponsorModal) {
    sponsorModal.addEventListener('click', function (e) {
      if (e.target === sponsorModal) closeSponsorModal();
    });

    // Focus trap inside modal
    sponsorModal.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var focusable = Array.prototype.slice.call(
        sponsorModal.querySelectorAll('button, input, select, textarea, [href]')
      );
      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  var sponsorForm = document.getElementById('sponsorForm');
  if (sponsorForm) {
    sponsorForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var org = document.getElementById('spOrg').value.trim();
      var tier = spTierSelect ? spTierSelect.value : '';
      if (!org) return;
      closeSponsorModal();
      this.reset();
      showToast('Prospectus request noted for ' + org + ' (' + tier + ')');
    });
  }

  /* ---------- 13. Scholar-Only Registration Form ---------- */
  var regForm = document.getElementById('registrationForm');
  var regError = document.getElementById('regError');
  var regConfirmation = document.getElementById('regConfirmation');

  if (regForm) {
    regForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var nameInput = document.getElementById('regName');
      var emailInput = document.getElementById('regEmail');
      var phoneInput = document.getElementById('regPhone');
      var idInput = document.getElementById('regId');

      var name = nameInput.value.trim();
      var email = emailInput.value.trim();
      var phone = phoneInput.value.trim();
      var scholarId = idInput.value.trim();
      var scholarType = document.getElementById('regScholarType').value;
      var division = document.getElementById('regDivision').value;

      [nameInput, emailInput, phoneInput, idInput].forEach(function (inp) {
        inp.removeAttribute('aria-invalid');
      });

      var selectedTracks = Array.prototype.slice.call(
        document.querySelectorAll('#trackCheckboxes input:checked')
      ).map(function (el) { return el.value; });

      var firstInvalid = null;
      if (!name) { nameInput.setAttribute('aria-invalid', 'true'); firstInvalid = firstInvalid || nameInput; }
      if (!email || email.indexOf('@') === -1) { emailInput.setAttribute('aria-invalid', 'true'); firstInvalid = firstInvalid || emailInput; }
      if (!phone) { phoneInput.setAttribute('aria-invalid', 'true'); firstInvalid = firstInvalid || phoneInput; }
      if (!scholarId) { idInput.setAttribute('aria-invalid', 'true'); firstInvalid = firstInvalid || idInput; }

      if (firstInvalid) {
        regError.textContent = 'Enter your full name, valid institute email, phone number, and CSIR-IICT / AcSIR ID to complete scholar registration.';
        regError.classList.remove('is-hidden');
        firstInvalid.focus();
        return;
      }

      if (selectedTracks.length === 0) {
        regError.textContent = 'Select at least one event from the one-day schedule.';
        regError.classList.remove('is-hidden');
        return;
      }

      regError.classList.add('is-hidden');

      var code = 'SAMYUKTHA-IICT-' + Math.floor(1000 + Math.random() * 9000);
      document.getElementById('confCode').textContent = code;
      document.getElementById('confSummary').textContent =
        name + ' (' + scholarType + ', ' + division + ', ID: ' + scholarId + ') is registered for ' +
        selectedTracks.join(', ') + '. Present this pass at the 8:30 AM Platinum Jubilee Auditorium check-in desk.';

      regForm.classList.add('is-hidden');
      regConfirmation.classList.add('is-visible');
      showToast('Scholar pass generated');
      announce('Registration confirmed. Scholar pass ID is ' + code);
    });
  }

  var copyPassBtn = document.getElementById('copyPassBtn');
  if (copyPassBtn) {
    copyPassBtn.addEventListener('click', function () {
      copyText(document.getElementById('confCode').textContent, 'Scholar pass ID copied');
    });
  }

  var resetRegBtn = document.getElementById('resetRegBtn');
  if (resetRegBtn && regForm && regConfirmation) {
    resetRegBtn.addEventListener('click', function () {
      regForm.reset();
      regForm.classList.remove('is-hidden');
      regConfirmation.classList.remove('is-visible');
    });
  }

  /* ---------- 13B. Live Countdown Timer (Persisted in localStorage) ---------- */
  var COUNTDOWN_STORAGE_KEY = 'samyuktha_fest_target_date';
  var DEFAULT_TARGET_ISO = '2027-03-01T00:00:00+05:30';
  var countdownTimer = null;
  var lastCountdownParts = { d: '', h: '', m: '', s: '' };

  function resolveCountdownTarget() {
    var iso = DEFAULT_TARGET_ISO;
    try {
      var stored = window.localStorage.getItem(COUNTDOWN_STORAGE_KEY);
      if (stored && !isNaN(Date.parse(stored))) {
        iso = stored;
      } else {
        window.localStorage.setItem(COUNTDOWN_STORAGE_KEY, DEFAULT_TARGET_ISO);
      }
    } catch (err) {
      iso = DEFAULT_TARGET_ISO;
    }
    return {
      iso: iso,
      targetMs: Date.parse(iso)
    };
  }

  var countdownTarget = resolveCountdownTarget();
  var cdDaysEl = document.getElementById('cdDays');
  var cdHoursEl = document.getElementById('cdHours');
  var cdMinutesEl = document.getElementById('cdMinutes');
  var cdSecondsEl = document.getElementById('cdSeconds');
  var cdStatusPillEl = document.getElementById('cdStatusPill');
  var cdTitleEl = document.getElementById('countdownTitle');
  var cdTargetLabelEl = document.getElementById('cdTargetLabel');

  if (cdTitleEl && !isNaN(countdownTarget.targetMs)) {
    try {
      var formattedTarget = new Date(countdownTarget.targetMs).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
      });
      cdTitleEl.textContent = formattedTarget;
      if (cdTargetLabelEl) {
        cdTargetLabelEl.textContent = 'Target saved: ' + formattedTarget + ' · CSIR-IICT Tarnaka, Hyderabad';
      }
    } catch (err) {}
  }

  function padTwo(val) {
    return val < 10 ? '0' + val : String(val);
  }

  function updateCountdown() {
    if (!cdDaysEl || !cdHoursEl || !cdMinutesEl || !cdSecondsEl) return;
    var diffMs = Math.max(0, countdownTarget.targetMs - Date.now());
    var totalSeconds = Math.floor(diffMs / 1000);
    var days = Math.floor(totalSeconds / 86400);
    var hours = Math.floor((totalSeconds % 86400) / 3600);
    var minutes = Math.floor((totalSeconds % 3600) / 60);
    var seconds = totalSeconds % 60;

    var dStr = padTwo(days);
    var hStr = padTwo(hours);
    var mStr = padTwo(minutes);
    var sStr = padTwo(seconds);

    if (lastCountdownParts.d !== dStr) { cdDaysEl.textContent = dStr; lastCountdownParts.d = dStr; }
    if (lastCountdownParts.h !== hStr) { cdHoursEl.textContent = hStr; lastCountdownParts.h = hStr; }
    if (lastCountdownParts.m !== mStr) { cdMinutesEl.textContent = mStr; lastCountdownParts.m = mStr; }
    if (lastCountdownParts.s !== sStr) { cdSecondsEl.textContent = sStr; lastCountdownParts.s = sStr; }

    if (diffMs === 0) {
      if (cdStatusPillEl) cdStatusPillEl.textContent = 'Fest Live!';
      if (cdTargetLabelEl) cdTargetLabelEl.textContent = 'Samyuktha Fest is underway at CSIR-IICT Hyderabad';
      if (countdownTimer) {
        clearInterval(countdownTimer);
        countdownTimer = null;
      }
    }
  }

  function startCountdownLoop() {
    updateCountdown();
    if (countdownTimer) clearInterval(countdownTimer);
    if (countdownTarget.targetMs > Date.now() && !document.hidden) {
      countdownTimer = setInterval(updateCountdown, 1000);
    }
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      if (countdownTimer) {
        clearInterval(countdownTimer);
        countdownTimer = null;
      }
    } else {
      startCountdownLoop();
    }
  });

  /* ---------- 14. Resize, Escape & Initial Hydration ---------- */
  var resizeTimer = null;
  window.addEventListener('resize', function () {
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      initCanvas();
      drawAmbientFrame();
      positionActiveBubble(getActiveNavBtn());
    }, 120);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeMobileMenu();
      closeSponsorModal();
    }
  });

  renderTimeline();
  renderSpeakers();
  renderRoutes();
  updateSpotlight(getSelectedRoute());
  renderSlide(0);
  startCarouselTimer();
  startCountdownLoop();

  var initialHash = window.location.hash.replace('#', '');
  if (views[initialHash]) {
    setView(initialHash);
  } else {
    positionActiveBubble(getActiveNavBtn());
  }
})();
