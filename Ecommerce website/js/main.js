// Main JavaScript - Common functions for all pages

// Products Data with PKR Prices
const products = [
  {
    id: 1,
    name: "Premium Leather Jacket",
    category: "Men's Fashion",
    price: 12999,
    oldPrice: 19999,
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    rating: 4.8,
    description: "High-quality genuine leather jacket with premium finish.",
    stock: 15,
  },
  {
    id: 2,
    name: "Designer Handbag",
    category: "Women's Fashion",
    price: 8999,
    oldPrice: 14999,
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    rating: 4.9,
    description: "Elegant designer handbag with multiple compartments.",
    stock: 8,
  },
  {
    id: 3,
    name: "Running Sneakers",
    category: "Footwear",
    price: 7999,
    oldPrice: 11999,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    rating: 4.7,
    description: "Comfortable running sneakers with advanced cushioning.",
    stock: 22,
  },
  {
    id: 4,
    name: "Classic Wristwatch",
    category: "Accessories",
    price: 14999,
    oldPrice: 24999,
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    rating: 4.9,
    description: "Luxury wristwatch with precision movement.",
    stock: 5,
  },
  {
    id: 5,
    name: "Casual Summer Dress",
    category: "Women's Fashion",
    price: 4999,
    oldPrice: 7999,
    image:
      "https://images.unsplash.com/photo-1567095761054-7a02e69e5c43?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    rating: 4.6,
    description: "Lightweight and comfortable summer dress.",
    stock: 18,
  },
  {
    id: 6,
    name: "Formal Business Suit",
    category: "Men's Fashion",
    price: 19999,
    oldPrice: 29999,
    image:
      "https://images.unsplash.com/photo-1594938374182-2512b7e0b60c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    rating: 4.8,
    description: "Professional business suit for formal occasions.",
    stock: 12,
  },
  {
    id: 7,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 8999,
    oldPrice: 12999,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    rating: 4.5,
    description: "Premium wireless headphones with noise cancellation.",
    stock: 25,
  },
  {
    id: 8,
    name: "Fitness Tracker",
    category: "Electronics",
    price: 5999,
    oldPrice: 8999,
    image:
      "https://images.unsplash.com/photo-1576243345690-4e4b79b63288?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    rating: 4.3,
    description: "Smart fitness tracker with heart rate monitor.",
    stock: 30,
  },
];

// Format price in Pakistani Rupees
function formatPricePKR(price) {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Cart management
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Save cart to localStorage
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

// Update cart count in navbar
function updateCartCount() {
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  const cartCountElements = document.querySelectorAll(".cart-count");

  cartCountElements.forEach((element) => {
    element.textContent = totalItems;
    element.style.display = totalItems > 0 ? "flex" : "none";
  });
}

// Add product to cart
function addToCart(productId, quantity = 1) {
  const product = products.find((p) => p.id === productId);

  if (!product) {
    showNotification("Product not found!", "danger");
    return;
  }

  // Check if product is already in cart
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
      quantity: quantity,
    });
  }

  saveCart();
  showNotification(`${product.name} added to cart!`, "success");
}

// Remove product from cart
function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
  showNotification("Item removed from cart", "info");
}

// Update cart quantity
function updateCartQuantity(productId, newQuantity) {
  if (newQuantity < 1) {
    removeFromCart(productId);
    return;
  }

  const item = cart.find((item) => item.id === productId);
  if (item) {
    item.quantity = newQuantity;
    saveCart();
  }
}

// Calculate cart totals
function calculateCartTotals() {
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const shipping = subtotal > 5000 ? 0 : 250;
  const tax = subtotal * 0.17; // 17% GST
  const total = subtotal + shipping + tax;

  return {
    subtotal: Math.round(subtotal),
    shipping: shipping,
    tax: Math.round(tax),
    total: Math.round(total),
  };
}

// Show notification
function showNotification(message, type = "success") {
  // Remove existing notifications
  const existingNotifications = document.querySelectorAll(
    ".custom-notification",
  );
  existingNotifications.forEach((notification) => notification.remove());

  // Create notification element
  const notification = document.createElement("div");
  notification.className = `custom-notification alert alert-${type} position-fixed`;
  notification.style.cssText = `
        top: 100px;
        right: 20px;
        z-index: 1060;
        min-width: 300px;
        animation: slideIn 0.3s ease;
    `;

  notification.innerHTML = `
        <div class="d-flex align-items-center">
            <i class="fas fa-${type === "success" ? "check-circle" : "exclamation-circle"} me-2"></i>
            <span>${message}</span>
            <button type="button" class="btn-close ms-auto" onclick="this.parentElement.parentElement.remove()"></button>
        </div>
    `;

  document.body.appendChild(notification);

  // Remove after 3 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      notification.style.animation = "slideOut 0.3s ease";
      setTimeout(() => notification.remove(), 300);
    }
  }, 3000);
}

// Theme management
function changeTheme(themeName) {
  const root = document.documentElement;
  let primary, secondary;

  switch (themeName) {
    case "red":
      primary = "#FF416C";
      secondary = "#FF4B2B";
      break;
    case "green":
      primary = "#11998e";
      secondary = "#38ef7d";
      break;
    case "orange":
      primary = "#f46b45";
      secondary = "#eea849";
      break;
    case "purple":
      primary = "#8E2DE2";
      secondary = "#4A00E0";
      break;
    case "dark":
      primary = "#0F2027";
      secondary = "#203A43";
      break;
    default: // default purple/blue
      primary = "#6a11cb";
      secondary = "#2575fc";
  }

  root.style.setProperty("--primary", primary);
  root.style.setProperty("--secondary", secondary);
  localStorage.setItem("selectedTheme", themeName);
}

// Load saved theme
function loadSavedTheme() {
  const savedTheme = localStorage.getItem("selectedTheme");
  if (savedTheme) {
    changeTheme(savedTheme);
  }
}

// Initialize page
document.addEventListener("DOMContentLoaded", function () {
  // Load saved theme
  loadSavedTheme();

  // Update cart count
  updateCartCount();

  // Initialize tooltips
  const tooltipTriggerList = [].slice.call(
    document.querySelectorAll('[data-bs-toggle="tooltip"]'),
  );
  tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
  });

  // Set active navigation link
  setActiveNavLink();

  // Initialize theme selector
  initThemeSelector();
});

// Set active navigation link
function setActiveNavLink() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll(".nav-link");

  navLinks.forEach((link) => {
    const linkHref = link.getAttribute("href");
    if (
      linkHref === currentPage ||
      (currentPage === "index.html" &&
        (linkHref === "index.html" || linkHref === "#" || linkHref === ""))
    ) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

// Initialize theme selector
function initThemeSelector() {
  const themeBtn = document.getElementById("themeBtn");
  const themeOptions = document.getElementById("themeOptions");

  if (themeBtn && themeOptions) {
    themeBtn.addEventListener("click", () => {
      themeOptions.style.display =
        themeOptions.style.display === "flex" ? "none" : "flex";
    });

    // Close theme selector when clicking outside
    document.addEventListener("click", (e) => {
      if (!themeBtn.contains(e.target) && !themeOptions.contains(e.target)) {
        themeOptions.style.display = "none";
      }
    });
  }
}

// Add CSS animations for notifications
const style = document.createElement("style");
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);
