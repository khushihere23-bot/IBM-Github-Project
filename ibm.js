function makeFoodSvg(bgColor, accentColor, label) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="240" viewBox="0 0 400 240">
      <rect width="400" height="240" fill="${bgColor}" />
      <circle cx="200" cy="105" r="58" fill="${accentColor}" opacity="0.2" />
      <circle cx="200" cy="105" r="42" fill="${accentColor}" />
      <text x="200" y="114" text-anchor="middle" font-size="36" fill="#ffffff" font-family="sans-serif">${label}</text>
      <text x="200" y="195" text-anchor="middle" font-size="16" font-weight="bold" fill="#374151" font-family="sans-serif">Campus Bites</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const menuItems = [
  {
    id: 1,
    name: "Veg Cheese Sandwich",
    price: 50,
    image: makeFoodSvg("#fff7ed", "#ea580c", "🥪")
  },
  {
    id: 2,
    name: "Masala Samosa (2 pcs)",
    price: 30,
    image: makeFoodSvg("#fefce8", "#ca8a04", "🥟")
  },
  {
    id: 3,
    name: "Paneer Roll",
    price: 70,
    image: makeFoodSvg("#fef2f2", "#dc2626", "🌯")
  },
  {
    id: 4,
    name: "Cold Coffee",
    price: 45,
    image: makeFoodSvg("#f5f3ff", "#7c3aed", "🥤")
  },
  {
    id: 5,
    name: "Masala Maggi",
    price: 40,
    image: makeFoodSvg("#ecfdf5", "#059669", "🍜")
  },
  {
    id: 6,
    name: "French Fries",
    price: 55,
    image: makeFoodSvg("#fffbeb", "#d97706", "🍟")
  }
];

// Map of itemId -> { item, quantity }
let cart = {};

const menuGridEl = document.getElementById("menu-grid");
const cartItemsEl = document.getElementById("cart-items");
const totalAmountEl = document.getElementById("total-amount");
const cartCountEl = document.getElementById("cart-count");
const clearCartBtn = document.getElementById("clear-cart-btn");

function formatPrice(amount) {
  return `₹${amount.toFixed(2)}`;
}

function renderMenu() {
  menuGridEl.innerHTML = "";

  menuItems.forEach((item) => {
    const card = document.createElement("article");
    card.className = "food-card";

    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}" />
      <div class="food-body">
        <div>
          <h3 class="food-title">${item.name}</h3>
          <p class="food-price">${formatPrice(item.price)}</p>
        </div>
        <button type="button" class="btn btn-add" data-id="${item.id}">
          Add to Cart
        </button>
      </div>
    `;

    card.querySelector(".btn-add").addEventListener("click", () => {
      addToCart(item.id);
    });

    menuGridEl.appendChild(card);
  });
}

function addToCart(itemId) {
  const food = menuItems.find((entry) => entry.id === itemId);
  if (!food) return;

  if (cart[itemId]) {
    cart[itemId].quantity += 1;
  } else {
    cart[itemId] = { item: food, quantity: 1 };
  }

  renderCart();
}

function removeFromCart(itemId) {
  if (!cart[itemId]) return;

  if (cart[itemId].quantity > 1) {
    cart[itemId].quantity -= 1;
  } else {
    delete cart[itemId];
  }

  renderCart();
}

function clearCart() {
  cart = {};
  renderCart();
}

function renderCart() {
  const entries = Object.values(cart);
  cartItemsEl.innerHTML = "";

  if (entries.length === 0) {
    cartItemsEl.innerHTML =
      '<li class="empty-cart">Your cart is empty. Add items from the menu!</li>';
    totalAmountEl.textContent = formatPrice(0);
    cartCountEl.textContent = "0 items in cart";
    return;
  }

  let totalBill = 0;
  let totalCount = 0;

  entries.forEach(({ item, quantity }) => {
    const subtotal = item.price * quantity;
    totalBill += subtotal;
    totalCount += quantity;

    const li = document.createElement("li");
    li.className = "cart-item";

    li.innerHTML = `
      <div class="cart-item-info">
        <span class="cart-item-name">${item.name}</span>
        <span class="cart-item-meta">${formatPrice(item.price)} × ${quantity}</span>
      </div>
      <div class="cart-item-actions">
        <span class="cart-item-subtotal">${formatPrice(subtotal)}</span>
        <button type="button" class="btn btn-remove" aria-label="Remove ${item.name}">
          Remove
        </button>
      </div>
    `;

    li.querySelector(".btn-remove").addEventListener("click", () => {
      removeFromCart(item.id);
    });

    cartItemsEl.appendChild(li);
  });

  totalAmountEl.textContent = formatPrice(totalBill);
  cartCountEl.textContent = `${totalCount} ${totalCount === 1 ? "item" : "items"} in cart`;
}

clearCartBtn.addEventListener("click", clearCart);

renderMenu();
renderCart();