(() => {
  "use strict";

  const S = window.SALON;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (value) =>
    String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const money = (n) => "Rs. " + n.toLocaleString("en-PK");
  const waLink = (text) => `https://wa.me/${S.whatsapp}` + (text ? `?text=${encodeURIComponent(text)}` : "");
  // Accepts either an Unsplash photo id or a local path such as "images/photo.jpg"
  const photo = (src, width) =>
    /[./]/.test(src) ? src : `https://images.unsplash.com/photo-${src}?w=${width}&q=75&auto=format&fit=crop`;

  /* ---------- Time helpers (always Pakistan time) ---------- */
  function pkNow() {
    const parts = Object.fromEntries(
      new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Karachi",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      })
        .formatToParts(new Date())
        .map((p) => [p.type, p.value])
    );
    const date = `${parts.year}-${parts.month}-${parts.day}`;
    return { date, weekday: weekdayOf(date), minutes: Number(parts.hour) * 60 + Number(parts.minute) };
  }
  function weekdayOf(isoDate) {
    return new Date(isoDate + "T00:00:00Z").getUTCDay();
  }
  const toMinutes = (hhmm) => {
    const [h, m] = hhmm.split(":").map(Number);
    return h * 60 + m;
  };
  const format12 = (mins) => {
    const h = Math.floor(mins / 60);
    const m = String(mins % 60).padStart(2, "0");
    return `${h % 12 || 12}:${m} ${h < 12 ? "AM" : "PM"}`;
  };
  const hoursText = (d) => (d.open ? `${format12(toMinutes(d.open))} – ${format12(toMinutes(d.close))}` : "Closed");

  /* ---------- Header & footer ---------- */
  const pages = [
    { href: "index.html", label: "Home", key: "home" },
    { href: "services.html", label: "Services", key: "services" },
    { href: "gallery.html", label: "Gallery", key: "gallery" },
    { href: "contact.html", label: "Contact", key: "contact" },
  ];
  const current = document.body.dataset.page;
  const navLinks = pages
    .map((p) => `<a href="${p.href}"${p.key === current ? ' aria-current="page"' : ""}>${p.label}</a>`)
    .join("");
  const brand = `<a class="brand" href="index.html" aria-label="${esc(S.name)}, home">
      <span class="brand-name">${esc(S.shortName)}</span>
      <span class="brand-sub">${esc(S.subtitle)}</span>
    </a>`;

  const header = $("[data-header]");
  header.innerHTML = `
    <div class="container header-row">
      ${brand}
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu">
        <span></span><span></span>
      </button>
      <nav id="site-nav" class="site-nav" aria-label="Main">
        ${navLinks}
        <a class="btn btn-small" href="contact.html#book">Book now</a>
      </nav>
    </div>`;

  $("[data-footer]").innerHTML = `
    <div class="container footer-grid">
      <div>
        ${brand}
        <p>${esc(S.tagline)}</p>
      </div>
      <div>
        <h2>Explore</h2>
        <nav class="footer-links" aria-label="Footer">${navLinks}</nav>
      </div>
      <div>
        <h2>Visit</h2>
        <p>${esc(S.address)}</p>
        <p><a href="tel:${esc(S.phoneLink)}">${esc(S.phoneDisplay)}</a><br>
           <a href="mailto:${esc(S.email)}">${esc(S.email)}</a></p>
      </div>
      <div>
        <h2>Follow</h2>
        <div class="footer-links">
          <a href="${esc(S.instagram)}" target="_blank" rel="noopener">Instagram</a>
          <a href="${esc(S.facebook)}" target="_blank" rel="noopener">Facebook</a>
          <a href="${waLink()}" target="_blank" rel="noopener">WhatsApp</a>
        </div>
      </div>
    </div>
    <div class="container footer-base">© ${pkNow().date.slice(0, 4)} ${esc(S.name)}. All rights reserved.</div>`;

  document.body.insertAdjacentHTML(
    "beforeend",
    `<a class="wa-float" href="${waLink("Assalam o Alaikum! I would like to book an appointment.")}" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.7 13.600L3 21l4.5-1.2A9 9 0 1 0 12 3Z"/><path d="M8.8 8.3c.3-.5 1-.6 1.3 0l.8 1.800c.1.3-.4.900-.6 1.200.7 1.400 1.900 2.500 3.400 3.100.3-.3.7-1 1.1-.9l1.700.8c.4.5-.2 1.700-1.400 1.9-2.600.4-7.400-3.600-6.300-7.9Z"/></svg>
    </a>`
  );

  /* ---------- Mobile menu ---------- */
  const menuBtn = $(".menu-btn");
  const setMenu = (open) => {
    header.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  menuBtn.addEventListener("click", () => setMenu(!header.classList.contains("menu-open")));
  $("#site-nav").addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && header.classList.contains("menu-open")) {
      setMenu(false);
      menuBtn.focus();
    }
  });
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Contact details placed in page content ---------- */
  $$("[data-salon]").forEach((el) => (el.textContent = S[el.dataset.salon]));
  $$("[data-tel]").forEach((el) => (el.href = `tel:${S.phoneLink}`));
  $$("[data-mail]").forEach((el) => (el.href = `mailto:${S.email}`));
  $$("[data-wa]").forEach((el) => (el.href = waLink(el.dataset.wa)));

  /* ---------- Open / closed status ---------- */
  function openStatus() {
    const now = pkNow();
    const today = S.hours[now.weekday];
    if (today.open && now.minutes >= toMinutes(today.open) && now.minutes < toMinutes(today.close)) {
      return { open: true, text: `Open now · until ${format12(toMinutes(today.close))}` };
    }
    if (today.open && now.minutes < toMinutes(today.open)) {
      return { open: false, text: `Closed · opens today at ${format12(toMinutes(today.open))}` };
    }
    for (let i = 1; i <= 7; i++) {
      const next = S.hours[(now.weekday + i) % 7];
      if (next.open) {
        const when = i === 1 ? "tomorrow" : next.day;
        return { open: false, text: `Closed · opens ${when} at ${format12(toMinutes(next.open))}` };
      }
    }
    return { open: false, text: "Temporarily closed" };
  }
  $$("[data-status]").forEach((el) => {
    const status = openStatus();
    el.textContent = status.text;
    el.classList.toggle("is-open", status.open);
    el.hidden = false;
  });

  const hoursTable = $("[data-hours]");
  if (hoursTable) {
    const todayIndex = pkNow().weekday;
    // Show the week starting from Monday
    hoursTable.innerHTML = [1, 2, 3, 4, 5, 6, 0]
      .map(
        (i) => `<tr${i === todayIndex ? ' class="today"' : ""}>
          <th scope="row">${S.hours[i].day}</th><td>${hoursText(S.hours[i])}</td></tr>`
      )
      .join("");
  }

  /* ---------- Services page ---------- */
  const menu = $("[data-menu]");
  if (menu) {
    $("[data-menu-tabs]").innerHTML =
      S.services.map((c) => `<a href="#${c.id}">${esc(c.title)}</a>`).join("") + `<a href="#bridal">Bridal</a>`;

    menu.innerHTML = S.services
      .map(
        (cat) => `
        <section class="menu-block" id="${cat.id}" aria-labelledby="${cat.id}-title">
          <div class="menu-intro">
            <h2 id="${cat.id}-title">${esc(cat.title)}</h2>
            <p>${esc(cat.intro)}</p>
            <a class="text-link" href="contact.html?service=${encodeURIComponent(cat.title)}#book">Book ${esc(cat.title.toLowerCase())}</a>
          </div>
          <ul class="price-list">
            ${cat.items
              .map(
                (item) => `<li>
                  <div><span class="item-name">${esc(item.name)}</span>${item.note ? `<small>${esc(item.note)}</small>` : ""}</div>
                  <span class="item-price">${money(item.price)}</span>
                </li>`
              )
              .join("")}
          </ul>
        </section>`
      )
      .join("");

    $("[data-bridal]").innerHTML = S.bridal
      .map(
        (p) => `
        <article class="package${p.featured ? " featured" : ""}">
          ${p.featured ? '<span class="badge">Most loved</span>' : ""}
          <h3>${esc(p.name)}</h3>
          <p class="package-price"><small>from</small> ${money(p.price)}</p>
          <ul>${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
          <a class="btn${p.featured ? "" : " btn-outline"}" href="contact.html?service=${encodeURIComponent(p.name)}#book">Enquire</a>
        </article>`
      )
      .join("");
  }

  /* ---------- Gallery ---------- */
  const grid = $("[data-gallery]");
  if (grid) {
    grid.innerHTML = S.gallery
      .map(
        (g, i) => `<button type="button" class="shot" data-index="${i}" data-category="${g.category}">
          <img src="${photo(g.src, 700)}" alt="${esc(g.alt)}" loading="lazy">
        </button>`
      )
      .join("");

    const filters = $$("[data-filter]");
    filters.forEach((btn) =>
      btn.addEventListener("click", () => {
        const wanted = btn.dataset.filter;
        filters.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        $$(".shot", grid).forEach((shot) => (shot.hidden = wanted !== "all" && shot.dataset.category !== wanted));
      })
    );

    const box = $("[data-lightbox]");
    const boxImg = $("img", box);
    const caption = $("figcaption", box);
    let index = 0;
    const visible = () => $$(".shot:not([hidden])", grid).map((el) => Number(el.dataset.index));
    const show = (i) => {
      index = i;
      boxImg.src = photo(S.gallery[i].src, 1400);
      boxImg.alt = S.gallery[i].alt;
      caption.textContent = S.gallery[i].alt;
    };
    const step = (dir) => {
      const list = visible();
      show(list[(list.indexOf(index) + dir + list.length) % list.length]);
    };
    grid.addEventListener("click", (e) => {
      const shot = e.target.closest(".shot");
      if (!shot) return;
      show(Number(shot.dataset.index));
      box.showModal();
    });
    $("[data-close]", box).addEventListener("click", () => box.close());
    $("[data-prev]", box).addEventListener("click", () => step(-1));
    $("[data-next]", box).addEventListener("click", () => step(1));
    box.addEventListener("click", (e) => e.target === box && box.close());
    box.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }

  /* ---------- Booking form (sends the request through WhatsApp) ---------- */
  const form = $("[data-booking]");
  if (form) {
    const { service, date, time } = form.elements;
    const SLOT = 30; // minutes between appointment times
    const LAST_BEFORE_CLOSE = 60;
    const NOTICE = 60; // minimum notice for same-day bookings

    service.insertAdjacentHTML(
      "beforeend",
      S.services
        .map(
          (c) => `<optgroup label="${esc(c.title)}">
            <option value="${esc(c.title)}">${esc(c.title)} (help me choose)</option>
            ${c.items.map((i) => `<option value="${esc(c.title + ": " + i.name)}">${esc(i.name)}</option>`).join("")}
          </optgroup>`
        )
        .join("") +
        `<optgroup label="Bridal">${S.bridal.map((p) => `<option value="${esc(p.name)}">${esc(p.name)}</option>`).join("")}</optgroup>`
    );
    const preselect = new URLSearchParams(location.search).get("service");
    if (preselect && [...service.options].some((o) => o.value === preselect)) service.value = preselect;

    date.min = pkNow().date;

    function slotsFor(isoDate) {
      const day = S.hours[weekdayOf(isoDate)];
      if (!day.open) return [];
      const now = pkNow();
      const earliest = isoDate === now.date ? now.minutes + NOTICE : 0;
      const slots = [];
      for (let t = toMinutes(day.open); t <= toMinutes(day.close) - LAST_BEFORE_CLOSE; t += SLOT) {
        if (t >= earliest) slots.push(format12(t));
      }
      return slots;
    }

    function fillTimes() {
      const valid = date.value && date.value >= pkNow().date;
      const slots = valid ? slotsFor(date.value) : [];
      const previous = time.value;
      const placeholder = !valid ? "Choose a date first" : slots.length ? "Select a time" : "No times left on this day";
      time.innerHTML =
        `<option value="">${placeholder}</option>` + slots.map((s) => `<option>${s}</option>`).join("");
      if (slots.includes(previous)) time.value = previous;
    }
    date.addEventListener("change", fillTimes);
    fillTimes();

    const rules = {
      name: (v) => (v.trim().length >= 2 ? "" : "Please enter your name."),
      phone: (v) =>
        /^\+?\d{10,14}$/.test(v.replace(/[\s()-]/g, "")) ? "" : "Enter a valid phone number, e.g. 0300 1234567.",
      service: (v) => (v ? "" : "Please choose a service."),
      date: (v) => (!v ? "Please pick a date." : v < pkNow().date ? "Please pick today or a later date." : ""),
      time: (v) => (v ? "" : "Please choose a time."),
    };
    function validate(field) {
      const message = rules[field.name](field.value);
      field.setAttribute("aria-invalid", String(Boolean(message)));
      $(`#${field.id}-error`).textContent = message;
      return !message;
    }
    Object.keys(rules).forEach((key) => {
      const field = form.elements[key];
      field.addEventListener("input", () => field.getAttribute("aria-invalid") === "true" && validate(field));
      field.addEventListener("change", () => field.getAttribute("aria-invalid") === "true" && validate(field));
    });

    const success = $("[data-success]");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const invalid = Object.keys(rules)
        .map((key) => form.elements[key])
        .filter((field) => !validate(field));
      if (invalid.length) {
        success.hidden = true;
        invalid[0].focus();
        return;
      }
      const data = new FormData(form);
      const prettyDate = new Date(data.get("date") + "T00:00:00Z").toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      });
      const lines = [
        `Assalam o Alaikum! I would like to book an appointment at ${S.name}.`,
        "",
        `Name: ${data.get("name").trim()}`,
        `Phone: ${data.get("phone").trim()}`,
        `Service: ${data.get("service")}`,
        `Date: ${prettyDate}`,
        `Time: ${data.get("time")}`,
      ];
      const notes = data.get("notes").trim();
      if (notes) lines.push(`Notes: ${notes}`);
      const url = waLink(lines.join("\n"));
      $("a", success).href = url;
      success.hidden = false;
      window.open(url, "_blank", "noopener");
    });
  }

  const map = $("[data-map]");
  if (map) map.src = `https://www.google.com/maps?q=${encodeURIComponent(S.mapQuery)}&output=embed`;

  /* ---------- Jump to the #anchor once the page content has been built ---------- */
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });

  /* ---------- Hide broken images, leaving the soft background ---------- */
  document.addEventListener("error", (e) => e.target.tagName === "IMG" && e.target.classList.add("broken"), true);
  $$("img").forEach((img) => img.complete && img.src && !img.naturalWidth && img.loading !== "lazy" && img.classList.add("broken"));

  /* ---------- Gentle reveal on scroll ---------- */
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.08 }
    );
    $$(".reveal").forEach((el) => {
      el.classList.add("pending");
      observer.observe(el);
    });
  }
})();
