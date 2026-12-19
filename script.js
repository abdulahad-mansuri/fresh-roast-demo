const DEFAULT_MENU = [
  {
    id: 1,
    name: "Tandoori Paneer Tikka",
    category: "Starters",
    price: 340,
    desc: "Char-grilled cottage cheese marinated in aromatic Indian spices."
  },
  {
    id: 2,
    name: "Mushroom ki Nazakat",
    category: "Starters",
    price: 360,
    desc: "Stuffed mushrooms roasted golden with delicate heritage spices."
  },
  {
    id: 3,
    name: "Mexican Tostadas & Quesadillas",
    category: "Starters",
    price: 330,
    desc: "Crispy toasted bites layered with spiced beans, veggies & cheese."
  },
  {
    id: 4,
    name: "Water Chestnut in Plum Sauce",
    category: "Starters",
    price: 350,
    desc: "Crunchy water chestnuts tossed in a sweet & tangy plum glaze."
  },
  {
    id: 5,
    name: "Ravioli in Creole Sauce",
    category: "Mains",
    price: 420,
    desc: "Handcrafted stuffed ravioli simmered in a rich, creamy Creole sauce."
  },
  {
    id: 6,
    name: "Pesto Rice with Cheesy Exotic Veg",
    category: "Mains",
    price: 410,
    desc: "Fragrant basil pesto rice topped with cheesy exotic vegetables."
  },
  {
    id: 7,
    name: "Red Thai Curry with Herbed Rice",
    category: "Mains",
    price: 430,
    desc: "Aromatic coconut red curry paired with warm herb-infused rice."
  },
  {
    id: 8,
    name: "Thukpa Soup Bowl",
    category: "Mains",
    price: 260,
    desc: "Comforting Himalayan noodle soup with fresh garden vegetables."
  },
  {
    id: 9,
    name: "Signature Cappuccino",
    category: "Beverages",
    price: 180,
    desc: "Freshly roasted espresso balanced with velvety steamed milk."
  },
  {
    id: 10,
    name: "Classic Cold Coffee",
    category: "Beverages",
    price: 210,
    desc: "Chilled blended coffee topped with rich creamy froth."
  },
  {
    id: 11,
    name: "Fresh Mocktails & Shakes",
    category: "Beverages",
    price: 220,
    desc: "Seasonal house coolers and thick artisanal milkshakes."
  },
  {
    id: 12,
    name: "Garam Mohanthal",
    category: "Desserts",
    price: 190,
    desc: "Warm Gujarati delicacy garnished with roasted almonds & pistachios."
  },
  {
    id: 13,
    name: "Hot Gulab Jamun",
    category: "Desserts",
    price: 170,
    desc: "Soft golden dumplings served warm in cardamom sugar syrup."
  },
  {
    id: 14,
    name: "Moong Dal Sheera",
    category: "Desserts",
    price: 200,
    desc: "Slow-cooked lentil halwa enriched with pure ghee and dry fruits."
  }
];

const STORAGE_KEY = "fresh_roast_demo_menu_v1";

function loadMenu() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [...DEFAULT_MENU];
  } catch {
    return [...DEFAULT_MENU];
  }
}

function saveMenu(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function menuCardHtml(item) {
  return `
    <article class="menu-card">
      <div>
        <span class="menu-card-cat">${escapeHtml(item.category)}</span>
        <h3>${escapeHtml(item.name)}</h3>
        <p>${escapeHtml(item.desc)}</p>
      </div>
      <div class="menu-price">₹${Number(item.price)}</div>
    </article>
  `;
}

let menuItems = loadMenu();
let activeCategory = "All";

const menuGrid = document.getElementById("menuGrid");
const featuredMenuGrid = document.getElementById("featuredMenuGrid");
const filterBar = document.getElementById("filterBar");
const adminList = document.getElementById("adminList");
const adminCount = document.getElementById("adminCount");

function renderMenu() {
  if (menuGrid) {
    const filtered =
      activeCategory === "All"
        ? menuItems
        : menuItems.filter((item) => item.category === activeCategory);
    menuGrid.innerHTML = filtered.map(menuCardHtml).join("");
  }
  if (featuredMenuGrid) {
    featuredMenuGrid.innerHTML = menuItems.slice(0, 4).map(menuCardHtml).join("");
  }
}

function renderAdminList() {
  if (!adminList || !adminCount) return;
  adminCount.textContent = menuItems.length;
  adminList.innerHTML = menuItems
    .map(
      (item) => `
      <div class="admin-row">
        <span><strong>${escapeHtml(item.name)}</strong> — ${escapeHtml(item.category)} (₹${Number(item.price)})</span>
        <button type="button" data-id="${item.id}">Delete</button>
      </div>
    `
    )
    .join("");
}

// Category filter (only on menu.html)
if (filterBar) {
  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    activeCategory = btn.dataset.category;
    filterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderMenu();
  });
}

// Mobile nav toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.addEventListener("click", (e) => {
    if (e.target.tagName === "A") navLinks.classList.remove("open");
  });
}

// Table reservation via WhatsApp (only on reserve.html)
const guestDate = document.getElementById("guestDate");
if (guestDate) {
  guestDate.valueAsDate = new Date();
}

const reserveForm = document.getElementById("reserveForm");
if (reserveForm) {
  reserveForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("guestName").value.trim();
    const phone = document.getElementById("guestPhone").value.trim();
    const date = document.getElementById("guestDate").value;
    const time = document.getElementById("guestTime").value;
    const guests = document.getElementById("guestCount").value;

    const msg =
      `Namaste Fresh Roast (Mani Mansion)!%0A` +
      `I'd like to reserve a table:%0A` +
      `• Name: ${encodeURIComponent(name)}%0A` +
      `• Phone: ${encodeURIComponent(phone)}%0A` +
      `• Date: ${encodeURIComponent(date)}%0A` +
      `• Time: ${encodeURIComponent(time)}%0A` +
      `• Guests: ${encodeURIComponent(guests)}`;

    window.open(`https://wa.me/919601472924?text=${msg}`, "_blank", "noopener");
  });
}

// Admin modal controls (on every page)
const adminModal = document.getElementById("adminModal");
const openAdminBtn = document.getElementById("openAdminBtn");
const closeAdminBtn = document.getElementById("closeAdminBtn");

if (adminModal && openAdminBtn && closeAdminBtn) {
  openAdminBtn.addEventListener("click", () => {
    renderAdminList();
    adminModal.classList.add("open");
    adminModal.setAttribute("aria-hidden", "false");
  });

  function closeAdmin() {
    adminModal.classList.remove("open");
    adminModal.setAttribute("aria-hidden", "true");
  }

  closeAdminBtn.addEventListener("click", closeAdmin);
  adminModal.addEventListener("click", (e) => {
    if (e.target === adminModal) closeAdmin();
  });
}

const adminForm = document.getElementById("adminForm");
if (adminForm) {
  adminForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const newItem = {
      id: Date.now(),
      name: document.getElementById("itemName").value.trim(),
      price: Number(document.getElementById("itemPrice").value),
      category: document.getElementById("itemCategory").value,
      desc: document.getElementById("itemDesc").value.trim()
    };
    menuItems.unshift(newItem);
    saveMenu(menuItems);
    e.target.reset();
    renderMenu();
    renderAdminList();
  });
}

if (adminList) {
  adminList.addEventListener("click", (e) => {
    if (e.target.tagName !== "BUTTON") return;
    const id = Number(e.target.dataset.id);
    menuItems = menuItems.filter((item) => item.id !== id);
    saveMenu(menuItems);
    renderMenu();
    renderAdminList();
  });
}

const resetMenuBtn = document.getElementById("resetMenuBtn");
if (resetMenuBtn) {
  resetMenuBtn.addEventListener("click", () => {
    menuItems = [...DEFAULT_MENU];
    saveMenu(menuItems);
    renderMenu();
    renderAdminList();
  });
}

// Initial render
renderMenu();
