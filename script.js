const WHATSAPP_NUMBER = "917992214102";

const RIDES = [
  {
    id: "city-sedan",
    category: "SEDAN",
    title: "City Sedan",
    featuredVehicle: "Dzire",
    selectValue: "City Sedan (Dzire)",
    headline: "A meeting across town?",
    subcopy: "Get from your doorstep to your next appointment.",
    paint: "#FFFFFF",
    paintShade: "#DCE6F2",
    bodyStyle: "sedan",
    useCases: [
      {
        title: "City errands",
        desc: "Combine a bank visit, a pickup and a stop at the shops."
      },
      {
        title: "Station runs",
        desc: "Head straight to your train with a light bag or two."
      },
      {
        title: "Work trips",
        desc: "Plan pickups around your meetings across Patna."
      }
    ],
    nextId: "family",
    nextLabel: "Family"
  },
  {
    id: "family",
    category: "COMPACT MPV",
    title: "Family",
    featuredVehicle: "Ertiga",
    selectValue: "Family (Ertiga)",
    headline: "Bring everyone along.",
    subcopy: "Make the journey part of your family day out.",
    paint: "#F4D996",
    paintShade: "#DFBD6C",
    bodyStyle: "mpv-compact",
    useCases: [
      {
        title: "Family visits",
        desc: "Pick up a relative on the way and arrive together."
      },
      {
        title: "Days out",
        desc: "Plan a museum visit, lunch and a ride back home."
      },
      {
        title: "Airport pickups",
        desc: "Meet the family at arrivals and travel home together."
      }
    ],
    nextId: "xl",
    nextLabel: "XL"
  },
  {
    id: "xl",
    category: "LARGE MPV",
    title: "XL",
    featuredVehicle: "Innova",
    selectValue: "XL (Innova)",
    headline: "One trip, one team.",
    subcopy: "Keep your group together from the first stop to the last.",
    paint: "#B9DBDB",
    paintShade: "#94C2C2",
    bodyStyle: "mpv-large",
    useCases: [
      {
        title: "Team travel",
        desc: "Start the day together and review the plan on the way."
      },
      {
        title: "Multi-stop routes",
        desc: "Link visits to several towns in one itinerary."
      },
      {
        title: "Weekend breaks",
        desc: "Take friends along for a day in Rajgir or Nalanda."
      }
    ],
    nextId: "prime-xl",
    nextLabel: "Prime XL"
  },
  {
    id: "prime-xl",
    category: "PREMIUM MPV",
    title: "Prime XL",
    featuredVehicle: "Innova Crysta",
    selectValue: "Prime XL (Innova Crysta)",
    headline: "Settle in for the ride.",
    subcopy: "Choose a spacious cabin for a full day on the road.",
    paint: "#C7D6F2",
    paintShade: "#9EB6E3",
    bodyStyle: "mpv-prime",
    useCases: [
      {
        title: "Long journeys",
        desc: "Make time for conversation between towns."
      },
      {
        title: "Guest pickups",
        desc: "Welcome visiting colleagues with a planned pickup."
      },
      {
        title: "Family holidays",
        desc: "Plan a relaxed road trip with breaks along the way."
      }
    ],
    nextId: "prime-suv",
    nextLabel: "Prime SUV"
  },
  {
    id: "prime-suv",
    category: "SUV",
    title: "Prime SUV",
    featuredVehicle: "Fortuner",
    selectValue: "Prime SUV (Fortuner)",
    headline: "Enjoy a wider view.",
    subcopy: "Take in the scenery from a higher seating position.",
    paint: "#9AB1CB",
    paintShade: "#7592B3",
    bodyStyle: "suv",
    useCases: [
      {
        title: "Scenic drives",
        desc: "Plan a countryside detour on your way out of Patna."
      },
      {
        title: "Special occasions",
        desc: "Arrive together for a celebration with family or friends."
      },
      {
        title: "Outstation visits",
        desc: "Choose a high-riding SUV for your next district visit."
      }
    ],
    nextId: "city-sedan",
    nextLabel: "City Sedan"
  }
];

function createVehicleSvg(ride, withSunBackdrop = true) {
  const isSedan = ride.bodyStyle === "sedan";
  const isSuv = ride.bodyStyle === "suv";
  const uid = `${ride.id}-${withSunBackdrop ? "full" : "thumb"}`;

  const bodyPath = isSedan
    ? "M44 138C44 126 52 115 66 112L104 104L132 76C138 70 146 67 156 67H236C248 67 258 72 266 80L292 104L312 109C321 112 327 119 327 129V142C327 147 323 151 318 151H54C48 151 44 146 44 138Z"
    : isSuv
      ? "M42 134C42 118 50 106 66 102L98 95L120 62C125 56 133 53 144 53H268C279 53 287 58 292 67L308 98L318 103C325 107 328 114 328 125V138C328 144 323 148 317 148H53C47 148 42 142 42 134Z"
      : "M46 138C46 123 53 111 67 107L99 100L122 68C127 62 135 59 145 59H264C275 59 283 64 288 73L304 102L315 107C322 110 326 117 326 127V141C326 146 322 150 317 150H56C50 150 46 145 46 138Z";

  const windowsMarkup = isSedan
    ? `
      <path d="M114 104L138 80C142 76 147 74 154 74H186V104H114Z" fill="#0B1F3A" />
      <path d="M194 74H234C242 74 249 77 255 83L276 104H194V74Z" fill="#0B1F3A" />
    `
    : `
      <path d="M108 100L128 73C132 68 137 66 145 66H172V100H108Z" fill="#0B1F3A" />
      <rect x="180" y="66" width="46" height="34" rx="2" fill="#0B1F3A" />
      <path d="M234 66H263C270 66 276 69 280 76L293 100H234V66Z" fill="#0B1F3A" />
    `;

  const roofRail = isSuv
    ? `<path d="M142 52H266" stroke="#0B1F3A" stroke-width="4" stroke-linecap="round" />`
    : "";

  const wheelY = isSuv ? 148 : 150;
  const sunMarkup = withSunBackdrop
    ? `
      <circle cx="212" cy="96" r="76" fill="url(#sun-${uid})" />
      <line x1="26" y1="173" x2="344" y2="173" stroke="#0B1F3A" stroke-opacity="0.28" stroke-width="2.5" stroke-linecap="round" />
      <ellipse cx="186" cy="172" rx="134" ry="7" fill="#0B1F3A" fill-opacity="0.12" />
    `
    : "";

  return `
    <svg viewBox="0 0 368 192" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sun-${uid}" x1="212" y1="20" x2="212" y2="172" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FFD472" />
          <stop offset="100%" stop-color="#F2AD37" />
        </linearGradient>
        <linearGradient id="paint-${uid}" x1="46" y1="60" x2="326" y2="150" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="${ride.paint}" />
          <stop offset="100%" stop-color="${ride.paintShade}" />
        </linearGradient>
      </defs>
      ${sunMarkup}
      ${roofRail}
      <path d="${bodyPath}" fill="url(#paint-${uid})" stroke="#0B1F3A" stroke-width="2.5" />
      ${windowsMarkup}
      <line x1="72" y1="120" x2="300" y2="120" stroke="#0B1F3A" stroke-opacity="0.18" stroke-width="1.6" />
      <rect x="160" y="112" width="13" height="3.5" rx="1.75" fill="#0B1F3A" fill-opacity="0.65" />
      <rect x="224" y="112" width="13" height="3.5" rx="1.75" fill="#0B1F3A" fill-opacity="0.65" />
      <path d="M46 122H59V132H45V122Z" fill="#FFD16B" />
      <path d="M314 117H326V128H315C314 128 313 127 313 125V119C313 118 313.5 117 314 117Z" fill="#E35D4F" />
      <circle cx="96" cy="${wheelY}" r="22" fill="#0B1F3A" />
      <circle cx="96" cy="${wheelY}" r="11" fill="#EAF2FA" />
      <circle cx="96" cy="${wheelY}" r="4.2" fill="#0B1F3A" />
      <circle cx="272" cy="${wheelY}" r="22" fill="#0B1F3A" />
      <circle cx="272" cy="${wheelY}" r="11" fill="#EAF2FA" />
      <circle cx="272" cy="${wheelY}" r="4.2" fill="#0B1F3A" />
    </svg>
  `;
}

function buildWhatsAppUrl({ pickup, date, people, choice }) {
  const lines = [
    "Hello Kanchan Tour and Travels,",
    choice ? `I would like to enquire about: ${choice}.` : "I would like to enquire about a ride in Patna."
  ];
  if (pickup) lines.push(`Pickup point: ${pickup}`);
  if (date) lines.push(`Travel date: ${date}`);
  if (people) lines.push(`Number of people: ${people}`);

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

document.addEventListener("DOMContentLoaded", () => {
  const rideButtons = Array.from(document.querySelectorAll(".ride-row"));
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const rideSpotlight = document.getElementById("rideDetailPanel");
  const rideCategoryLabel = document.getElementById("rideCategoryLabel");
  const rideTitle = document.getElementById("rideTitle");
  const rideFeaturedVehicle = document.getElementById("rideFeaturedVehicle");
  const rideVehicleArt = document.getElementById("rideVehicleArt");
  const rideHeadline = document.getElementById("rideHeadline");
  const rideSubcopy = document.getElementById("rideSubcopy");
  const rideUseCases = document.getElementById("rideUseCases");
  const rideEnquireBtn = document.getElementById("rideEnquireBtn");
  const nextRideBtn = document.getElementById("nextRideBtn");
  const nextRideLabel = document.getElementById("nextRideLabel");
  const allRidesBtn = document.getElementById("allRidesBtn");

  const serviceCards = Array.from(document.querySelectorAll(".service-card"));
  const tripForm = document.getElementById("whatsappTripForm");
  const pickupInput = document.getElementById("pickupInput");
  const dateInput = document.getElementById("dateInput");
  const peopleInput = document.getElementById("peopleInput");
  const rideServiceSelect = document.getElementById("rideServiceSelect");
  const scrollProgressBar = document.getElementById("scrollProgressBar");

  let activeRideId = "city-sedan";

  // Populate small thumbnails in the 5-row ride selector
  document.querySelectorAll("[data-thumb]").forEach((slot) => {
    const ride = RIDES.find((r) => r.id === slot.dataset.thumb);
    if (ride) {
      slot.innerHTML = createVehicleSvg(ride, false);
    }
  });

  function setActiveNav(navKey) {
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.nav === navKey);
    });
  }

  function renderRide(rideId, animate = true) {
    const ride = RIDES.find((r) => r.id === rideId) || RIDES[0];
    activeRideId = ride.id;

    rideButtons.forEach((btn) => {
      const active = btn.dataset.ride === ride.id;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    if (animate) {
      rideSpotlight.classList.remove("is-switching");
      void rideSpotlight.offsetWidth;
      rideSpotlight.classList.add("is-switching");
    }

    rideCategoryLabel.textContent = ride.category;
    rideTitle.textContent = ride.title;
    rideFeaturedVehicle.textContent = ride.featuredVehicle;
    rideVehicleArt.innerHTML = createVehicleSvg(ride, true);
    rideHeadline.textContent = ride.headline;
    rideSubcopy.textContent = ride.subcopy;
    nextRideLabel.textContent = ride.nextLabel;

    rideUseCases.innerHTML = ride.useCases
      .map(
        (item) => `
          <div class="use-case-card">
            <span class="use-case-dot" aria-hidden="true"></span>
            <div>
              <strong class="use-case-title">${item.title}</strong>
              <p class="use-case-desc">${item.desc}</p>
            </div>
          </div>
        `
      )
      .join("");

    const btnLabel = rideEnquireBtn.querySelector("span");
    if (btnLabel) {
      btnLabel.textContent = `Enquire for ${ride.title}`;
    }

    if (rideServiceSelect) {
      rideServiceSelect.value = ride.selectValue;
    }
  }

  // Ride selector clicks
  rideButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      renderRide(btn.dataset.ride, true);
      setActiveNav(btn.dataset.ride);
      rideSpotlight.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });

  // Top nav links (Home, Our Services, and 5 ride tabs)
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const rideKey = link.dataset.rideTrigger;
      if (rideKey) {
        renderRide(rideKey, true);
      }
      setActiveNav(link.dataset.nav);
    });
  });

  // Next ride button inside spotlight
  nextRideBtn.addEventListener("click", () => {
    const current = RIDES.find((r) => r.id === activeRideId) || RIDES[0];
    renderRide(current.nextId, true);
    setActiveNav(current.nextId);
  });

  // "All rides" button scrolls to top of fleet selector
  allRidesBtn.addEventListener("click", (event) => {
    event.preventDefault();
    document.getElementById("fleet").scrollIntoView({ behavior: "smooth" });
  });

  // Ride spotlight "Enquire" scrolls to trip planner with ride pre-selected
  rideEnquireBtn.addEventListener("click", (event) => {
    event.preventDefault();
    const current = RIDES.find((r) => r.id === activeRideId) || RIDES[0];
    rideServiceSelect.value = current.selectValue;
    document.getElementById("plan-trip").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => pickupInput.focus({ preventScroll: true }), 420);
  });

  // Services cards pre-fill the planner & scroll to WhatsApp enquiry
  serviceCards.forEach((card) => {
    card.addEventListener("click", () => {
      const service = card.dataset.service;
      if (service && rideServiceSelect) {
        rideServiceSelect.value = service;
      }
      document.getElementById("plan-trip").scrollIntoView({ behavior: "smooth" });
      setTimeout(() => pickupInput.focus({ preventScroll: true }), 420);
    });
  });

  // WhatsApp trip enquiry submit
  tripForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const url = buildWhatsAppUrl({
      pickup: pickupInput.value.trim(),
      date: dateInput.value,
      people: peopleInput.value.trim(),
      choice: rideServiceSelect.value
    });
    window.open(url, "_blank", "noopener,noreferrer");
  });

  // Scroll progress bar & scroll-based active nav for Home / Services
  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    scrollProgressBar.style.width = `${pct}%`;
  }

  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  updateScrollProgress();

  // Scroll reveal observer
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealItems.forEach((el) => revealObserver.observe(el));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.dataset.section;
          if (id === "home") setActiveNav("home");
          else if (id === "services") setActiveNav("services");
          else if (id === "fleet") setActiveNav(activeRideId);
        });
      },
      { threshold: 0, rootMargin: "-35% 0px -55% 0px" }
    );
    document.querySelectorAll("[data-section]").forEach((sec) => sectionObserver.observe(sec));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  // Initial render
  renderRide(activeRideId, false);
});
