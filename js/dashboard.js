const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxkLcEk02rgp5rMzRDer8oP3AdGUpXXyW4A2UBjKOgUXdDfOUo3cRzLcN-2BcxHndh2/exec"; // 🔴 VERY IMPORTANT
const locationValue = localStorage.getItem("location");
let cart = [];

/* ===============================
   RENDER MENU (MATCHES menu.js)
================================ */

function renderMenu(categoryText, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";

  menu
    .filter(item => item.category.toLowerCase() === categoryText.toLowerCase())
    .forEach(item => {
      const safeId = item.category.replace(/\s/g, "") + item.name.replace(/\s/g, "");

      const div = document.createElement("div");
      div.className = "menu-item";

      div.innerHTML = `
        <span>${item.name} -  (₹${item.price})</span>
        <div class="qty-controls">
          <button onclick="changeQty('${safeId}', '${item.name}', ${item.price}, -1)">−</button>
          <span id="qty-${safeId}">0</span>
          <button onclick="changeQty('${safeId}', '${item.name}', ${item.price}, 1)">+</button>
        </div>
      `;

      container.appendChild(div);
    });
}

/* ===============================
   CHANGE QUANTITY (NO COLLISION)
================================ */
function changeQty(id, name, price, change) {
  let item = cart.find(i => i.id === id);

  if (!item && change > 0) {
    item = { id, name, price, qty: 0 };
    cart.push(item);
  }

  if (!item) return;

  item.qty += change;

  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
    item.qty = 0;
  }

  document.getElementById("qty-" + id).innerText = item.qty;
  calculateTotal();
}

/* ===============================
   TOTAL
================================ */
function calculateTotal() {
  let total = 0;
  cart.forEach(i => total += i.price * i.qty);

  const discount = Number(document.getElementById("discount").value);
  total -= total * discount / 100;

  document.getElementById("total").innerText = total.toFixed(2);
}

/* ===============================
   SAVE ORDER
================================ */
function saveOrder() {
  if (cart.length === 0) {
    alert("Please add at least one item");
    return;
  }

  const dob = document.getElementById("dob").value;
  const reminderDate = dob
    ? new Date(new Date(dob).setDate(new Date(dob).getDate() - 5))
        .toISOString().split("T")[0]
    : "";

  fetch(SCRIPT_URL, {
    method: "POST",
    body: JSON.stringify({
      location: locationValue,
      customerName: document.getElementById("customerName").value,
      phone: document.getElementById("phone").value,
      birthDate: dob,
      reminderDate: reminderDate,
      items: JSON.stringify(cart),
      discount: document.getElementById("discount").value,
      total: document.getElementById("total").innerText
    })
  }).then(() => {
    alert("Order Saved Successfully ✅");
    location.reload();
  });
}

/* ===============================
   HISTORY
================================ */
function openHistory() {
  window.location.href = "history.html";
}

/* ===============================
   INITIAL LOAD (EXACT MATCH)
================================ */
renderMenu("No-Bake Cheesecake", "noBake");
renderMenu("Baked Cheesecake", "baked");
renderMenu("Tiramisu", "tiramisu");
renderMenu("brownies", "brownies");