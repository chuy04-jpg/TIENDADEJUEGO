const productsData = [
  {
    id: 1,
    name: "Horizon Forbidden West",
    price: 59.99,
    img: "https://upload.wikimedia.org/wikipedia/en/3/3e/Horizon_Forbidden_West_cover_art.jpg",
  },
  {
    id: 2,
    name: "Spider-Man: Miles Morales",
    price: 49.99,
    img: "https://upload.wikimedia.org/wikipedia/en/0/0d/Spider-Man_Miles_Morales_cover.jpg",
  },
  {
    id: 3,
    name: "Ratchet & Clank: Rift Apart",
    price: 69.99,
    img: "https://upload.wikimedia.org/wikipedia/en/2/2a/Ratchet_and_Clank_Rift_Apart_cover_art.jpg",
  },

  {
    id: 4,
    name: "God of War Ragnarok",
    price: 69.99,
    img: "https://upload.wikimedia.org/wikipedia/en/2/2a/Ratchet_and_Clank_Rift_Apart_cover_art.jpg",
  },

    {
    id: 5,
    name: "Elden Ring",
    price: 69.99,
    img: "https://upload.wikimedia.org/wikipedia/en/2/2a/Ratchet_and_Clank_Rift_Apart_cover_art.jpg",
  },

    {
    id: 6,
    name: "Dark Souls",
    price: 49.99,
    img: "https://upload.wikimedia.org/wikipedia/en/2/2a/Ratchet_and_Clank_Rift_Apart_cover_art.jpg",
  },

    {
    id: 7,
    name: "Undertale",
    price: 4.99,
    img: "https://upload.wikimedia.org/wikipedia/en/2/2a/Ratchet_and_Clank_Rift_Apart_cover_art.jpg",
  },

    {
    id: 8,
    name: "Minecraft",
    price: 19.99,
    img: "https://upload.wikimedia.org/wikipedia/en/2/2a/Ratchet_and_Clank_Rift_Apart_cover_art.jpg",
  },

];

// DOM elements
const loginSection = document.getElementById("login-section");
const storeSection = document.getElementById("store-section");
const loginForm = document.getElementById("login-form");
const loginMessage = document.getElementById("login-message");
const logoutBtn = document.getElementById("logout-btn");
const productsContainer = document.getElementById("products");
const cartContainer = document.getElementById("cart");
const totalContainer = document.getElementById("total");
const buyAllBtn = document.getElementById("buy-all-btn");

let cart = [];

const USERS_KEY = "users";
const SESSION_KEY = "session";
const PURCHASES_KEY = "purchases";

function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getSession() {
  return JSON.parse(localStorage.getItem(SESSION_KEY));
}

function saveSession(sessionObj) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(sessionObj));
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

function getPurchases() {
  return JSON.parse(localStorage.getItem(PURCHASES_KEY) || "[]");
}

function savePurchases(purchases) {
  localStorage.setItem(PURCHASES_KEY, JSON.stringify(purchases));
}

function renderProducts() {
  productsContainer.innerHTML = "";
  productsData.forEach((product) => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${product.img}" alt="${product.name}" />
      <h4>${product.name}</h4>
      <p>$${product.price.toFixed(2)}</p>
      <button data-id="${product.id}">Agregar al carrito</button>
    `;
    productsContainer.appendChild(div);
  });
}

function renderCart() {
  cartContainer.innerHTML = "";
  if (cart.length === 0) {
    cartContainer.textContent = "El carrito está vacío.";
    totalContainer.textContent = "";
    buyAllBtn.style.display = "none";
    return;
  }
  let total = 0;
  cart.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      ${item.name} - $${item.price.toFixed(2)}
      <button data-index="${index}">X</button>
    `;
    cartContainer.appendChild(div);
    total += item.price;
  });
  totalContainer.textContent = `Total: $${total.toFixed(2)}`;
  buyAllBtn.style.display = "block";
}

productsContainer.addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON") {
    const id = parseInt(e.target.dataset.id);
    const product = productsData.find((p) => p.id === id);
    if (product) {
      cart.push(product);
      renderCart();
    }
  }
});

cartContainer.addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON") {
    const index = parseInt(e.target.dataset.index);
    cart.splice(index, 1);
    renderCart();
  }
});

buyAllBtn.addEventListener("click", () => {
  if (cart.length === 0) return;
  const session = getSession();
  if (!session) {
    alert("Debe iniciar sesión para comprar.");
    return;
  }
  const purchases = getPurchases();
  const newPurchase = {
    user: session.username,
    date: new Date().toLocaleString(),
    items: [...cart],
    total: cart.reduce((acc, item) => acc + item.price, 0),
  };
  purchases.push(newPurchase);
  savePurchases(purchases);
  alert("Compra realizada con éxito. Gracias!");
  cart = [];
  renderCart();
});

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const username = loginForm.username.value.trim();
  const password = loginForm.password.value.trim();

  if (!username || !password) {
    loginMessage.textContent = "Ingrese usuario y contraseña.";
    return;
  }

  if (username === "admin") {
    loginMessage.textContent =
      "Acceso para administrador solo en la página de administración.";
    return;
  }

  let users = getUsers();
  let user = users.find((u) => u.username === username);

  if (user) {
    if (user.password === password) {
      loginMessage.textContent = "Inicio de sesión correcto.";
      saveSession({ username, role: "user" });
      initStore();
    } else {
      loginMessage.textContent = "Contraseña incorrecta.";
    }
  } else {
    users.push({ username, password });
    saveUsers(users);
    loginMessage.textContent = "Usuario registrado y sesión iniciada.";
    saveSession({ username, role: "user" });
    initStore();
  }

  loginForm.reset();
});

function initStore() {
  const session = getSession();
  if (session && session.role === "user") {
    showStore();
  } else {
    showLogin();
  }
}

function showStore() {
  loginSection.style.display = "none";
  storeSection.style.display = "block";
  renderProducts();
  renderCart();
}

function showLogin() {
  loginSection.style.display = "block";
  storeSection.style.display = "none";
  loginMessage.textContent = "";
  cart = [];
  renderCart();
}

logoutBtn.addEventListener("click", () => {
  clearSession();
  showLogin();
});

initStore();




const logoutBtnNav = document.getElementById("logout-btn-nav");
if (logoutBtnNav) {
  logoutBtnNav.addEventListener("click", () => {
    clearSession();
    showLogin();
  });
}
