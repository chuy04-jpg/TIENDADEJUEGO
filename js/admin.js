const adminLoginSection = document.getElementById("admin-login-section");
const adminLoginForm = document.getElementById("admin-login-form");
const adminLoginMessage = document.getElementById("admin-login-message");
const adminPanel = document.getElementById("admin-panel");
const adminLogoutBtn = document.getElementById("admin-logout-btn");
const purchasesList = document.getElementById("purchases-list");

const SESSION_KEY = "session";
const PURCHASES_KEY = "purchases";

const adminUser = "admin";
const adminPass = "admin123";

function saveSession(sessionObj) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(sessionObj));
}

function getSession() {
  return JSON.parse(localStorage.getItem(SESSION_KEY));
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

function getPurchases() {
  return JSON.parse(localStorage.getItem(PURCHASES_KEY) || "[]");
}

function showAdminPanel() {
  adminLoginSection.style.display = "none";
  adminPanel.style.display = "block";

  const purchases = getPurchases();
  if (purchases.length === 0) {
    purchasesList.textContent = "No hay compras aún.";
    return;
  }
  purchasesList.innerHTML = "";

  purchases.forEach((purchase, i) => {
    const div = document.createElement("div");
    div.className = "purchase-entry";
    div.innerHTML = `
      <strong>Compra #${i + 1}</strong><br/>
      Usuario: ${purchase.user}<br/>
      Fecha: ${purchase.date}<br/>
      Total: $${purchase.total.toFixed(2)}<br/>
      Items:
      <ul>
        ${purchase.items
          .map(
            (item) =>
              `<li>${item.name} - $${item.price.toFixed(2)}</li>`
          )
          .join("")}
      </ul>
    `;
    purchasesList.appendChild(div);
  });
}

adminLoginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const username = adminLoginForm["admin-username"].value.trim();
  const password = adminLoginForm["admin-password"].value.trim();

  if (username === adminUser && password === adminPass) {
    saveSession({ username: adminUser, role: "admin" });
    showAdminPanel();
  } else {
    adminLoginMessage.textContent = "Usuario o contraseña incorrectos.";
  }
});

adminLogoutBtn.addEventListener("click", () => {
  clearSession();
  adminLoginSection.style.display = "block";
  adminPanel.style.display = "none";
  adminLoginMessage.textContent = "";
});

window.onload = () => {
  const session = getSession();
  if (session && session.role === "admin") {
    showAdminPanel();
  } else {
    adminLoginSection.style.display = "block";
    adminPanel.style.display = "none";
  }
};
