// Sample Cart Data
const cart = [
  {
    id: 1,
    name: "Astrox 100zz Kurenai",
    price: 13000,
    quantity: 1,
    image: "https://via.placeholder.com/50?text=Astrox+100zz+Kurenai",
  },
  {
    id: 2,
    name: "Nanoflare Nextage",
    price: 8499,
    quantity: 1,
    image: "https://via.placeholder.com/50?text=Nanoflare+Nextage",
  },
];

// DOM Elements
const cartTableBody = document.getElementById("cart-table-body");
const subtotalElement = document.getElementById("subtotal");
const taxElement = document.getElementById("tax");
const totalElement = document.getElementById("total");

// Render Cart Items
function renderCart() {
  cartTableBody.innerHTML = "";
  let subtotal = 0;

  cart.forEach((item) => {
    const row = document.createElement("tr");

    // Product Name and Image
    row.innerHTML = `
      <td>
        <img src="${item.image}" alt="${
      item.name
    }" style="max-width: 50px; height: auto; margin-right: 10px;">
        ${item.name}
      </td>
      <td>₱${item.price.toFixed(2)}</td>
      <td>
        <div class="quantity-controls">
          <button onclick="updateQuantity(${item.id}, -1)">-</button>
          <span>${item.quantity}</span>
          <button onclick="updateQuantity(${item.id}, 1)">+</button>
        </div>
      </td>
      <td>₱${(item.price * item.quantity).toFixed(2)}</td>
      <td><button onclick="removeItem(${item.id})">Remove</button></td>
    `;

    cartTableBody.appendChild(row);

    // Update Subtotal
    subtotal += item.price * item.quantity;
  });

  // Calculate Totals
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  // Update UI
  subtotalElement.textContent = `₱${subtotal.toFixed(2)}`;
  taxElement.textContent = `₱${tax.toFixed(2)}`;
  totalElement.textContent = `₱${total.toFixed(2)}`;
}

// Update Quantity
function updateQuantity(id, change) {
  const item = cart.find((item) => item.id === id);
  if (item) {
    item.quantity = Math.max(1, item.quantity + change); // Prevent quantity from going below 1
    renderCart();
  }
}

// Remove Item
function removeItem(id) {
  const index = cart.findIndex((item) => item.id === id);
  if (index !== -1) {
    cart.splice(index, 1); // Remove the item
    renderCart();
  }
}

// Initial Render
renderCart();
