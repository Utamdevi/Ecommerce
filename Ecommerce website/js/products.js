// Products page functionality

// Render product cards
function renderProductCards(productsToRender, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = productsToRender
    .map(
      (product) => `
        <div class="product-card">
            <div class="product-img-container">
                <img src="${product.image}" class="product-img" alt="${product.name}">
                ${
                  product.oldPrice
                    ? `
                    <span class="badge-discount">
                        Save ${Math.round((1 - product.price / product.oldPrice) * 100)}%
                    </span>
                `
                    : ""
                }
                ${product.stock < 10 ? '<span class="badge-new">Low Stock</span>' : ""}
            </div>
            <div class="product-body">
                <div class="product-category">${product.category}</div>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <div class="product-price">
                        <span class="current-price price-pkr">${formatPricePKR(product.price)}</span>
                        ${
                          product.oldPrice
                            ? `
                            <span class="old-price price-pkr">${formatPricePKR(product.oldPrice)}</span>
                        `
                            : ""
                        }
                    </div>
                    <div class="rating">
                        <i class="fas fa-star"></i> ${product.rating}
                    </div>
                </div>
                
                <div class="product-actions">
                    <button class="btn btn-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-cart-plus me-2"></i> Add to Cart
                    </button>
                    <a href="product-detail.html?id=${product.id}" class="btn btn-outline-primary btn-view" 
                       data-bs-toggle="tooltip" title="View Details">
                        <i class="fas fa-eye"></i>
                    </a>
                </div>
            </div>
        </div>
    `,
    )
    .join("");
}

// Render featured products on home page
function renderFeaturedProducts() {
  const featuredProducts = products.slice(0, 4);
  renderProductCards(featuredProducts, "featuredProducts");
}

// Render all products on products page
function renderAllProducts() {
  renderProductCards(products, "productsContainer");
}

// Render hot deals
function renderHotDeals() {
  const hotDeals = products.filter((p) => p.oldPrice).slice(0, 3);
  renderProductCards(hotDeals, "hotDeals");
}

// Render related products
function renderRelatedProducts(currentProductId) {
  const currentProduct = products.find((p) => p.id === currentProductId);
  if (!currentProduct) return;

  const related = products
    .filter(
      (p) =>
        p.category === currentProduct.category && p.id !== currentProductId,
    )
    .slice(0, 4);

  renderProductCards(related, "relatedProducts");
}

// Load product detail
function loadProductDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = parseInt(urlParams.get("id"));

  if (!productId) {
    window.location.href = "products.html";
    return;
  }

  const product = products.find((p) => p.id === productId);

  if (!product) {
    document.getElementById("productDetail").innerHTML = `
            <div class="text-center py-5">
                <i class="fas fa-exclamation-circle fa-3x text-warning mb-3"></i>
                <h3>Product not found</h3>
                <p class="text-muted">The product you're looking for doesn't exist.</p>
                <a href="products.html" class="btn btn-primary">Browse Products</a>
            </div>
        `;
    return;
  }

  // Update page title
  document.title = `${product.name} - StyleHub`;

  // Render product detail
  document.getElementById("productDetail").innerHTML = `
        <div class="row">
            <div class="col-lg-6">
                <div class="product-img-container mb-4">
                    <img src="${product.image}" class="product-img rounded" alt="${product.name}">
                </div>
            </div>
            <div class="col-lg-6">
                <nav aria-label="breadcrumb">
                    <ol class="breadcrumb">
                        <li class="breadcrumb-item"><a href="index.html">Home</a></li>
                        <li class="breadcrumb-item"><a href="products.html">Products</a></li>
                        <li class="breadcrumb-item active">${product.name}</li>
                    </ol>
                </nav>
                
                <h1 class="mb-3">${product.name}</h1>
                <div class="product-category mb-3">${product.category}</div>
                
                <div class="rating mb-3">
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star-half-alt"></i>
                    <span class="ms-2">${product.rating} (128 Reviews)</span>
                </div>
                
                <div class="product-price mb-4">
                    <span class="display-4 fw-bold price-pkr">${formatPricePKR(product.price)}</span>
                    ${
                      product.oldPrice
                        ? `
                        <span class="fs-4 text-decoration-line-through text-muted ms-2 price-pkr">
                            ${formatPricePKR(product.oldPrice)}
                        </span>
                    `
                        : ""
                    }
                </div>
                
                <p class="mb-4">${product.description}</p>
                
                <div class="mb-4">
                    <h5>Product Details</h5>
                    <ul class="list-unstyled">
                        <li><i class="fas fa-check text-success me-2"></i>High Quality Material</li>
                        <li><i class="fas fa-check text-success me-2"></i>Durable Construction</li>
                        <li><i class="fas fa-check text-success me-2"></i>1 Year Warranty</li>
                        <li><i class="fas fa-check text-success me-2"></i>Free Returns within 30 Days</li>
                    </ul>
                </div>
                
                <div class="product-actions mb-4">
                    <div class="quantity-control mb-3">
                        <button class="quantity-btn" onclick="updateQuantity(-1)">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="quantity" id="productQuantity">1</span>
                        <button class="quantity-btn" onclick="updateQuantity(1)">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                    
                    <button class="btn btn-primary btn-lg flex-grow-1" onclick="addProductToCart(${product.id})">
                        <i class="fas fa-cart-plus me-2"></i> Add to Cart
                    </button>
                    
                    <button class="btn btn-outline-primary btn-lg">
                        <i class="far fa-heart"></i>
                    </button>
                </div>
                
                <div class="alert alert-success" role="alert">
                    <i class="fas fa-shipping-fast me-2"></i> Free shipping on orders over PKR 5,000
                </div>
            </div>
        </div>
    `;

  // Render related products
  renderRelatedProducts(productId);
}

// Product quantity functions
let productQuantity = 1;

function updateQuantity(change) {
  productQuantity += change;
  if (productQuantity < 1) productQuantity = 1;
  if (productQuantity > 99) productQuantity = 99;
  document.getElementById("productQuantity").textContent = productQuantity;
}

function addProductToCart(productId) {
  addToCart(productId, productQuantity);
}

// Initialize products page
if (document.getElementById("featuredProducts")) {
  renderFeaturedProducts();
}

if (document.getElementById("productsContainer")) {
  renderAllProducts();
}

if (document.getElementById("hotDeals")) {
  renderHotDeals();
}

if (document.getElementById("productDetail")) {
  loadProductDetail();
}
