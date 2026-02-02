// GET DOM ELEMENTS
const orderForm = document.getElementById("orderForm");
const userName = document.getElementById("userName");
const userPhone = document.getElementById("userPhone");
const fishName = document.getElementById("fishName");
const fishKg = document.getElementById("fishKg");
const orderList = document.getElementById("orderList");
const errorMsg = document.getElementById("errorMsg");

// LOAD SAVED ORDERS WHEN PAGE LOADS
window.addEventListener("DOMContentLoaded", () => {
  const savedOrders = localStorage.getItem("fishOrders");
  if (savedOrders) {
    orderList.innerHTML = savedOrders;
  }
});

// SAVE ORDERS TO LOCAL STORAGE
function saveOrders() {
  localStorage.setItem("fishOrders", orderList.innerHTML);
}

// FORM SUBMIT EVENT
orderForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = userName.value.trim();
  const phone = userPhone.value.trim();
  const fish = fishName.value.trim();
  const kg = Number(fishKg.value);

  // INPUT VALIDATION
  if (name.length < 3 || phone.length < 6 || fish.length < 2 || kg <= 0) {
    errorMsg.classList.remove("hidden");
    return;
  }

  errorMsg.classList.add("hidden");

  // CREATE ORDER ITEM
  const li = document.createElement("li");
  li.className =
    "border border-blue-300 bg-blue-50 rounded-lg p-3 text-sm";

  li.innerHTML = `
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>Fish:</strong> ${fish}</p>
    <p><strong>KG:</strong> ${kg}</p>
  `;

  // ADD TO DOM
  orderList.appendChild(li);

  // SAVE & CLEAR INPUTS
  saveOrders();
  userName.value = "";
  userPhone.value = "";
  fishName.value = "";
  fishKg.value = "";
});