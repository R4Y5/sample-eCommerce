// Select DOM elements
const cartItemsContainer = document.getElementById("cart-items");
const checkoutBtn = document.getElementById("checkout-btn");

// Retrieve cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Function to save cart to localStorage
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Function to render cart items
function renderCart() {
  // Clear the cart container
  cartItemsContainer.innerHTML = "";

  // Loop through the cart array and display each item
  cart.forEach((item, index) => {
    const cartItemDiv = document.createElement("div");
    cartItemDiv.classList.add("cart-item");
    cartItemDiv.innerHTML = `
      <span>${item.name} - Quantity: ${item.quantity}</span>
      <div class="quantity-controls">
        <button onclick="increaseQuantity(${index})">+</button>
        <button onclick="decreaseQuantity(${index})">-</button>
        <button onclick="removeFromCart(${index})">Remove</button>
      </div>
    `;
    cartItemsContainer.appendChild(cartItemDiv);
  });
}

// Function to increase the quantity of an item
function increaseQuantity(index) {
  cart[index].quantity += 1; // Increase quantity by 1
  saveCart(); // Save the updated cart to localStorage
  renderCart(); // Re-render the cart
}

// Function to decrease the quantity of an item
function decreaseQuantity(index) {
  if (cart[index].quantity > 1) {
    cart[index].quantity -= 1; // Decrease quantity by 1
  } else {
    removeFromCart(index); // Remove the item if quantity reaches 0
    return;
  }
  saveCart(); // Save the updated cart to localStorage
  renderCart(); // Re-render the cart
}

// Function to remove an item from the cart
function removeFromCart(index) {
  cart.splice(index, 1); // Remove the item at the given index
  saveCart(); // Save the updated cart to localStorage
  renderCart(); // Re-render the cart
}

// Handle Checkout
checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  // Simulate checkout process
  alert(`Thank you for your purchase! You bought ${cart.length} items.`);
  cart = []; // Clear the cart
  saveCart(); // Save the empty cart to localStorage
  renderCart(); // Re-render the cart
});

// Initial render of the cart
renderCart();
