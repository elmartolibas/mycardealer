const inventory = [
  {
    name: "Honda Civic 2022",
    price: 22000,
    category: "Sedan",
    img: "https://images.unsplash.com/photo-1618842440018-51bff0d83c2d?auto=format&fit=crop&w=800&q=60"
  },
  {
    name: "Toyota Hilux",
    price: 28000,
    category: "Pickup",
    img: "https://images.unsplash.com/photo-1620891549027-6db098dfb92a?auto=format&fit=crop&w=800&q=60"
  },
  {
    name: "Ford Explorer",
    price: 35000,
    category: "SUV",
    img: "https://images.unsplash.com/photo-1606605366352-7b75cb0c42f7?auto=format&fit=crop&w=800&q=60"
  }
];

let cart = JSON.parse(localStorage.getItem("cart") || "[]");
let currentFilter = "All";

function renderMenu() {
  const grid = document.getElementById("menuGrid");
  const search = document.getElementById("search").value.toLowerCase();
  grid.innerHTML = "";
  inventory
    .filter(item =>
      (currentFilter === "All" || item.category === currentFilter) &&
      item.name.toLowerCase().includes(search)
    )
    .forEach((item, i) => {
      const div = document.createElement("div");
      div.className = "card";
      div.innerHTML = `
        <img src="${item.img}" alt="${item.name}">
        <h3>${item.name}</h3>
        <div class="small">${item.category}</div>
        <div class="price">$${item.price.toLocaleString()}</div>
        <button class="btn" onclick="addToCart(${i})">Add to Cart</button>
      `;
      grid.appendChild(div);
    });
}

function filterCategory(cat) {
  currentFilter = cat;
  renderMenu();
}

function addToCart(i) {
  cart.push(inventory[i]);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function renderCart() {
  const box = document.getElementById("cartItems");
  box.innerHTML = "";
  let total = 0;
  cart.forEach((item, i) => {
    total += item.price;
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <span>${item.name}</span>
      <span>$${item.price.toLocaleString()}</span>
      <button onclick="removeCart(${i})">x</button>
    `;
    box.appendChild(div);
  });
  document.getElementById("cartTotal").innerText = `$${total.toLocaleString()}`;
}

function removeCart(i) {
  cart.splice(i, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function clearCart() {
  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function checkout() {
  document.getElementById("checkoutMsg").innerText = "Checkout complete (demo only)";
  clearCart();
}

document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  document.getElementById("contactStatus").innerText = "Message sent (demo only)";
  e.target.reset();
});

document.getElementById("year").innerText = new Date().getFullYear();
renderMenu();
renderCart();
