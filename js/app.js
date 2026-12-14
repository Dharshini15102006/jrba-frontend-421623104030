// AI-assisted (Gemini), checked by me
let allProducts = [];
let selectedCategory = "All";

const searchInput = document.getElementById("search-input");
const filterButtonsContainer = document.getElementById("filter-buttons");
const statusEl = document.getElementById("status");
const resultCountEl = document.getElementById("result-count");
const productGridEl = document.getElementById("product-grid");

// Load products from JSON using fetch and async/await
async function loadProducts() {
  statusEl.textContent = "Loading products…";

  try {
    const response = await fetch("data/products.json");
    if (!response.ok) {
      throw new Error("Failed to fetch products.json");
    }

    allProducts = await response.json();
    statusEl.textContent = "";
    applyFilters();
  } catch (error) {
    statusEl.textContent = "Sorry, products could not be loaded. Please refresh.";
    resultCountEl.textContent = "";
    productGridEl.innerHTML = "";
  }
}

// Filter products by active category and search text together
function applyFilters() {
  const searchTerm = searchInput.value.trim().toLowerCase();

  const filteredProducts = allProducts.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  renderProducts(filteredProducts);
}

// Create product cards inside #product-grid
function renderProducts(products) {
  resultCountEl.textContent = `Showing ${products.length} of ${allProducts.length} products`;
  productGridEl.innerHTML = "";

  if (products.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.className = "no-results";
    emptyMsg.textContent = "No products match your search.";
    productGridEl.appendChild(emptyMsg);
    return;
  }

  products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const img = document.createElement("img");
    img.src = `https://placehold.co/300x200?text=${encodeURIComponent(product.id)}`;
    img.alt = product.name;

    const cardBody = document.createElement("div");
    cardBody.className = "card-body";

    const title = document.createElement("h3");
    title.textContent = product.name;

    const category = document.createElement("p");
    category.className = "product-category";
    category.textContent = product.category;

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = product.price.toLocaleString("en-IN", {
      style: "currency",
      currency: "INR"
    });

    cardBody.appendChild(title);
    cardBody.appendChild(category);
    cardBody.appendChild(price);

    if (!product.inStock) {
      const stockLabel = document.createElement("span");
      stockLabel.className = "out-of-stock";
      stockLabel.textContent = "Out of stock";
      cardBody.appendChild(stockLabel);
    }

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "add-to-cart-btn";
    addBtn.textContent = "Add to cart";
    addBtn.disabled = !product.inStock;

    addBtn.addEventListener("click", () => {
      if (typeof addToCart === "function") {
        addToCart(product);
      }
    });

    cardBody.appendChild(addBtn);
    card.appendChild(img);
    card.appendChild(cardBody);
    productGridEl.appendChild(card);
  });
}

// Category button click handling
filterButtonsContainer.addEventListener("click", (event) => {
  const clickedBtn = event.target.closest("button");
  if (!clickedBtn) return;

  selectedCategory = clickedBtn.textContent.trim();

  const allButtons = filterButtonsContainer.querySelectorAll("button");
  allButtons.forEach((btn) => {
    const isSelected = btn === clickedBtn;
    btn.classList.toggle("active", isSelected);
    btn.setAttribute("aria-pressed", isSelected ? "true" : "false");
  });

  applyFilters();
});

// Live search input handling (case-insensitive)
searchInput.addEventListener("input", applyFilters);

// Start loading when page opens
loadProducts();
