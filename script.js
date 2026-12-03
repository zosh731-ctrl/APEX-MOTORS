/* =========================================================
   APEX MOTORS — script
   ========================================================= */

/* ---------------- inventory ---------------- */
const inventory = [
  {
    id: "911", brand: "Porsche", model: "911 Carrera", year: 2022,
    price: 2499900, mileage: "12,200 km", transmission: "PDK automatic",
    power: "283 kW", category: "Sports car", tag: "ICONIC DESIGN",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1100&q=85",
    desc: "A timeless sports-car silhouette paired with everyday usability and an engaging driving character."
  },
  {
    id: "cayman", brand: "Porsche", model: "718 Cayman GTS", year: 2023,
    price: 1649900, mileage: "9,800 km", transmission: "Manual",
    power: "294 kW", category: "Mid-engine coupe", tag: "MID-ENGINE PURITY",
    image: "Photo/Porsche-Cayman-GTS.avif",
    desc: "A balanced mid-engine coupe concept built around feedback, precision and pure driving feel."
  },
  {
    id: "taycan", brand: "Porsche", model: "Taycan 4S", year: 2024,
    price: 2149900, mileage: "6,400 km", transmission: "Automatic",
    power: "390 kW", category: "Electric sports saloon", tag: "ELECTRIC PRESENCE",
    image: "Photo/th.webp",
    desc: "Silent, instant and unmistakably Porsche — an electric saloon concept with dramatic presence."
  },
  {
    id: "gt3", brand: "Porsche", model: "911 GT3", year: 2023,
    price: 3899900, mileage: "4,100 km", transmission: "PDK automatic",
    power: "375 kW", category: "Track-focused coupe", tag: "MOTORSPORT DNA",
    image: "Photo/porsche-911-gt3.jpg",
    desc: "A motorsport-derived concept with a naturally aspirated heart, aero-focused body and razor-sharp response."
  },
  {
    id: "m4", brand: "BMW", model: "M4 Competition", year: 2023,
    price: 1499900, mileage: "18,500 km", transmission: "Automatic",
    power: "375 kW", category: "Performance coupe", tag: "DRIVER'S CHOICE",
    image: "Photo/2024-bmw-M4_1753059363794.avif",
    desc: "A sharp, driver-focused performance coupe concept with muscular styling and confident road presence."
  },
  {
    id: "m2", brand: "BMW", model: "M2 Coupe", year: 2024,
    price: 1199900, mileage: "7,300 km", transmission: "Manual",
    power: "338 kW", category: "Compact performance", tag: "PURE PLAYFULNESS",
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1100&q=85",
    desc: "Compact, rear-driven and unapologetically playful — a modern take on the classic driver's coupe."
  },
  {
    id: "c63", brand: "Mercedes-AMG", model: "C63", year: 2024,
    price: 1299900, mileage: "8,900 km", transmission: "Automatic",
    power: "350 kW", category: "Performance saloon", tag: "MODERN MUSCLE",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?a=8",
    desc: "A premium performance saloon concept with a purposeful stance, refined cabin and bold character."
  },
  {
    id: "amggt", brand: "Mercedes-AMG", model: "GT", year: 2023,
    price: 2299900, mileage: "11,700 km", transmission: "Automatic",
    power: "430 kW", category: "Grand tourer", tag: "HAND-BUILT V8",
    image: "Photo/MecAMG.webp",
    desc: "A long-legged grand tourer concept with a hand-built V8 soundtrack and dramatic proportions."
  },
  {
    id: "r8", brand: "Audi", model: "R8 V10", year: 2023,
    price: 2899900, mileage: "10,500 km", transmission: "Automatic",
    power: "456 kW", category: "Supercar", tag: "NATURALLY ASPIRATED",
    image: "Photo/Audi.webp",
    desc: "An everyday supercar concept pairing a screaming V10 with surprising civility and quattro confidence."
  },
  {
    id: "huracan", brand: "Lamborghini", model: "Huracan EVO", year: 2024,
    price: 3999900, mileage: "3,800 km", transmission: "Automatic",
    power: "470 kW", category: "Supercar", tag: "ITALIAN EXOTIC",
    image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1100&q=85",
    desc: "A wedge-shaped Italian exotic concept — theatrical, ferociously quick and impossible to ignore."
  }
];

/* ---------------- helpers ---------------- */
const money = n =>
  new Intl.NumberFormat("en-ZA", { style: "currency", currency: "ZAR", maximumFractionDigits: 0 }).format(n);

const $ = sel => document.querySelector(sel);

/* ---------------- elements ---------------- */
const grid         = $("#cars");
const search       = $("#search");
const brand        = $("#brand");
const sort         = $("#sort");
const countLabel   = $("#count");
const emptyState   = $("#empty");
const activeFilters= $("#activeFilters");
const modal        = $("#modal");
const modalContent = $("#modalContent");
const header       = $(".header");
const burger       = $("#burger");
const backToTop    = $("#backToTop");
const toast        = $("#toast");

/* ---------------- brand options (built from inventory) ---------------- */
const brands = [...new Set(inventory.map(c => c.brand))].sort();
brand.innerHTML =
  `<option value="all">All marques</option>` +
  brands.map(b => `<option>${b}</option>`).join("");

/* ---------------- toast ---------------- */
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}

/* ---------------- active filter chips ---------------- */
function renderActiveFilters() {
  const chips = [];
  if (search.value.trim()) chips.push({ key: "search", label: `"${search.value.trim()}"` });
  if (brand.value !== "all") chips.push({ key: "brand", label: brand.value });

  activeFilters.innerHTML = chips.map(c => `
    <span class="filter-chip">
      ${c.label}
      <button type="button" data-remove="${c.key}" aria-label="Remove ${c.key} filter">×</button>
    </span>
  `).join("");

  activeFilters.querySelectorAll("[data-remove]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (btn.dataset.remove === "search") search.value = "";
      if (btn.dataset.remove === "brand") brand.value = "all";
      render();
    });
  });
}

/* ---------------- render collection ---------------- */
function render() {
  const q = search.value.trim().toLowerCase();

  let list = inventory.filter(c => {
    const haystack = `${c.brand} ${c.model} ${c.year}`.toLowerCase();
    return haystack.includes(q) && (brand.value === "all" || c.brand === brand.value);
  });

  if (sort.value === "low")  list.sort((a, b) => a.price - b.price);
  if (sort.value === "high") list.sort((a, b) => b.price - a.price);
  if (sort.value === "year") list.sort((a, b) => b.year - a.year);

  countLabel.textContent =
    String(list.length).padStart(2, "0") + " VEHICLE" + (list.length === 1 ? "" : "S");

  emptyState.classList.toggle("hidden", list.length > 0);

  grid.innerHTML = list.map(c => `
    <article class="card">
      <img class="car-img" src="${c.image}" alt="${c.brand} ${c.model}" loading="lazy">
      <div class="card-body">
        <span class="tag">${c.tag}</span>
        <h3>${c.brand} ${c.model}</h3>
        <div class="meta">${c.year} · ${c.category}<br><br>${c.mileage} · ${c.transmission}</div>
        <div class="price-row">
          <div class="price"><small>INDICATIVE PRICE</small>${money(c.price)}</div>
          <button class="details" data-id="${c.id}">View details ↗</button>
        </div>
      </div>
    </article>`).join("");

  /* image fade-in */
  grid.querySelectorAll(".car-img").forEach(img => {
    const done = () => img.classList.add("loaded");
    if (img.complete) done();
    else {
      img.addEventListener("load", done, { once: true });
      img.addEventListener("error", done, { once: true });
    }
  });

  /* card button handlers */
  grid.querySelectorAll("[data-id]").forEach(btn => {
    btn.onclick = () => showDetails(btn.dataset.id);
  });

  renderActiveFilters();
}

/* ---------------- modal ---------------- */
function showDetails(id) {
  const c = inventory.find(x => x.id === id);
  if (!c) return;

  modalContent.innerHTML = `
    <img class="modal-img" src="${c.image}" alt="${c.brand} ${c.model}">
    <div class="modal-body">
      <div class="kicker">${c.year} / ${c.category}</div>
      <h2>${c.brand} ${c.model}</h2>
      <div class="modal-price">${money(c.price)}</div>
      <p>${c.desc}</p>
      <p><strong>Specifications:</strong> ${c.mileage} · ${c.transmission} · ${c.power}</p>
      <p><strong>Demo listing:</strong> Vehicle details and price are illustrative. Confirm details and availability before making a purchase decision.</p>
      <a class="btn" target="_blank" rel="noopener"
         href="https://wa.me/?text=${encodeURIComponent("Hi APEX MOTORS, I'm interested in the " + c.year + " " + c.brand + " " + c.model + ". Is it available?")}">
        Enquire about this car ↗
      </a>
    </div>`;

  modal.showModal();
  document.body.style.overflow = "hidden";
  $("#close").focus();
}

modal.addEventListener("close", () => { document.body.style.overflow = ""; });
modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });
$("#close").onclick = () => modal.close();

/* ---------------- filters ---------------- */
search.addEventListener("input", render);
brand.addEventListener("change", render);
sort.addEventListener("change", render);

$("#clearFilters").addEventListener("click", () => {
  search.value = "";
  brand.value = "all";
  render();
  showToast("Filters cleared");
});

/* ---------------- footer marque shortcuts ---------------- */
document.querySelectorAll("[data-marque]").forEach(link => {
  link.addEventListener("click", () => {
    brand.value = link.dataset.marque;
    render();
  });
});

/* ---------------- hamburger menu ---------------- */
function closeMenu() {
  header.classList.remove("nav-open");
  burger.setAttribute("aria-expanded", "false");
  burger.setAttribute("aria-label", "Open menu");
}

burger.addEventListener("click", () => {
  const open = header.classList.toggle("nav-open");
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});

document.querySelectorAll("#site-nav a").forEach(a => a.addEventListener("click", closeMenu));
document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
window.addEventListener("resize", () => { if (window.innerWidth > 860) closeMenu(); });

/* ---------------- back to top ---------------- */
let backToTopShown = false;
window.addEventListener("scroll", () => {
  const shouldShow = window.scrollY > 600;
  if (shouldShow !== backToTopShown) {
    backToTopShown = shouldShow;
    backToTop.classList.toggle("visible", shouldShow);
  }
}, { passive: true });

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ---------------- active nav highlighting ---------------- */
const navSections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll("#site-nav a[href^='#']");
let navTicking = false;

function updateActiveNav() {
  const scrollPos = window.scrollY + window.innerHeight * 0.3;
  let activeId = null;
  navSections.forEach(section => {
    if (section.offsetTop <= scrollPos) activeId = section.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + activeId);
  });
  navTicking = false;
}

window.addEventListener("scroll", () => {
  if (!navTicking) {
    requestAnimationFrame(updateActiveNav);
    navTicking = true;
  }
}, { passive: true });

updateActiveNav();

/* ---------------- reveal on scroll ---------------- */
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -60px 0px" });

  document.querySelectorAll(".reveal").forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top > window.innerHeight * 0.85) {
      el.classList.add("will-reveal");
      revealObserver.observe(el);
    }
  });
}

/* ---------------- newsletter ---------------- */
$("#newsletterForm").addEventListener("submit", e => {
  e.preventDefault();
  const input = $("#newsletter-email");
  const msg = $("#newsletterMsg");
  const email = input.value.trim();

  if (!email || !input.checkValidity()) {
    msg.textContent = "Please enter a valid email address.";
    msg.style.color = "#e2503b";
    input.focus();
    return;
  }

  msg.textContent = "Thanks — you're on the list.";
  msg.style.color = "var(--gold)";
  input.value = "";
  showToast("Subscribed to APEX updates");
});

/* ---------------- footer year ---------------- */
$("#year").textContent = new Date().getFullYear();

/* ---------------- motion-blur ghost trail for the Porsche ---------------- */
(function buildGhostTrail() {
  const wrap = document.querySelector(".car-wrap");
  if (!wrap) return;
  const car = wrap.querySelector(".car-svg");
  if (!car) return;

  [3, 2, 1].forEach(i => {
    const ghost = car.cloneNode(true);
    ghost.classList.add("ghost");
    ghost.style.setProperty("--i", i);
    ghost.setAttribute("aria-hidden", "true");
    wrap.insertBefore(ghost, car);
  });
})();

/* ---------------- boot ---------------- */
render();