const WHATSAPP_NUMBER = "917992214102";

const RIDES = [
  {
    id: "city-sedan",
    category: "SEDAN",
    title: "City Sedan",
    featuredVehicle: "Dzire",
    selectValue: "City Sedan (Dzire)",
    tagline: "Quick trips across town",
    headline: "A meeting across town?",
    subcopy: "Get from your doorstep to your next appointment.",
    image: "assets/car-dzire.jpg",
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
    tagline: "Everyday family outings",
    headline: "Bring everyone along.",
    subcopy: "Make the journey part of your family day out.",
    image: "assets/car-ertiga.jpg",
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
    tagline: "Group trips and longer routes",
    headline: "One trip, one team.",
    subcopy: "Keep your group together from the first stop to the last.",
    image: "assets/car-innova.jpg",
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
    tagline: "Extra comfort on long drives",
    headline: "Settle in for the ride.",
    subcopy: "Choose a spacious cabin for a full day on the road.",
    image: "assets/car-crysta.jpg",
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
    tagline: "A higher view of the road",
    headline: "Enjoy a wider view.",
    subcopy: "Take in the scenery from a higher seating position.",
    image: "assets/car-fortuner.jpg",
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

function buildWhatsAppUrl({ service, ride, pickup, date, people }) {
  const lines = [
    "Hello Kanchan Tour and Travels,",
    `Service: ${service || "Cab Enquiry"}`,
    `Ride: ${ride || "City Sedan (Dzire)"}`
  ];
  if (pickup) lines.push(`Pickup point: ${pickup}`);
  if (date) lines.push(`Travel date: ${date}`);
  if (people) lines.push(`Number of people: ${people}`);

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("top");
  const navLinks = Array.from(document.querySelectorAll(".lux-nav__link"));
  const scrollProgressBar = document.getElementById("scrollProgressBar");

  const conciergeForm = document.getElementById("conciergeForm");
  const servicePills = Array.from(document.querySelectorAll(".lux-svc-pill"));
  const pickupInput = document.getElementById("pickupInput");
  const dateInput = document.getElementById("dateInput");
  const peopleInput = document.getElementById("peopleInput");
  const rideSelect = document.getElementById("rideSelect");
  const jumpRidePills = Array.from(document.querySelectorAll("[data-jump-ride]"));

  const tierItems = Array.from(document.querySelectorAll(".lux-tier-item"));
  const fleetGallery = document.getElementById("fleetGallery");
  const rideSpotlight = document.getElementById("rideSpotlight");
  const spotImg = document.getElementById("spotImg");
  const spotCategory = document.getElementById("spotCategory");
  const spotVehicle = document.getElementById("spotVehicle");
  const spotTitle = document.getElementById("spotTitle");
  const spotHeadline = document.getElementById("spotHeadline");
  const spotUseCases = document.getElementById("spotUseCases");
  const spotNextBtn = document.getElementById("spotNextBtn");
  const spotNextLabel = document.getElementById("spotNextLabel");
  const spotEnquireBtn = document.getElementById("spotEnquireBtn");

  const serviceCards = Array.from(document.querySelectorAll(".lux-service-card"));

  let activeService = "Local rides";
  let activeRideId = "city-sedan";

  function setActiveService(serviceName) {
    activeService = serviceName;
    servicePills.forEach((pill) => {
      const active = pill.dataset.service === serviceName;
      pill.classList.toggle("is-active", active);
      pill.setAttribute("aria-selected", String(active));
    });
  }

  function renderGallery() {
    fleetGallery.innerHTML = RIDES.map(
      (ride) => `
        <button
          type="button"
          class="lux-gallery-card ${ride.id === activeRideId ? "is-active" : ""}"
          data-gallery-ride="${ride.id}"
        >
          <div class="lux-gallery-card__img">
            <img src="${ride.image}" alt="${ride.featuredVehicle} - ${ride.title}" loading="lazy" />
          </div>
          <div class="lux-gallery-card__body">
            <span class="lux-gallery-card__cat">${ride.category}</span>
            <strong class="lux-gallery-card__name">${ride.title}</strong>
            <span class="lux-gallery-card__model">${ride.featuredVehicle}</span>
          </div>
        </button>
      `
    ).join("");

    fleetGallery.querySelectorAll("[data-gallery-ride]").forEach((card) => {
      card.addEventListener("click", () => {
        setActiveRide(card.dataset.galleryRide, true);
      });
    });
  }

  function setActiveRide(rideId, animate = true) {
    const ride = RIDES.find((r) => r.id === rideId) || RIDES[0];
    activeRideId = ride.id;

    if (rideSelect) {
      rideSelect.value = ride.selectValue;
    }

    tierItems.forEach((item) => {
      const active = item.dataset.ride === ride.id;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-selected", String(active));
    });

    if (animate) {
      rideSpotlight.classList.remove("is-switching");
      void rideSpotlight.offsetWidth;
      rideSpotlight.classList.add("is-switching");
    }

    spotImg.src = ride.image;
    spotImg.alt = `${ride.featuredVehicle} — ${ride.title}`;
    spotCategory.textContent = ride.category;
    spotVehicle.textContent = ride.featuredVehicle;
    spotTitle.textContent = ride.title;
    spotHeadline.innerHTML = `${ride.headline} <span>${ride.subcopy}</span>`;
    spotNextLabel.textContent = ride.nextLabel;

    spotUseCases.innerHTML = ride.useCases
      .map(
        (u) => `
          <div class="lux-usecase">
            <strong>${u.title}</strong>
            <p>${u.desc}</p>
          </div>
        `
      )
      .join("");

    renderGallery();
  }

  // Service pill interactions
  servicePills.forEach((pill) => {
    pill.addEventListener("click", () => {
      setActiveService(pill.dataset.service);
    });
  });

  // Hero quick-jump fleet pills
  jumpRidePills.forEach((pill) => {
    pill.addEventListener("click", () => {
      setActiveRide(pill.dataset.jumpRide, true);
      document.getElementById("fleet").scrollIntoView({ behavior: "smooth" });
    });
  });

  // Tier rail interactions
  tierItems.forEach((item) => {
    item.addEventListener("click", () => {
      setActiveRide(item.dataset.ride, true);
    });
  });

  // Select change in concierge card syncs fleet spotlight
  rideSelect.addEventListener("change", () => {
    const matched = RIDES.find((r) => r.selectValue === rideSelect.value);
    if (matched) setActiveRide(matched.id, true);
  });

  // Spotlight Next Ride
  spotNextBtn.addEventListener("click", () => {
    const current = RIDES.find((r) => r.id === activeRideId) || RIDES[0];
    setActiveRide(current.nextId, true);
  });

  // Spotlight Enquire directly on WhatsApp
  spotEnquireBtn.addEventListener("click", () => {
    const current = RIDES.find((r) => r.id === activeRideId) || RIDES[0];
    const url = buildWhatsAppUrl({
      service: activeService,
      ride: current.selectValue,
      pickup: pickupInput.value.trim(),
      date: dateInput.value,
      people: peopleInput.value.trim()
    });
    window.open(url, "_blank", "noopener,noreferrer");
  });

  // Services grid cards pre-select & scroll smoothly to concierge form
  serviceCards.forEach((card) => {
    card.addEventListener("click", () => {
      setActiveService(card.dataset.serviceCard);
      document.getElementById("home").scrollIntoView({ behavior: "smooth" });
      setTimeout(() => pickupInput.focus({ preventScroll: true }), 420);
    });
  });

  // Concierge form submit -> WhatsApp
  conciergeForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const url = buildWhatsAppUrl({
      service: activeService,
      ride: rideSelect.value,
      pickup: pickupInput.value.trim(),
      date: dateInput.value,
      people: peopleInput.value.trim()
    });
    window.open(url, "_blank", "noopener,noreferrer");
  });

  // Mouse-follow subtle champagne glow on glass cards
  document.querySelectorAll(".glow-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--mx", `${x}%`);
      card.style.setProperty("--my", `${y}%`);
    });
  });

  // Scroll header state & progress bar
  function handleScroll() {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 28);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0;
    scrollProgressBar.style.width = `${pct}%`;
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Reveal & Section Active Nav Observer
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    reveals.forEach((el) => revealObs.observe(el));

    const secObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.dataset.section;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.dataset.nav === id);
          });
        });
      },
      { threshold: 0, rootMargin: "-35% 0px -55% 0px" }
    );
    document.querySelectorAll("[data-section]").forEach((s) => secObs.observe(s));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // Init
  setActiveService(activeService);
  setActiveRide(activeRideId, false);
});
