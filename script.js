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
  const trayItems = Array.from(document.querySelectorAll(".mmt-tray-item"));
  const activeServiceBadge = document.getElementById("activeServiceBadge");
  const bookingForm = document.getElementById("mmtBookingForm");
  const pickupInput = document.getElementById("pickupInput");
  const rideSelect = document.getElementById("rideSelect");
  const rideSubLabel = document.getElementById("rideSubLabel");
  const dateInput = document.getElementById("dateInput");
  const dateSubLabel = document.getElementById("dateSubLabel");
  const peopleInput = document.getElementById("peopleInput");

  const widgetChips = Array.from(document.querySelectorAll("#widgetRideChips .mmt-chip"));
  const filterTabs = Array.from(document.querySelectorAll(".mmt-filter-tab"));
  const fleetGrid = document.getElementById("fleetGrid");

  const spotImg = document.getElementById("spotImg");
  const spotCategory = document.getElementById("spotCategory");
  const spotVehicle = document.getElementById("spotVehicle");
  const spotTitle = document.getElementById("spotTitle");
  const spotHeadline = document.getElementById("spotHeadline");
  const spotUseCases = document.getElementById("spotUseCases");
  const spotSelectBtn = document.getElementById("spotSelectBtn");
  const spotNextBtn = document.getElementById("spotNextBtn");
  const spotNextLabel = document.getElementById("spotNextLabel");

  const serviceCards = Array.from(document.querySelectorAll(".mmt-service-card"));

  let activeService = "Local rides";
  let activeRideId = "city-sedan";

  function setActiveService(serviceName) {
    activeService = serviceName;
    trayItems.forEach((item) => {
      const match = item.dataset.service === serviceName;
      item.classList.toggle("is-active", match);
      item.setAttribute("aria-selected", String(match));
    });
    if (activeServiceBadge) {
      activeServiceBadge.innerHTML = `Selected service: <strong>${serviceName}</strong>`;
    }
  }

  function renderFleetGrid() {
    fleetGrid.innerHTML = RIDES.map(
      (ride) => `
        <button
          type="button"
          class="mmt-car-card ${ride.id === activeRideId ? "is-active" : ""}"
          data-fleet-card="${ride.id}"
        >
          <div class="mmt-car-card__img">
            <img src="${ride.image}" alt="${ride.featuredVehicle} - ${ride.title}" loading="lazy" />
            <span class="mmt-car-card__cat">${ride.category}</span>
          </div>
          <div class="mmt-car-card__body">
            <span class="mmt-car-card__title">${ride.title}</span>
            <span class="mmt-car-card__model">Featured: ${ride.featuredVehicle}</span>
            <span class="mmt-car-card__tag">${ride.tagline}</span>
          </div>
        </button>
      `
    ).join("");

    fleetGrid.querySelectorAll("[data-fleet-card]").forEach((card) => {
      card.addEventListener("click", () => {
        setActiveRide(card.dataset.fleetCard);
      });
    });
  }

  function setActiveRide(rideId) {
    const ride = RIDES.find((r) => r.id === rideId) || RIDES[0];
    activeRideId = ride.id;

    // Sync select & helper text inside booking widget
    rideSelect.value = ride.selectValue;
    rideSubLabel.textContent = `${ride.category} · ${ride.tagline}`;

    // Sync chips, tabs, and grid highlight
    widgetChips.forEach((chip) => {
      chip.classList.toggle("is-active", chip.dataset.ride === ride.id);
    });
    filterTabs.forEach((tab) => {
      tab.classList.toggle("is-active", tab.dataset.rideTab === ride.id);
    });

    // Update spotlight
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
          <div class="mmt-usecase">
            <strong>${u.title}</strong>
            <p>${u.desc}</p>
          </div>
        `
      )
      .join("");

    renderFleetGrid();
  }

  // Service tray clicks
  trayItems.forEach((item) => {
    item.addEventListener("click", () => {
      setActiveService(item.dataset.service);
    });
  });

  // Quick chips in widget
  widgetChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      setActiveRide(chip.dataset.ride);
    });
  });

  // Select dropdown change syncs back to spotlight & grid
  rideSelect.addEventListener("change", () => {
    const matched = RIDES.find((r) => r.selectValue === rideSelect.value);
    if (matched) setActiveRide(matched.id);
  });

  // Date label polish
  dateInput.addEventListener("change", () => {
    if (dateInput.value) {
      const parsed = new Date(`${dateInput.value}T00:00:00`);
      dateSubLabel.textContent = parsed.toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric"
      });
    } else {
      dateSubLabel.textContent = "Select your journey date";
    }
  });

  // Fleet section filter tabs
  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      setActiveRide(tab.dataset.rideTab);
    });
  });

  // Spotlight Next Ride button
  spotNextBtn.addEventListener("click", () => {
    const current = RIDES.find((r) => r.id === activeRideId) || RIDES[0];
    setActiveRide(current.nextId);
  });

  // Spotlight Book on WhatsApp button
  spotSelectBtn.addEventListener("click", () => {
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

  // Services cards select service & jump to booking widget
  serviceCards.forEach((card) => {
    card.addEventListener("click", () => {
      const svc = card.dataset.serviceCard;
      setActiveService(svc);
      document.getElementById("home").scrollIntoView({ behavior: "smooth" });
      setTimeout(() => pickupInput.focus({ preventScroll: true }), 420);
    });
  });

  // Main MMT-style widget submit
  bookingForm.addEventListener("submit", (event) => {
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

  // Initial state
  setActiveService(activeService);
  setActiveRide(activeRideId);
});
