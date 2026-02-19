const addToCartBtn = document.getElementById("add-to-cart-btn");
const productName = document.getElementById("product-name").innerText;
const productPrice = document.getElementById("product-price").innerText;
const productImage = document.getElementById("product-image").src;
const quantityInput = document.getElementById("quantity");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

addToCartBtn.addEventListener("click", () => {
  const quantity = parseInt(quantityInput.value, 10);

  if (!productName || !productPrice || quantity <= 0) {
    alert("Please enter a valid quantity.");
    return;
  }

  const existingItem = cart.find((item) => item.name === productName);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      name: productName,
      price: productPrice,
      img: productImage,
      quantity: quantity,
    });
  }

  saveCart();

  quantityInput.value = 1;

  alert(`${productName} added to cart!`);
});
