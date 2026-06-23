// ORBIX — interactive logic

const isFinePointer = window.matchMedia('(pointer: fine)').matches;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// cursor + trail
function initCursor() {
  if (!isFinePointer) return;
  const cursor = document.querySelector('.js-cursor');
  const trail = document.querySelector('.js-cursor-trail');
  let trailX = 0;
  let trailY = 0;

  document.addEventListener('mousemove', (e) => {
    cursor.classList.add('is-active');
    trail.classList.add('is-active');
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;
    trailX = e.clientX;
    trailY = e.clientY;
  });

  function animateTrail() {
    trail.style.left = `${trailX}px`;
    trail.style.top = `${trailY}px`;
    requestAnimationFrame(animateTrail);
  }
  animateTrail();
}

// scroll progress bar
function initScrollProgress() {
  const bar = document.querySelector('.js-scroll-progress');
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (scrolled / max) * 100 : 0;
    bar.style.width = `${pct}%`;
  });
}

// starfield canvas
function initStarfield() {
  const canvas = document.querySelector('.js-starfield');
  const ctx = canvas.getContext('2d');
  let stars = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const count = Math.floor((canvas.width * canvas.height) / 6000);
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.2 + 0.2,
      speed: Math.random() * 0.15 + 0.02,
      twinkle: Math.random() * Math.PI * 2,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#f5f0ff';
    stars.forEach((star) => {
      star.twinkle += 0.02;
      const alpha = 0.4 + Math.sin(star.twinkle) * 0.4;
      ctx.globalAlpha = Math.max(alpha, 0.1);
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fill();

      star.y += star.speed;
      if (star.y > canvas.height) {
        star.y = 0;
        star.x = Math.random() * canvas.width;
      }
    });
    ctx.globalAlpha = 1;
    if (!prefersReducedMotion) requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  draw();
}

// hero typewriter
function initTypewriter() {
  const el = document.querySelector('.js-typewriter');
  const phrase = 'EXPLORING THE UNKNOWN';
  let i = 0;

  function type() {
    if (i <= phrase.length) {
      el.textContent = phrase.slice(0, i);
      i++;
      setTimeout(type, 70);
    }
  }
  type();
}

// hero telemetry ticking readout
function initTelemetry() {
  const altEl = document.querySelector('.js-telemetry-alt');
  const velEl = document.querySelector('.js-telemetry-vel');
  let alt = 408.2;
  let vel = 7.66;

  setInterval(() => {
    alt += (Math.random() - 0.5) * 0.6;
    vel += (Math.random() - 0.5) * 0.05;
    altEl.textContent = `${alt.toFixed(1)} KM`;
    velEl.textContent = `${vel.toFixed(2)} KM/S`;
  }, 1200);
}

// animated stat counters, triggered on scroll into view
function initCounters() {
  const counters = document.querySelectorAll('.js-counter');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      let current = 0;
      const step = Math.ceil(target / 80);

      const tick = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(tick);
        }
        el.textContent = current.toLocaleString();
      }, 20);

      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach((el) => observer.observe(el));
}

// tilt effect on system cards
function initTiltCards() {
  if (!isFinePointer) return;
  const cards = document.querySelectorAll('.js-tilt-card');

  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y / rect.height) - 0.5) * -12;
      const rotateY = ((x / rect.width) - 0.5) * 12;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg)';
    });
  });
}

// mission gallery
function initGallery() {
  const missions = [
    { name: 'Kepler-9b', desc: 'A rust-toned outpost world, three orbits from its dwarf star.', image: 'https://d2pn8kiwq2w21t.cloudfront.net/original_images/jpegPIA22082.jpg' },
    { name: 'Proxima Outpost', desc: 'The closest crewed station beyond the solar system, lit by a red dwarf.', image: 'https://d2pn8kiwq2w21t.cloudfront.net/original_images/jpegPIA26601.jpg' },
    { name: 'Europa Station', desc: 'Built into the ice shell, listening for what moves under the surface.', image: 'https://d2pn8kiwq2w21t.cloudfront.net/original_images/jpegPIA21431.jpg' },
    { name: 'Olympus Relay', desc: 'A signal post on the highest ridge of a world twice the size of home.', image: 'https://d2pn8kiwq2w21t.cloudfront.net/original_images/jpegPIA01249.jpg' },
    { name: 'Titan Drydock', desc: 'A methane-lake harbor where deep-space ships are built and refuelled.', image: 'https://d2pn8kiwq2w21t.cloudfront.net/original_images/jpegPIA06227.jpg' },
    { name: 'Helios Watch', desc: 'A sun-facing observatory tracking flares before they reach the fleet.', image: 'https://d2pn8kiwq2w21t.cloudfront.net/original_images/jpegPIA01249.jpg' },
    { name: 'Vega Crossing', desc: 'A waypoint at the edge of mapped space, last stop before the dark.', image: 'https://d2pn8kiwq2w21t.cloudfront.net/original_images/jpegPIA21431.jpg' },
    { name: 'Borealis Deep', desc: 'An ice-moon listening post, silent except for what it overhears.', image: 'https://d2pn8kiwq2w21t.cloudfront.net/original_images/jpegPIA06227.jpg' },
  ];

  const planetEl = document.querySelector('.js-gallery-planet');
  const nameEl = document.querySelector('.js-gallery-name');
  const descEl = document.querySelector('.js-gallery-desc');
  const dotsWrap = document.querySelector('.js-gallery-dots');
  const prevBtn = document.querySelector('.js-gallery-prev');
  const nextBtn = document.querySelector('.js-gallery-next');

  let index = 0;

  missions.forEach((mission, i) => {
    const dot = document.createElement('span');
    dot.classList.add('gallery__dot');
    if (i === 0) dot.classList.add('is-active');
    dotsWrap.appendChild(dot);
  });

  const dots = document.querySelectorAll('.gallery__dot');

  function render() {
    const mission = missions[index];
    planetEl.src = mission.image;
    planetEl.alt = mission.name;
    nameEl.textContent = mission.name;
    descEl.textContent = mission.desc;
    dots.forEach((dot, i) => dot.classList.toggle('is-active', i === index));
  }

  prevBtn.addEventListener('click', () => {
    index = (index - 1 + missions.length) % missions.length;
    render();
  });

  nextBtn.addEventListener('click', () => {
    index = (index + 1) % missions.length;
    render();
  });

  render();
}

// dark / light theme toggle
function initThemeToggle() {
  const toggleBtn = document.querySelector('.js-theme-toggle');
  const icon = toggleBtn.querySelector('.nav__toggle-icon');
  const saved = localStorage.getItem('orbix-theme');

  if (saved === 'light') {
    document.body.classList.add('is-light-mode');
    icon.textContent = '☀️';
  }

  toggleBtn.addEventListener('click', () => {
    const isLight = document.body.classList.toggle('is-light-mode');
    icon.textContent = isLight ? '☀️' : '🌙';
    localStorage.setItem('orbix-theme', isLight ? 'light' : 'dark');
  });
}

// magnetic CTA button
function initMagneticButton() {
  if (!isFinePointer) return;
  const btn = document.querySelector('.js-magnetic-btn');
  const radius = 80;

  document.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < radius * 2) {
      const pull = 1 - dist / (radius * 2);
      btn.style.transform = `translate(${dx * pull * 0.3}px, ${dy * pull * 0.3}px)`;
    } else {
      btn.style.transform = 'translate(0, 0)';
    }
  });
}

// GSAP scroll storytelling
function initStoryScroll() {
  if (typeof gsap === 'undefined' || prefersReducedMotion) {
    document.querySelectorAll('.js-story-panel').forEach((panel) => {
      panel.style.opacity = 1;
      panel.style.transform = 'none';
    });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  const panels = document.querySelectorAll('.js-story-panel');

  panels.forEach((panel) => {
    gsap.to(panel, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: panel,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    });
  });

  window.addEventListener('load', () => ScrollTrigger.refresh());

  setTimeout(() => {
    panels.forEach((panel) => {
      if (parseFloat(getComputedStyle(panel).opacity) < 0.05) {
        gsap.to(panel, { opacity: 1, y: 0, duration: 0.5 });
      }
    });
  }, 2000);
}

// fade-up reveal for about section
function initReveal() {
  const items = document.querySelectorAll('.js-reveal');
  if (typeof gsap === 'undefined' || prefersReducedMotion) {
    items.forEach((item) => { item.style.opacity = 1; });
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  items.forEach((item) => {
    gsap.from(item, {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: { trigger: item, start: 'top 92%', toggleActions: 'play none none reverse' },
    });
  });

  window.addEventListener('load', () => ScrollTrigger.refresh());

  setTimeout(() => {
    items.forEach((item) => {
      if (parseFloat(getComputedStyle(item).opacity) < 0.05) {
        gsap.to(item, { opacity: 1, y: 0, duration: 0.5 });
      }
    });
  }, 2000);
}

// mission control dashboard: launch / scan / dock / reset
function initMissionControl() {
  const statusEl = document.querySelector('.js-control-status');
  const progressBar = document.querySelector('.js-control-progress-bar');
  const scanResultEl = document.querySelector('.js-control-scan-result');
  const launchBtn = document.querySelector('.js-control-launch');
  const scanBtn = document.querySelector('.js-control-scan');
  const dockBtn = document.querySelector('.js-control-dock');
  const resetBtn = document.querySelector('.js-control-reset');

  const scanFindings = [
    'Clear flight path ahead.',
    'Minor debris field, 4 KM off course.',
    'Solar flare risk: low.',
    'Signal anomaly detected at bearing 091.',
  ];

  let launchTimer = null;
  let isDocked = false;

  function setProgress(pct) {
    progressBar.style.width = `${pct}%`;
  }

  launchBtn.addEventListener('click', () => {
    clearInterval(launchTimer);
    statusEl.textContent = 'LAUNCHING';
    let progress = 0;
    setProgress(0);

    launchTimer = setInterval(() => {
      progress += 5;
      setProgress(progress);
      if (progress >= 100) {
        clearInterval(launchTimer);
        statusEl.textContent = 'IN ORBIT';
      }
    }, 150);
  });

  scanBtn.addEventListener('click', () => {
    scanResultEl.textContent = 'Scanning…';
    let scanPct = 0;

    const scanTimer = setInterval(() => {
      scanPct += 10;
      if (scanPct >= 100) {
        clearInterval(scanTimer);
        const result = scanFindings[Math.floor(Math.random() * scanFindings.length)];
        scanResultEl.textContent = result;
      } else {
        scanResultEl.textContent = `Scanning… ${scanPct}%`;
      }
    }, 120);
  });

  dockBtn.addEventListener('click', () => {
    isDocked = !isDocked;
    statusEl.textContent = isDocked ? 'DOCKED MODE' : 'FLIGHT MODE';
  });

  resetBtn.addEventListener('click', () => {
    clearInterval(launchTimer);
    isDocked = false;
    statusEl.textContent = 'STANDBY';
    scanResultEl.textContent = 'Awaiting scan input.';
    setProgress(0);
  });
}

// live telemetry dashboard gauges
function initTelemetryDashboard() {
  const altValue = document.querySelector('.js-gauge-altitude');
  const altBar = document.querySelector('.js-gauge-bar-altitude');
  const velValue = document.querySelector('.js-gauge-velocity');
  const velBar = document.querySelector('.js-gauge-bar-velocity');
  const fuelValue = document.querySelector('.js-gauge-fuel');
  const fuelBar = document.querySelector('.js-gauge-bar-fuel');
  const tempValue = document.querySelector('.js-gauge-temp');
  const tempBar = document.querySelector('.js-gauge-bar-temp');
  const signalValue = document.querySelector('.js-gauge-signal');
  const signalBar = document.querySelector('.js-gauge-bar-signal');

  let alt = 408;
  let vel = 7.66;
  let fuel = 88;
  let temp = -18;
  let signal = 94;

  setInterval(() => {
    alt += (Math.random() - 0.5) * 1.2;
    vel += (Math.random() - 0.5) * 0.04;
    fuel = Math.max(fuel - Math.random() * 0.08, 0);
    temp += (Math.random() - 0.5) * 0.6;
    signal = Math.min(Math.max(signal + (Math.random() - 0.5) * 2, 70), 99);

    altValue.textContent = `${alt.toFixed(0)} KM`;
    altBar.style.width = `${Math.min((alt / 600) * 100, 100)}%`;

    velValue.textContent = `${vel.toFixed(2)} KM/S`;
    velBar.style.width = `${Math.min((vel / 10) * 100, 100)}%`;

    fuelValue.textContent = `${fuel.toFixed(0)}%`;
    fuelBar.style.width = `${fuel}%`;

    tempValue.textContent = `${temp.toFixed(0)}°C`;
    tempBar.style.width = `${Math.min(Math.max((temp + 40) / 80 * 100, 5), 100)}%`;

    signalValue.textContent = `${signal.toFixed(0)}%`;
    signalBar.style.width = `${signal}%`;
  }, 1500);
}

// universe explorer
function initUniverseExplorer() {
  const planets = [
    { name: 'Mars', desc: 'The red, dust-blown neighbor — our first permanent foothold beyond Earth.', temp: '-63°C avg', distance: '225M KM', hab: 'Low', image: 'https://d2pn8kiwq2w21t.cloudfront.net/original_images/jpegPIA01249.jpg' },
    { name: 'Europa', desc: 'An ice-locked moon hiding a liquid ocean, and maybe more, beneath its shell.', temp: '-160°C avg', distance: '628M KM', hab: 'Unknown', image: 'https://d2pn8kiwq2w21t.cloudfront.net/original_images/jpegPIA21431.jpg' },
    { name: 'Titan', desc: 'A moon with weather — methane rivers, thick orange haze, and standing lakes.', temp: '-179°C avg', distance: '1.2B KM', hab: 'Low', image: 'https://d2pn8kiwq2w21t.cloudfront.net/original_images/jpegPIA06227.jpg' },
    { name: 'Kepler-9b', desc: 'A rust-toned outpost world, three orbits from its dwarf star.', temp: '-20°C avg', distance: '2,500 ly', hab: 'Moderate', image: 'https://d2pn8kiwq2w21t.cloudfront.net/original_images/jpegPIA22082.jpg' },
    { name: 'Proxima b', desc: 'The nearest known exoplanet, orbiting tight around a quiet red dwarf.', temp: '-39°C avg', distance: '4.2 ly', hab: 'Moderate', image: 'https://d2pn8kiwq2w21t.cloudfront.net/original_images/jpegPIA26601.jpg' },
  ];

  const planetVisual = document.querySelector('.js-universe-planet');
  const nameEl = document.querySelector('.js-universe-name');
  const descEl = document.querySelector('.js-universe-desc');
  const tempEl = document.querySelector('.js-universe-temp');
  const distanceEl = document.querySelector('.js-universe-distance');
  const habEl = document.querySelector('.js-universe-hab');
  const buttons = document.querySelectorAll('.js-universe-btn');

  function render(index) {
    const planet = planets[index];
    planetVisual.src = planet.image;
    planetVisual.alt = planet.name;
    nameEl.textContent = planet.name;
    descEl.textContent = planet.desc;
    tempEl.textContent = planet.temp;
    distanceEl.textContent = planet.distance;
    habEl.textContent = planet.hab;
    buttons.forEach((btn, i) => btn.classList.toggle('is-active', i === index));
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const index = parseInt(btn.dataset.planet, 10);
      render(index);
    });
  });
}

// discoveries expand/collapse
function initDiscoveries() {
  const cards = document.querySelectorAll('.js-discovery-card');
  cards.forEach((card) => {
    const toggle = card.querySelector('.js-discovery-toggle');
    toggle.addEventListener('click', () => {
      const isExpanded = card.classList.toggle('is-expanded');
      toggle.textContent = isExpanded ? 'Show less' : 'Read more';
    });
  });
}

// crew division side panel
function initCrewPanel() {
  const crewData = [
    { role: 'Commander', bio: 'Oversees mission-critical decisions and holds final authority during active flight phases. Eleven years of deep-space command experience.' },
    { role: 'Scientist', bio: 'Leads research priorities and analyzes every sample, signal, and anomaly the mission encounters.' },
    { role: 'Engineer', bio: 'Keeps propulsion, life support, and power systems running — and rebuilds them when something breaks light-years from home.' },
    { role: 'Navigator', bio: 'Plots the route through debris, gravity wells, and the unknown, replanning the path as conditions change.' },
  ];

  const cards = document.querySelectorAll('.js-crew-card');
  const roleEl = document.querySelector('.js-crew-panel-role');
  const bioEl = document.querySelector('.js-crew-panel-bio');

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      const index = parseInt(card.dataset.crew, 10);
      roleEl.textContent = crewData[index].role;
      bioEl.textContent = crewData[index].bio;
    });
  });
}

// fleet hangar
function initFleetHangar() {
  const ships = [
    { name: 'Explorer X1', speed: '42,000 KM/H', capacity: '4 crew', range: '12M KM', fuel: 'Ion plasma' },
    { name: 'Titan Runner', speed: '38,500 KM/H', capacity: '6 crew', range: '20M KM', fuel: 'Methane hybrid' },
    { name: 'Horizon Voyager', speed: '51,200 KM/H', capacity: '2 crew', range: '60M KM', fuel: 'Antimatter cell' },
    { name: 'Deep Space Carrier', speed: '29,800 KM/H', capacity: '18 crew', range: '4M KM', fuel: 'Fusion core' },
  ];

  const buttons = document.querySelectorAll('.js-fleet-btn');
  const nameEl = document.querySelector('.js-fleet-name');
  const speedEl = document.querySelector('.js-fleet-speed');
  const capacityEl = document.querySelector('.js-fleet-capacity');
  const rangeEl = document.querySelector('.js-fleet-range');
  const fuelEl = document.querySelector('.js-fleet-fuel');

  function render(index) {
    const ship = ships[index];
    nameEl.textContent = ship.name;
    speedEl.textContent = ship.speed;
    capacityEl.textContent = ship.capacity;
    rangeEl.textContent = ship.range;
    fuelEl.textContent = ship.fuel;
    buttons.forEach((btn, i) => btn.classList.toggle('is-active', i === index));
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const index = parseInt(btn.dataset.ship, 10);
      render(index);
    });
  });
}

// AI core diagnostics
function initAICore() {
  const btn = document.querySelector('.js-ai-diagnostics');
  const threatEl = document.querySelector('.js-ai-threat');
  const navEl = document.querySelector('.js-ai-nav');
  const routeEl = document.querySelector('.js-ai-route');
  const decisionsEl = document.querySelector('.js-ai-decisions');
  const network = document.querySelector('.js-ai-network');

  const threatStates = ['Nominal', 'Low risk', 'Monitoring', 'Nominal'];
  const navStates = ['Locked', 'Recalculating', 'Locked'];

  btn.addEventListener('click', () => {
    network.classList.add('is-active');
    threatEl.textContent = threatStates[Math.floor(Math.random() * threatStates.length)];
    navEl.textContent = navStates[Math.floor(Math.random() * navStates.length)];
    routeEl.textContent = `${(96 + Math.random() * 3.5).toFixed(1)}%`;
    decisionsEl.textContent = `${Math.floor(1100 + Math.random() * 300)} today`;

    setTimeout(() => network.classList.remove('is-active'), 1000);
  });
}

// recruitment form
function initRecruitForm() {
  const form = document.querySelector('.js-recruit-form');
  const nameInput = document.querySelector('.js-recruit-name');
  const roleInput = document.querySelector('.js-recruit-role');
  const confirmation = document.querySelector('.js-recruit-confirmation');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const role = roleInput.value;

    if (!name) {
      confirmation.textContent = 'Please enter a name to apply.';
      return;
    }

    confirmation.textContent = `Welcome ${role} ${name}. Application accepted.`;
    form.reset();
  });
}

// solar system planet captions
function initPlanetCaptions() {
  const buttons = document.querySelectorAll('.js-planet-btn');
  const nameEl = document.querySelector('.js-planet-name');
  const factEl = document.querySelector('.js-planet-fact');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      nameEl.textContent = btn.dataset.name;
      factEl.textContent = btn.dataset.fact;
    });
  });
}

function init() {
  initCursor();
  initScrollProgress();
  initStarfield();
  initTypewriter();
  initTelemetry();
  initCounters();
  initTiltCards();
  initGallery();
  initThemeToggle();
  initMagneticButton();
  initStoryScroll();
  initReveal();
  initMissionControl();
  initTelemetryDashboard();
  initUniverseExplorer();
  initDiscoveries();
  initCrewPanel();
  initFleetHangar();
  initAICore();
  initRecruitForm();
  initPlanetCaptions();
}

document.addEventListener('DOMContentLoaded', init);
