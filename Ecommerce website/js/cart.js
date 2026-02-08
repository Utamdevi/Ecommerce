// Cart page functionality

// Render cart items
function renderCartItems() {
  const cartItemsContainer = document.getElementById("cartItems");
  const cartSummaryContainer = document.getElementById("cartSummary");

  if (!cartItemsContainer) return;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
            <div class="text-center py-5">
                <i class="fas fa-shopping-cart fa-3x text-muted mb-3"></i>
                <h3>Your cart is empty</h3>
                <p class="text-muted mb-4">Add some products to your cart</p>
                <a href="products.html" class="btn btn-primary">Browse Products</a>
            </div>
        `;

    if (cartSummaryContainer) {
      cartSummaryContainer.innerHTML = "";
    }

    return;
  }

  // Render cart items
  cartItemsContainer.innerHTML = `
        <div class="table-responsive">
            <table class="table">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Total</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    ${cart
                      .map(
                        (item) => `
                        <tr>
                            <td>
                                <div class="d-flex align-items-center">
                                    <img src="${item.image}" class="cart-item-img me-3" alt="${item.name}">
                                    <div>
                                        <h6 class="mb-1">${item.name}</h6>
                                        <small class="text-muted">${item.category}</small>
                                    </div>
                                </div>
                            </td>
                            <td class="align-middle">
                                <span class="price-pkr">${formatPricePKR(item.price)}</span>
                            </td>
                            <td class="align-middle">
                                <div class="quantity-control">
                                    <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">
                                        <i class="fas fa-minus"></i>
                                    </button>
                                    <span class="quantity">${item.quantity}</span>
                                    <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">
                                        <i class="fas fa-plus"></i>
                                    </button>
                                </div>
                            </td>
                            <td class="align-middle">
                                <span class="price-pkr">${formatPricePKR(item.price * item.quantity)}</span>
                            </td>
                            <td class="align-middle">
                                <button class="btn btn-sm btn-outline-danger" onclick="removeFromCart(${item.id})">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </td>
                        </tr>
                    `,
                      )
                      .join("")}
                </tbody>
            </table>
        </div>
    `;

  // Render cart summary
  if (cartSummaryContainer) {
    const totals = calculateCartTotals();

    cartSummaryContainer.innerHTML = `
            <h4 class="mb-4">Order Summary</h4>
            <div class="d-flex justify-content-between mb-3">
                <span>Subtotal</span>
                <span class="price-pkr">${formatPricePKR(totals.subtotal)}</span>
            </div>
            <div class="d-flex justify-content-between mb-3">
                <span>Shipping</span>
                <span>${totals.shipping === 0 ? "FREE" : `<span class="price-pkr">${formatPricePKR(totals.shipping)}</span>`}</span>
            </div>
            <div class="d-flex justify-content-between mb-3">
                <span>Tax (17% GST)</span>
                <span class="price-pkr">${formatPricePKR(totals.tax)}</span>
            </div>
            <hr>
            <div class="d-flex justify-content-between mb-4">
                <h5>Total</h5>
                <h4 class="price-pkr">${formatPricePKR(totals.total)}</h4>
            </div>
            
            <a href="checkout.html" class="btn btn-primary btn-lg w-100 mb-3">
                <i class="fas fa-credit-card me-2"></i> Proceed to Checkout
            </a>
            <a href="products.html" class="btn btn-outline-primary w-100">
                Continue Shopping
            </a>
            
            ${
              totals.subtotal < 5000
                ? `
                <div class="alert alert-warning mt-4" role="alert">
                    <i class="fas fa-info-circle me-2"></i>
                    Add PKR ${formatPricePKR(5000 - totals.subtotal)} more to get free shipping!
                </div>
            `
                : `
                <div class="alert alert-success mt-4" role="alert">
                    <i class="fas fa-check-circle me-2"></i>
                    You've qualified for free shipping!
                </div>
            `
            }
        `;
  }
}

// Clear cart
function clearCart() {
  if (cart.length === 0) return;

  if (confirm("Are you sure you want to clear your cart?")) {
    cart = [];
    saveCart();
    renderCartItems();
    showNotification("Cart cleared successfully", "info");
  }
}

// Checkout function
function checkout() {
  if (cart.length === 0) {
    showNotification("Your cart is empty!", "warning");
    return false;
  }

  // Save order to localStorage for checkout page
  localStorage.setItem(
    "order",
    JSON.stringify({
      items: cart,
      totals: calculateCartTotals(),
      date: new Date().toISOString(),
    }),
  );

  return true;
}

// Initialize cart page
if (document.getElementById("cartItems")) {
  renderCartItems();
}

// Apply promo code
function applyPromoCode() {
  const promoCode = document
    .getElementById("promoCode")
    ?.value.trim()
    .toUpperCase();
  const validCodes = ["SAVE10", "STYLE20", "WELCOME25"];

  if (!promoCode) {
    showNotification("Please enter a promo code", "warning");
    return;
  }

  if (validCodes.includes(promoCode)) {
    showNotification(
      `Promo code "${promoCode}" applied successfully!`,
      "success",
    );
    // Here you would apply the discount to the cart
  } else {
    showNotification("Invalid promo code", "danger");
  }
}
