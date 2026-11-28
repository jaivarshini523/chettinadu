document.addEventListener("DOMContentLoaded", () => {

  // LOADING SCREEN
  const loader = document.getElementById("loader");

  window.addEventListener("load", () => {
    setTimeout(() => {
      loader.classList.add("hide");
    }, 700);
  });

  // MOBILE NAVIGATION
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    menuToggle.innerHTML = isOpen
      ? '<i class="fas fa-times"></i>'
      : '<i class="fas fa-bars"></i>';
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll("#navMenu a").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // SCROLL REVEAL
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }

  // FOOD CATEGORY FILTER
  const filterButtons = document.querySelectorAll(".filter-btn");
  const foodCards = document.querySelectorAll(".food-card");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {

      filterButtons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");

      const selectedCategory = button.dataset.filter;

      foodCards.forEach(card => {
        const category = card.dataset.category;

        if (
          selectedCategory === "all" ||
          category === selectedCategory
        ) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });

    });
  });

  // GALLERY LIGHTBOX
  const galleryItems = document.querySelectorAll(".gallery-item");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const closeLightbox = document.getElementById("closeLightbox");

  function openLightbox(image) {
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightbox.classList.add("show");
    document.body.style.overflow = "hidden";
    closeLightbox.focus();
  }

  function closeLightboxWindow() {
    lightbox.classList.remove("show");
    lightboxImage.src = "";
    document.body.style.overflow = "";
  }

  galleryItems.forEach(image => {
    image.addEventListener("click", () => {
      openLightbox(image);
    });
  });

  closeLightbox.addEventListener("click", closeLightboxWindow);

  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
      closeLightboxWindow();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeLightboxWindow();
    }
  });

  // CUSTOM MENU BUILDER
  const buildMenuButton = document.getElementById("buildMenu");
  const menuResult = document.getElementById("menuResult");

  buildMenuButton.addEventListener("click", () => {

    const eventType = document.getElementById("eventType").value;
    const menuType = document.getElementById("menuType").value;
    const guestCount = document.getElementById("guestCount").value;

    const selectedDishes = Array.from(
      document.querySelectorAll(".dish-options input:checked")
    ).map(item => item.value);

    if (!guestCount || Number(guestCount) < 1) {
      menuResult.textContent = "Please enter a valid guest count.";
      return;
    }

    if (selectedDishes.length === 0) {
      menuResult.textContent = "Please select at least one dish.";
      return;
    }

    const heading = document.createElement("h3");
    heading.textContent = "Your Custom Menu";

    const eventParagraph = document.createElement("p");
    eventParagraph.textContent = "Event: " + eventType;

    const typeParagraph = document.createElement("p");
    typeParagraph.textContent = "Food Preference: " + menuType;

    const guestParagraph = document.createElement("p");
    guestParagraph.textContent = "Guests: " + guestCount;

    const dishHeading = document.createElement("p");
    dishHeading.textContent = "Selected Dishes:";

    const dishList = document.createElement("ul");

    selectedDishes.forEach(dish => {
      const item = document.createElement("li");
      item.textContent = dish;
      dishList.appendChild(item);
    });

    menuResult.replaceChildren(
      heading,
      eventParagraph,
      typeParagraph,
      guestParagraph,
      dishHeading,
      dishList
    );

  });

  // BOOKING FORM VALIDATION AND WHATSAPP
  const bookingForm = document.getElementById("bookingForm");
  const formMessage = document.getElementById("formMessage");

  // Set minimum event date to today
  const dateInput = document.getElementById("date");
  const today = new Date();
  const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  ).toISOString().split("T")[0];

  dateInput.min = localToday;

  bookingForm.addEventListener("submit", event => {

    event.preventDefault();

    if (!bookingForm.checkValidity()) {
      bookingForm.reportValidity();
      return;
    }

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const eventType = document.getElementById("event").value;
    const eventDate = document.getElementById("date").value;
    const guests = document.getElementById("guests").value;
    const location = document.getElementById("location").value.trim();
    const preference = document.getElementById("preference").value;
    const requirements = document.getElementById("requirements").value.trim();

    if (!/^[0-9]{10}$/.test(phone)) {
      formMessage.textContent = "Please enter a valid 10-digit phone number.";
      return;
    }

    if (Number(guests) < 1) {
      formMessage.textContent = "Please enter a valid guest count.";
      return;
    }

    if (eventDate < localToday) {
      formMessage.textContent = "Please select a future event date.";
      return;
    }

    const message =
`Hello LAKSHMI CATERING!

I would like to enquire about catering.

Customer Name: ${name}
Phone: ${phone}
Email: ${email || "Not provided"}

Event Type: ${eventType}
Event Date: ${eventDate}
Number of Guests: ${guests}
Event Location: ${location}

Food Preference: ${preference}

Additional Requirements:
${requirements || "Not provided"}

Please share the catering details and quotation.

Thank you!`;

    const whatsappURL =
      "https://wa.me/919600630051?text=" +
      encodeURIComponent(message);

    formMessage.textContent =
      "Your enquiry is ready. Opening WhatsApp for you to review and send...";

    const whatsappWindow = window.open(whatsappURL, "_blank");

    if (whatsappWindow) {
      whatsappWindow.opener = null;
    } else {
      formMessage.textContent =
        "WhatsApp pop-up was blocked. Please allow pop-ups and submit the enquiry again.";
    }

  });

  // FLOATING PARTICLES
  const particles = document.getElementById("particles");

  for (let i = 0; i < 35; i++) {

    const particle = document.createElement("span");
    particle.className = "particle";

    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDuration =
      (5 + Math.random() * 9) + "s";

    particle.style.animationDelay =
      Math.random() * 8 + "s";

    particle.style.opacity = Math.random() * 0.7 + 0.2;

    const size = 2 + Math.random() * 4;
    particle.style.width = size + "px";
    particle.style.height = size + "px";

    particles.appendChild(particle);
  }

  // BACK TO TOP
  const backToTop = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {

    if (window.scrollY > 450) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }

  }, { passive: true });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  // IMAGE ERROR HANDLING
  document.querySelectorAll("img").forEach(image => {
    image.addEventListener("error", () => {
      image.classList.add("image-fallback");
      image.removeAttribute("src");
      image.alt = image.alt || "Lakshmi Catering image";
    }, { once: true });
  });

  // FOOTER YEAR
  document.getElementById("year").textContent =
    new Date().getFullYear();

});
``