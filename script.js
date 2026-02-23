const products = [
  { 
    id: 1, 
    name: "Es Blewah Jelly (Medium)", 
    price: 8000, 
    img: "Jelly Medium Banner.png",
    desc: "Segarnya es blewah dengan jelly kenyal dalam cup sedang."
  },
  { 
    id: 2, 
    name: "Es Blewah Jelly (Large)", 
    price: 10000, 
    img: "Jelly Large Banner.png",
    desc: "Porsi jumbo! es Blewah jelly dalam cup besar."
  },
  { 
    id: 3, 
    name: "Es Blewah Klasik (Medium)", 
    price: 5000, 
    img: "Klasik Medium Banner.png",
    desc: "Original es blewah segar tanpa jelly dalam cup sedang."
  },
  { 
    id: 4, 
    name: "Es Blewah Klasik (Large)", 
    price: 8000, 
    img: "Klasik Large Banner.png",
    desc: "Original es blewah segar tanpa jelly dalam cup besar."
  }
];

let cart = JSON.parse(localStorage.getItem("LILITEAM_CART")) || [];

function renderProducts() {
  const container = document.getElementById("product-list");
  if (!container) return;

  container.innerHTML = products.map(p => `
    <div class="p-card">
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <div class="p-footer">
        <span class="price">Rp ${p.price.toLocaleString("id-ID")}</span>
        <button class="add-btn" onclick="addToCart(${p.id})">+ Pesan</button>
      </div>
    </div>
  `).join("");
}

function updateCartUI() {
  const container = document.getElementById("cart-items-container");
  const countLabel = document.getElementById("cart-count");
  const totalLabel = document.getElementById("cart-total-amount");

  countLabel.innerText = cart.length;

  if (cart.length === 0) {
    container.innerHTML = `<p style="text-align:center; padding:30px; color:#bdc3c7;">Keranjang kosong</p>`;
    totalLabel.innerText = "Rp 0";
  } else {
    let total = 0;
    container.innerHTML = cart.map((item, index) => {
      total += item.price;
      return `
        <div class="cart-item" style="display: flex; align-items: center; gap: 12px; margin-bottom: 15px; border-bottom: 1px solid #f2f2f2; padding-bottom: 10px;">
          <img src="${item.img}" alt="${item.name}" style="width: 50px; border-radius: 10px;">
          <div style="flex:1">
            <h4 style="font-size:13px; color: #2c3e50;">${item.name}</h4>
            <p style="font-size:12px; color: #27ae60; font-weight: 700;">Rp ${item.price.toLocaleString("id-ID")}</p>
          </div>
          <i class="fa-solid fa-trash-can" onclick="removeFromCart(${index})" style="color:#e74c3c; cursor:pointer; font-size: 14px;"></i>
        </div>
      `;
    }).join("");
    totalLabel.innerText = `Rp ${total.toLocaleString("id-ID")}`;
  }
  localStorage.setItem("LILITEAM_CART", JSON.stringify(cart));
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  updateCartUI();
  openCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

function openCart() {
  document.getElementById("cart-sidebar").classList.add("active");
  document.getElementById("cart-overlay").style.display = "block";
}

function closeCart() {
  document.getElementById("cart-sidebar").classList.remove("active");
  document.getElementById("cart-overlay").style.display = "none";
}

function processCheckoutAll() {
  if (cart.length === 0) return alert("Keranjang belanja Anda kosong!");
  const pesan = cart.map(i => `- ${i.name}`).join("%0A");
  const total = cart.reduce((a, b) => a + b.price, 0);
  window.open(`https://wa.me/6283140151386?text=Halo Kak! Saya ingin pesan:%0A${pesan}%0A%0ATotal: Rp ${total.toLocaleString("id-ID")}`, "_blank");
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  updateCartUI();
});
const headers = document.querySelectorAll(".acc-header");

headers.forEach(header => {
    header.addEventListener("click", () => {
        const item = header.parentElement;
        item.classList.toggle("active");
    });
});