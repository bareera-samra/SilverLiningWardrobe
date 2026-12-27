/* =====================================================================
   product-details.js  -  PRODUCT DETAILS page
   Shows the product whose ID is in the web address, e.g.
        product-details.html?id=SLW-005
   Features: image switching, size + colour selection, quantity,
             add to wishlist, add to cart.
   Silver Lining Wardrobe  |  Owner: Muzna Imran
   ===================================================================== */

const swRoot = document.getElementById("product-root");

/* What the visitor has chosen on this page */
const swChoice = {
  product: null,   // the product object
  size: "",        // chosen size ("" if the product has no sizes)
  color: "",       // chosen colour name ("" if no colours)
  qty: 1           // chosen quantity
};

/* ---------- 1. Find the product from the URL ---------- */
function swLoadProduct() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const product = SLW.getProductById(id);

  if (!product) {
    swShowNotFound();
    return;
  }

  swChoice.product = product;
  // Pre-select the first size and colour so the buttons are ready to use
  swChoice.size = product.sizes.length > 0 ? product.sizes[0] : "";
  swChoice.color = product.colors.length > 0 ? product.colors[0].name : "";
  swChoice.qty = 1;

  document.title = product.name + " | Silver Lining Wardrobe";
  swRenderProduct();
}

/* Shown when the ID is missing or wrong */
function swShowNotFound() {
  swRoot.innerHTML =
    '<div class="sw-empty" style="margin-top:60px">' +
      "<h2>Product not found</h2>" +
      "<p>Sorry, we could not find the product you are looking for.</p>" +
      '<a class="sw-btn" href="shop.html">Back to Shop All</a>' +
    "</div>";
}

/* ---------- 2. Build the page ---------- */
function swRenderProduct() {
  const p = swChoice.product;
  const saved = SLW.isInWishlist(p.id);

  // Size buttons (only if the product has sizes)
  let sizeBlock = "";
  if (p.sizes.length > 0) {
    const label = p.category === "Perfumes" ? "Size" : "Size";
    sizeBlock =
      '<div class="sw-option">' +
        '<span class="sw-option-label">' + label + "<strong id=\"size-label\">" + swChoice.size + "</strong></span>" +
        '<div class="sw-sizes" id="size-options" role="group" aria-label="Choose size">' +
          p.sizes.map(function (size) {
            return '<button type="button" class="sw-size' + (size === swChoice.size ? " is-selected" : "") +
                   '" data-size="' + size + '" aria-pressed="' + (size === swChoice.size) + '">' + size + "</button>";
          }).join("") +
        "</div></div>";
  }

  // Colour swatches (only if the product has colours)
  let colorBlock = "";
  if (p.colors.length > 0) {
    colorBlock =
      '<div class="sw-option">' +
        '<span class="sw-option-label">Colour<strong id="color-label">' + swChoice.color + "</strong></span>" +
        '<div class="sw-colors" id="color-options" role="group" aria-label="Choose colour">' +
          p.colors.map(function (color) {
            const selected = color.name === swChoice.color;
            return '<button type="button" class="sw-swatch' + (selected ? " is-selected" : "") + '" ' +
                   'data-color="' + color.name + '" style="background:' + color.hex + '" ' +
                   'title="' + color.name + '" aria-label="' + color.name + '" aria-pressed="' + selected + '"></button>';
          }).join("") +
        "</div></div>";
  }

  swRoot.innerHTML =
    '<nav class="sw-breadcrumb" aria-label="Breadcrumb">' +
      '<a href="index.html">Home</a><span>/</span>' +
      '<a href="shop.html">Shop All</a><span>/</span>' +
      '<a href="shop.html?category=' + encodeURIComponent(p.category) + '">' + p.category + "</a><span>/</span>" +
      p.name +
    "</nav>" +

    '<section class="sw-detail">' +
      '<div class="sw-gallery">' +
  '<div class="sw-main-image"><img id="main-image" src="' + p.images[0] + '" alt="' + p.name + '"></div>' +
"</div>" +

      '<div class="sw-info">' +
        '<p class="sw-eyebrow">' + p.category + "</p>" +
        "<h1>" + p.name + "</h1>" +
        '<p class="sw-price">' + SLW.formatPrice(p.price) + "</p>" +
        '<p class="sw-desc">' + p.description + "</p>" +
        sizeBlock +
        colorBlock +
        '<div class="sw-option">' +
          '<span class="sw-option-label">Quantity</span>' +
          '<div class="sw-qty">' +
            '<button type="button" id="qty-minus" aria-label="Decrease quantity">&minus;</button>' +
            '<span class="sw-qty-value" id="qty-value" aria-live="polite">1</span>' +
            '<button type="button" id="qty-plus" aria-label="Increase quantity">+</button>' +
          "</div>" +
        "</div>" +
        '<div class="sw-actions">' +
          '<button type="button" class="sw-btn" id="add-cart-btn">Add to Cart</button>' +
          '<button type="button" class="sw-btn sw-btn-outline sw-wish-btn' + (saved ? " is-active" : "") + '" ' +
            'id="wish-btn" aria-pressed="' + saved + '" aria-label="' + (saved ? "Remove from wishlist" : "Add to wishlist") + '">' +
            SLW.heartIcon +
          "</button>" +
        "</div>" +
        '<div class="sw-message" id="detail-message" role="status" hidden></div>' +
      "</div>" +
    "</section>";

  swUpdateQtyButtons();
  swAttachEvents();
}

/* ---------- 3. Event listeners ---------- */
function swAttachEvents() {
  const p = swChoice.product;

  // SIZE SELECTION
  const sizeBox = document.getElementById("size-options");
  if (sizeBox) {
    sizeBox.addEventListener("click", function (event) {
      const button = event.target.closest(".sw-size");
      if (!button) { return; }
      swChoice.size = button.dataset.size;
      sizeBox.querySelectorAll(".sw-size").forEach(function (b) {
        const on = b === button;
        b.classList.toggle("is-selected", on);
        b.setAttribute("aria-pressed", on);
      });
      document.getElementById("size-label").textContent = swChoice.size;
    });
  }

  // COLOUR SELECTION
  const colorBox = document.getElementById("color-options");
  if (colorBox) {
    colorBox.addEventListener("click", function (event) {
      const button = event.target.closest(".sw-swatch");
      if (!button) { return; }
      swChoice.color = button.dataset.color;
      colorBox.querySelectorAll(".sw-swatch").forEach(function (b) {
        const on = b === button;
        b.classList.toggle("is-selected", on);
        b.setAttribute("aria-pressed", on);
      });
      document.getElementById("color-label").textContent = swChoice.color;
    });
  }

  // QUANTITY  (minimum 1, maximum SLW.MAX_QTY)
  document.getElementById("qty-minus").addEventListener("click", function () {
    if (swChoice.qty > 1) { swChoice.qty--; swUpdateQtyButtons(); }
  });
  document.getElementById("qty-plus").addEventListener("click", function () {
    if (swChoice.qty < SLW.MAX_QTY) { swChoice.qty++; swUpdateQtyButtons(); }
  });

  // ADD TO CART
  document.getElementById("add-cart-btn").addEventListener("click", function () {
    const added = SLW.addToCart(p.id, swChoice.size, swChoice.color, swChoice.qty);
    if (!added) { return; }

    // Build a readable summary like "M, Ivory"
    const details = [swChoice.size, swChoice.color].filter(Boolean).join(", ");
    const message = document.getElementById("detail-message");
    message.innerHTML =
      "&#10003; Added to cart: <strong>" + p.name + "</strong>" +
      (details ? " (" + details + ")" : "") + " &times; " + swChoice.qty +
      '<a href="cart.html">View Cart</a>';
    message.hidden = false;
    SLW.showToast("Added to your cart");
  });

  // WISHLIST
  document.getElementById("wish-btn").addEventListener("click", function () {
    const button = this;
    const nowSaved = SLW.toggleWishlist(p.id);
    button.classList.toggle("is-active", nowSaved);
    button.setAttribute("aria-pressed", nowSaved);
    button.setAttribute("aria-label", nowSaved ? "Remove from wishlist" : "Add to wishlist");
    SLW.showToast(nowSaved ? "Saved to your wishlist" : "Removed from your wishlist");
  });
}

/* Update the number shown between the - and + buttons */
function swUpdateQtyButtons() {
  document.getElementById("qty-value").textContent = swChoice.qty;
  document.getElementById("qty-minus").disabled = swChoice.qty <= 1;
  document.getElementById("qty-plus").disabled = swChoice.qty >= SLW.MAX_QTY;
}

/* Start */
swLoadProduct();
