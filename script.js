"use strict";

// The project uses one small JavaScript file for every page.
// Each function below handles one area of the website so it is
// easier to find, test, and change later.

const pages = [
  ["home", "Home", "index.html"],
  ["about", "About", "about.html"],
  ["activities", "Activities", "activities.html"],
  ["gallery", "Gallery", "gallery.html"],
  ["music", "Music", "music.html"],
  ["events", "Events", "events.html"],
  ["recipes", "Recipes", "recipes.html"],
  ["blog", "Blog", "blog.html"],
  ["contact", "Contact", "contact.html"],
  ["faq", "FAQ", "faq.html"]
];

function buildSiteChrome() {
  // Navigation and footer are added here instead of repeated on every page.
  const activePage = document.body.dataset.page;
  const nav = document.querySelector(".primary-nav");
  const footer = document.querySelector(".footer-mount");
  if (!nav || !footer) return;

  pages.forEach(([key, title, href]) => {
    const link = document.createElement("a");
    link.href = href;
    link.textContent = title;
    if (key === activePage) {
      link.setAttribute("aria-current", "page");
    }
    nav.append(link);
  });

  const top = document.createElement("div");
  top.className = "footer-top";
  const brandArea = document.createElement("div");
  const brand = document.createElement("a");
  brand.className = "brand footer-brand";
  brand.href = "index.html";
  brand.setAttribute("aria-label", "Evergreen and Ember home");
  brand.innerHTML = '<span class="brand-mark" aria-hidden="true">✳</span><span>evergreen <i>&</i> ember</span>';
  const blurb = document.createElement("p");
  blurb.className = "footer-blurb";
  blurb.textContent = "A little inspiration for a softer, more meaningful holiday season.";
  brandArea.append(brand, blurb);

  const links = document.createElement("nav");
  links.className = "footer-links";
  links.setAttribute("aria-label", "Footer navigation");
  pages.forEach(([key, title, href]) => {
    const link = document.createElement("a");
    link.href = href;
    link.textContent = title;
    if (key === activePage) link.setAttribute("aria-current", "page");
    links.append(link);
  });
  top.append(brandArea, links);

  const bottom = document.createElement("div");
  bottom.className = "footer-bottom";
  const copyright = document.createElement("p");
  copyright.textContent = `© ${new Date().getFullYear()} Evergreen & Ember. Made for gathering.`;
  const note = document.createElement("p");
  note.textContent = "Take what you need. Leave a little kindness.";
  bottom.append(copyright, note);
  footer.append(top, bottom);
}

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.append(toast);
  }
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toast.hidden = true;
  }, 3000);
}

function setupMobileNavigation() {
  // Open and close the menu on small screens.
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.querySelector(".menu-icon").textContent = isOpen ? "☰" : "×";
    toggle.querySelector(".sr-only").textContent = isOpen ? "Open navigation" : "Close navigation";
    nav.classList.toggle("is-open", !isOpen);
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.querySelector(".menu-icon").textContent = "☰";
      toggle.querySelector(".sr-only").textContent = "Open navigation";
      nav.classList.remove("is-open");
    }
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 850) {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.querySelector(".menu-icon").textContent = "☰";
      toggle.querySelector(".sr-only").textContent = "Open navigation";
    }
  });
}

function setupCountdown() {
  // Find the next 25 December and refresh the four countdown numbers.
  const countdown = document.querySelector("[data-countdown]");
  if (!countdown) return;
  const fields = {
    days: countdown.querySelector("[data-days]"),
    hours: countdown.querySelector("[data-hours]"),
    minutes: countdown.querySelector("[data-minutes]"),
    seconds: countdown.querySelector("[data-seconds]")
  };

  const update = () => {
    const now = new Date();
    let year = now.getFullYear();
    let christmas = new Date(year, 11, 25);
    if (now >= christmas) {
      year += 1;
      christmas = new Date(year, 11, 25);
    }
    let remaining = Math.max(0, christmas.getTime() - now.getTime());
    const days = Math.floor(remaining / 86400000);
    remaining %= 86400000;
    const hours = Math.floor(remaining / 3600000);
    remaining %= 3600000;
    const minutes = Math.floor(remaining / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    fields.days.textContent = String(days);
    fields.hours.textContent = String(hours).padStart(2, "0");
    fields.minutes.textContent = String(minutes).padStart(2, "0");
    fields.seconds.textContent = String(seconds).padStart(2, "0");
  };
  update();
  window.setInterval(update, 1000);
}

function setupActivityPlanner() {
  // Let visitors keep a temporary list of the activities they choose.
  const buttons = document.querySelectorAll("[data-activity]");
  const output = document.querySelector("[data-plans]");
  if (!buttons.length || !output) return;
  const selected = new Set();
  const update = () => {
    output.replaceChildren();
    if (!selected.size) {
      output.textContent = "Your plans will appear here as you add activities.";
      return;
    }
    const title = document.createElement("strong");
    title.textContent = "Your festive plans: ";
    output.append(title, document.createTextNode([...selected].join(" · ")));
  };
  buttons.forEach((button) => {
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      const activity = button.dataset.activity;
      const adding = !selected.has(activity);
      if (adding) selected.add(activity);
      else selected.delete(activity);
      button.classList.toggle("is-added", adding);
      button.setAttribute("aria-pressed", String(adding));
      button.innerHTML = adding
        ? 'Added to my plans <span aria-hidden="true">✓</span>'
        : 'Add to my plans <span aria-hidden="true">＋</span>';
      update();
      showToast(adding ? `${activity} added to your plans.` : `${activity} removed from your plans.`);
    });
  });
}

function setupGallery() {
  // The native dialog element provides the image preview window.
  const dialog = document.querySelector(".lightbox");
  if (!dialog) return;
  const items = [...document.querySelectorAll("[data-lightbox]")];
  const image = dialog.querySelector(".lightbox-image");
  const caption = dialog.querySelector(".lightbox-caption");
  let index = 0;
  let returnFocus = null;

  const showImage = (nextIndex) => {
    index = (nextIndex + items.length) % items.length;
    const button = items[index];
    const thumbnail = button.querySelector("img");
    image.src = thumbnail.currentSrc || thumbnail.src;
    image.alt = thumbnail.alt;
    caption.textContent = button.querySelector("span i")?.textContent || thumbnail.alt;
  };
  items.forEach((item, itemIndex) => {
    item.addEventListener("click", () => {
      returnFocus = item;
      showImage(itemIndex);
      dialog.showModal();
      dialog.querySelector(".lightbox-close").focus();
    });
  });
  dialog.querySelector(".lightbox-close").addEventListener("click", () => dialog.close());
  dialog.querySelector(".lightbox-prev").addEventListener("click", () => showImage(index - 1));
  dialog.querySelector(".lightbox-next").addEventListener("click", () => showImage(index + 1));
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => returnFocus?.focus());
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") showImage(index + 1);
    if (event.key === "ArrowLeft") showImage(index - 1);
  });
}

const melodies = {
  snowlight: [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880, 698.46, 523.25, 587.33, 659.25, 523.25],
  starlight: [392, 523.25, 659.25, 587.33, 440, 587.33, 783.99, 659.25, 392, 493.88, 587.33, 523.25]
};

function setupMusicPlayer() {
  // Both melodies are made locally with Web Audio; no recordings are downloaded.
  const playButton = document.querySelector("[data-play]");
  if (!playButton) return;
  const selector = document.querySelector("#track-select");
  const volumeControl = document.querySelector("[data-volume]");
  const volumeValue = document.querySelector("[data-volume-value]");
  const status = document.querySelector("[data-player-status]");
  const equalizer = document.querySelector("[data-equalizer]");
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  let audioContext = null;
  let masterGain = null;
  let schedulerId = null;
  let playing = false;
  let noteIndex = 0;
  let nextNoteTime = 0;

  const stop = () => {
    playing = false;
    window.clearInterval(schedulerId);
    schedulerId = null;
    playButton.setAttribute("aria-label", "Play melody");
    playButton.querySelector("span").textContent = "▶";
    status.textContent = "Paused";
    equalizer.classList.remove("is-playing");
  };
  const scheduleNote = (frequency, startTime, duration) => {
    const oscillator = audioContext.createOscillator();
    const envelope = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, startTime);
    envelope.gain.setValueAtTime(0.0001, startTime);
    envelope.gain.exponentialRampToValueAtTime(0.18, startTime + 0.025);
    envelope.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    oscillator.connect(envelope);
    envelope.connect(masterGain);
    oscillator.start(startTime);
    oscillator.stop(startTime + duration + 0.02);
  };
  const scheduleAhead = () => {
    const tune = melodies[selector.value] || melodies.snowlight;
    while (nextNoteTime < audioContext.currentTime + 0.12) {
      const duration = 0.28;
      scheduleNote(tune[noteIndex % tune.length], nextNoteTime, duration);
      noteIndex += 1;
      nextNoteTime += 0.36;
    }
  };
  const start = async () => {
    if (!AudioContextClass) {
      status.textContent = "Audio is not supported in this browser.";
      showToast("This browser does not support the original melody player.");
      return;
    }
    try {
      if (!audioContext || audioContext.state === "closed") {
        audioContext = new AudioContextClass();
        masterGain = audioContext.createGain();
        masterGain.gain.value = Number(volumeControl.value) / 100;
        masterGain.connect(audioContext.destination);
      }
      if (audioContext.state === "suspended") await audioContext.resume();
      playing = true;
      nextNoteTime = audioContext.currentTime + 0.05;
      schedulerId = window.setInterval(scheduleAhead, 80);
      scheduleAhead();
      playButton.setAttribute("aria-label", "Pause melody");
      playButton.querySelector("span").textContent = "Ⅱ";
      status.textContent = "Playing a browser-generated melody";
      equalizer.classList.add("is-playing");
    } catch (error) {
      stop();
      status.textContent = "Could not start audio. Try again after checking browser permissions.";
      showToast("Audio could not start. Please try again.");
      console.error("Unable to start the Web Audio melody.", error);
    }
  };

  playButton.addEventListener("click", () => {
    if (playing) stop();
    else start();
  });
  selector.addEventListener("change", () => {
    noteIndex = 0;
    if (playing) {
      stop();
      start();
    }
    status.textContent = selector.options[selector.selectedIndex].text;
  });
  volumeControl.addEventListener("input", () => {
    const volume = Number(volumeControl.value);
    volumeValue.textContent = `${volume}%`;
    if (masterGain && audioContext) {
      masterGain.gain.setTargetAtTime(volume / 100, audioContext.currentTime, 0.03);
    }
  });
  window.addEventListener("pagehide", () => {
    window.clearInterval(schedulerId);
    if (audioContext && audioContext.state !== "closed") audioContext.close();
  }, { once: true });
}

function setupEventFilters() {
  // Filter the event cards by category, then show an empty-state message if needed.
  const filters = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll("[data-category]");
  const empty = document.querySelector("[data-empty-events]");
  if (!filters.length || !cards.length) return;
  filters.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      let visible = 0;
      filters.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      cards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (empty) empty.hidden = visible > 0;
    });
  });
}

const articles = {
  "small-things": {
    kicker: "GENTLE REMINDERS",
    title: "Let the small things be enough",
    paragraphs: [
      "The season can arrive with a long list of things we are supposed to do. But the moments we remember are often wonderfully ordinary: a familiar song in the kitchen, a call that runs late, a quiet cup of something warm.",
      "Try choosing one thing that makes you feel at home and giving it a little room. Let a tradition change if it needs to. Let the table be imperfect. Meaning does not need a grand entrance.",
      "You are allowed to make a holiday that fits the people and energy you have this year. That, too, is a lovely way to celebrate."
    ]
  },
  "welcoming-table": {
    kicker: "GATHERING",
    title: "A table that says “come as you are”",
    paragraphs: [
      "A welcoming table is less about matching plates and more about making people feel expected. Put out an extra chair. Add a jug of water where it is easy to reach. Ask guests what would make them comfortable.",
      "Mix the dishes you already own, use a folded paper napkin, or let someone bring the dessert. Clear labels can help guests navigate ingredients, and a few thoughtful options make sharing easier.",
      "The best decoration is time to talk. Keep the plan simple enough that you can sit down, too."
    ]
  },
  "sharing-sweets": {
    kicker: "IN THE KITCHEN",
    title: "The sweetest part is sharing",
    paragraphs: [
      "A cookie afternoon does not need a complicated recipe collection. Choose one sturdy dough, set out a few simple toppings, and invite everyone to decorate a small batch.",
      "Make the dough ahead if that helps, label common allergens, and keep little hands away from hot trays. A playlist and a stack of takeaway tins turn the extra biscuits into a gift for a neighbour.",
      "Leave room for wonky shapes and flour on the counter. Those are often the bits everyone laughs about later."
    ]
  }
};

function setupBlogArticles() {
  // Store each short article in JavaScript and open it in a native dialog.
  const dialog = document.querySelector(".article-dialog");
  if (!dialog) return;
  const title = dialog.querySelector("[data-article-title]");
  const kicker = dialog.querySelector("[data-article-kicker]");
  const body = dialog.querySelector("[data-article-body]");
  let returnFocus = null;
  document.querySelectorAll("[data-article]").forEach((button) => {
    button.addEventListener("click", () => {
      const article = articles[button.dataset.article];
      if (!article) return;
      returnFocus = button;
      kicker.textContent = article.kicker;
      title.textContent = article.title;
      body.replaceChildren(...article.paragraphs.map((text) => {
        const paragraph = document.createElement("p");
        paragraph.textContent = text;
        return paragraph;
      }));
      dialog.showModal();
      dialog.querySelector(".article-close").focus();
    });
  });
  dialog.querySelector(".article-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => returnFocus?.focus());
}

function setupContactForm() {
  // This example checks the form in the browser only.
  // It does not send or store the visitor's personal information.
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;
  const status = form.querySelector("[data-form-status]");
  const fields = [...form.querySelectorAll(".form-field input, .form-field textarea")];
  const errorText = {
    name: "Please enter your name (2–80 characters).",
    email: "Enter a valid email address.",
    subject: "Please enter a subject (3–120 characters).",
    message: "Please enter a message (10–2,000 characters)."
  };
  let lastAttempt = 0;

  const validate = (field) => {
    const value = field.value.trim();
    const emailLooksValid = field.name !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    const valid = value.length >= field.minLength && value.length <= field.maxLength && emailLooksValid;
    const error = form.querySelector(`#${field.name}-error`);
    field.setAttribute("aria-invalid", String(!valid));
    error.textContent = valid ? "" : errorText[field.name];
    return valid;
  };
  fields.forEach((field) => {
    field.addEventListener("blur", () => {
      if (field.value.trim()) validate(field);
    });
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") validate(field);
    });
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.classList.remove("is-error");
    const trap = form.elements.namedItem("website");
    if (trap && trap.value) {
      status.textContent = "We couldn’t check this message. Please try again.";
      status.classList.add("is-error");
      return;
    }
    const now = Date.now();
    if (now - lastAttempt < 3000) {
      status.textContent = "Please wait a moment before checking again.";
      status.classList.add("is-error");
      return;
    }
    const valid = fields.map(validate).every(Boolean);
    if (!valid) {
      status.textContent = "Please review the highlighted fields.";
      status.classList.add("is-error");
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    lastAttempt = now;
    status.textContent = "Everything looks good. This demo doesn’t send or store your message.";
    showToast("Your message passed the browser checks. It was not sent.");
    form.reset();
    fields.forEach((field) => {
      field.removeAttribute("aria-invalid");
      form.querySelector(`#${field.name}-error`).textContent = "";
    });
  });
}

function setupFaq() {
  // Opening one FAQ item closes the others for a cleaner reading experience.
  const items = document.querySelectorAll(".faq-item");
  items.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;
      items.forEach((other) => {
        if (other !== item) other.open = false;
      });
    });
  });
}

function setupScrollFeatures() {
  // Add the back-to-top button and gently reveal sections as they enter view.
  const backToTop = document.createElement("button");
  backToTop.className = "back-to-top";
  backToTop.type = "button";
  backToTop.setAttribute("aria-label", "Back to top");
  backToTop.textContent = "↑";
  document.body.append(backToTop);
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  const updateButton = () => backToTop.classList.toggle("is-visible", window.scrollY > 420);
  window.addEventListener("scroll", updateButton, { passive: true });
  updateButton();

  const revealItems = document.querySelectorAll(".section, .activity-card, .event-card, .recipe-card, .blog-card, .value-card");
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.documentElement.classList.add("reveal-ready");
  revealItems.forEach((item) => item.classList.add("reveal"));
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
}

document.addEventListener("DOMContentLoaded", () => {
  buildSiteChrome();
  setupMobileNavigation();
  setupCountdown();
  setupActivityPlanner();
  setupGallery();
  setupMusicPlayer();
  setupEventFilters();
  setupBlogArticles();
  setupContactForm();
  setupFaq();
  setupScrollFeatures();
});
