// Select DOM elements
const itemNameInput = document.getElementById("item-name");
const itemQuantityInput = document.getElementById("item-quantity");
const addToCartBtn = document.getElementById("add-to-cart-btn");

// Initialize cart from localStorage or create an empty array
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Function to save cart to localStorage
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Add item to cart
addToCartBtn.addEventListener("click", () => {
  const itemName = itemNameInput.value.trim();
  const itemQuantity = parseInt(itemQuantityInput.value, 10);

  // Validate input
  if (!itemName || itemQuantity <= 0) {
    alert("Please enter a valid item name and quantity.");
    return;
  }

  // Check if the item already exists in the cart
  const existingItem = cart.find((item) => item.name === itemName);
  if (existingItem) {
    existingItem.quantity += itemQuantity; // Update quantity
  } else {
    cart.push({ name: itemName, quantity: itemQuantity }); // Add new item
  }

  // Save the updated cart to localStorage
  saveCart();

  // Reset the input fields
  itemQuantityInput.value = 1;

  alert(`${itemName} added to cart!`);
});
