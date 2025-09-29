// Data Products
const products = [
  {
    id: 1,
    name: "Mochi Strawberry",
    category: "klasik",
    description: "Mochi lembut dengan isian krim strawberry segar yang manis",
    price: 15000,
    image: "https://images.unsplash.com/photo-1582716401301-b2407dc7563d?w=400",
    rating: 5,
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "Mochi Matcha Premium",
    category: "premium",
    description: "Mochi dengan matcha premium dari Kyoto, Jepang",
    price: 22000,
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400",
    rating: 5,
    badge: "Premium",
  },
  {
    id: 3,
    name: "Mochi Coklat Belgium",
    category: "premium",
    description: "Mochi dengan isian coklat Belgium yang meleleh di mulut",
    price: 20000,
    image: "https://images.unsplash.com/photo-1606312619070-d48b4cbc5bf0?w=400",
    rating: 5,
    badge: "Premium",
  },
  {
    id: 4,
    name: "Mochi Vanilla",
    category: "klasik",
    description: "Mochi klasik dengan isian krim vanilla yang lembut",
    price: 15000,
    image: "https://images.unsplash.com/photo-1587241321921-91a834d82ffc?w=400",
    rating: 4,
  },
  {
    id: 5,
    name: "Mochi Red Bean",
    category: "klasik",
    description: "Mochi tradisional dengan isian kacang merah manis Jepang",
    price: 16000,
    image: "https://images.unsplash.com/photo-1601970484935-8b44e0d5a6e2?w=400",
    rating: 5,
  },
  {
    id: 6,
    name: "Mochi Mango Tropical",
    category: "fusion",
    description: "Mochi dengan isian krim mangga tropical yang segar",
    price: 18000,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400",
    rating: 4,
    badge: "New",
  },
  {
    id: 7,
    name: "Mochi Taro Purple",
    category: "fusion",
    description: "Mochi unik dengan isian taro ungu yang creamy",
    price: 19000,
    image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=400",
    rating: 5,
  },
  {
    id: 8,
    name: "Mochi Durian",
    category: "fusion",
    description: "Mochi dengan isian durian asli yang legit dan manis",
    price: 25000,
    image: "https://images.unsplash.com/photo-1541599468348-e96984315921?w=400",
    rating: 4,
    badge: "Exclusive",
  },
  {
    id: 9,
    name: "Mochi Black Sesame",
    category: "premium",
    description: "Mochi dengan isian wijen hitam yang gurih dan manis",
    price: 21000,
    image: "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=400",
    rating: 5,
  },
];

let cart = [];
let currentFilter = "all";

// Display Products
function displayProducts(filter = "all") {
  const grid = document.getElementById("productGrid");
  const filteredProducts =
    filter === "all" ? products : products.filter((p) => p.category === filter);

  grid.innerHTML = filteredProducts
    .map(
      (product) => `
        <div class="product-card">
            ${
              product.badge
                ? `<div class="product-badge">${product.badge}</div>`
                : ""
            }
            <img src="${product.image}" alt="${
        product.name
      }" class="product-image">
            <div class="product-info">
                <div class="product-category">${product.category.toUpperCase()}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-desc">${product.description}</div>
                <div class="product-rating">${"⭐".repeat(product.rating)}</div>
                <div class="product-footer">
                    <div class="product-price">Rp ${product.price.toLocaleString(
                      "id-ID"
                    )}</div>
                    <button class="add-to-cart-btn" onclick="addToCart(${
                      product.id
                    })">
                        + Keranjang
                    </button>
                </div>
            </div>
        </div>
    `
    )
    .join("");
}

// Filter Category
function filterCategory(category) {
  currentFilter = category;
  displayProducts(category);

  document.querySelectorAll(".category-btn").forEach((btn) => {
    btn.classList.remove("active");
  });
  event.target.classList.add("active");
}

// Add to Cart
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();
  showToast(`${product.name} ditambahkan ke keranjang!`);
}

// Update Cart
function updateCart() {
  const badge = document.getElementById("cartBadge");
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  badge.textContent = totalItems;

  updateCartModal();
}

// Update Cart Modal
function updateCartModal() {
  const cartBody = document.getElementById("cartBody");

  if (cart.length === 0) {
    cartBody.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <h3>Keranjang Belanja Kosong</h3>
                <p>Yuk, mulai belanja mochi favoritmu!</p>
            </div>
        `;
    return;
  }

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const ongkir = 10000;
  const total = subtotal + ongkir;

  cartBody.innerHTML = `
        ${cart
          .map(
            (item) => `
            <div class="cart-item">
                <img src="${item.image}" alt="${
              item.name
            }" class="cart-item-image">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">Rp ${item.price.toLocaleString(
                      "id-ID"
                    )}</div>
                </div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="updateQuantity(${
                      item.id
                    }, -1)">-</button>
                    <span class="qty-display">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${
                      item.id
                    }, 1)">+</button>
                    <button class="remove-item-btn" onclick="removeItem(${
                      item.id
                    })">Hapus</button>
                </div>
            </div>
        `
          )
          .join("")}
        
        <div class="cart-summary">
            <div class="summary-row">
                <span>Subtotal:</span>
                <span>Rp ${subtotal.toLocaleString("id-ID")}</span>
            </div>
            <div class="summary-row">
                <span>Ongkir:</span>
                <span>Rp ${ongkir.toLocaleString("id-ID")}</span>
            </div>
            <div class="summary-total">
                <div class="summary-row">
                    <span>Total:</span>
                    <span>Rp ${total.toLocaleString("id-ID")}</span>
                </div>
            </div>
            <button class="checkout-btn" onclick="checkout()">
                📱 Pesan via WhatsApp
            </button>
        </div>
    `;
}

// Update Quantity
function updateQuantity(productId, change) {
  const item = cart.find((i) => i.id === productId);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeItem(productId);
    } else {
      updateCart();
    }
  }
}

// Remove Item
function removeItem(productId) {
  cart = cart.filter((item) => item.id !== productId);
  updateCart();
  showToast("Item dihapus dari keranjang");
}

// Toggle Cart Modal
function toggleCart() {
  const modal = document.getElementById("cartModal");
  modal.classList.toggle("active");
}

// Show Toast
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// Checkout
function checkout() {
  if (cart.length === 0) {
    showToast("Keranjang belanja masih kosong!");
    return;
  }

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const ongkir = 10000;
  const total = subtotal + ongkir;

  let message = "*🍡 PESANAN MOCHI HEAVEN*\n\n";
  message += "*Detail Pesanan:*\n";
  message += "━━━━━━━━━━━━━━━━━━\n";

  cart.forEach((item, index) => {
    message += `\n${index + 1}. *${item.name}*\n`;
    message += `   Jumlah: ${item.quantity} pcs\n`;
    message += `   Harga: Rp ${item.price.toLocaleString("id-ID")}\n`;
    message += `   Subtotal: Rp ${(item.price * item.quantity).toLocaleString(
      "id-ID"
    )}\n`;
  });

  message += "\n━━━━━━━━━━━━━━━━━━\n";
  message += `Subtotal: Rp ${subtotal.toLocaleString("id-ID")}\n`;
  message += `Ongkir: Rp ${ongkir.toLocaleString("id-ID")}\n`;
  message += `*Total: Rp ${total.toLocaleString("id-ID")}*\n\n`;
  message += "_Terima kasih telah berbelanja di Mochi Heaven!_ 🍡✨";

  const encodedMessage = encodeURIComponent(message);
  const phoneNumber = "6283818706259"; // GANTI DENGAN NOMOR WA ANDA
  const waURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  window.open(waURL, "_blank");

  showToast("Mengarahkan ke WhatsApp...");
  setTimeout(() => {
    cart = [];
    updateCart();
    toggleCart();
  }, 1000);
}

// Close modal when clicking outside
window.onclick = function (event) {
  const modal = document.getElementById("cartModal");
  if (event.target === modal) {
    toggleCart();
  }
};

// Initialize
displayProducts();
updateCart();
