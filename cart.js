let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItemsContainer = document.getElementById("cart-items");
const totalPriceElement = document.getElementById("total-price");

function calculateTotalPrice() {
  const totalPrice = cart.reduce((sum, item) => {
    const price = parseFloat(item.price.replace(/[^0-9.-]+/g, ""));
    return sum + price * item.quantity;
  }, 0);
  totalPriceElement.textContent = `₱${totalPrice.toFixed(2)}`;
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  calculateTotalPrice();
}

function renderCart() {
  cartItemsContainer.innerHTML = "";

  cart.forEach((item, index) => {
    const cartRow = document.createElement("tr");
    cartRow.innerHTML = `
          <td>
            <div class="cart-info">
              <img src="${item.img}" alt="${item.name}">
              <div>
                <p>${item.name}</p>
                <small>Price: ${item.price}</small>
                <br>
                <a href="#" onclick="removeFromCart(${index})">Remove</a>
              </div>
            </div>
          </td>
          <td><input type="number" value="${
            item.quantity
          }" min="1" onchange="updateQuantity(${index}, this.value)"></td>
          <td id="subtotal-${index}">₱${(
      parseFloat(item.price.replace(/[^0-9.-]+/g, "")) * item.quantity
    ).toFixed(2)}</td>
        `;
    cartItemsContainer.appendChild(cartRow);
  });

  calculateTotalPrice();
}

function updateQuantity(index, newQuantity) {
  const quantity = parseInt(newQuantity, 10);
  if (quantity > 0) {
    cart[index].quantity = quantity;
    saveCart();
    renderCart();
  }
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

renderCart();
