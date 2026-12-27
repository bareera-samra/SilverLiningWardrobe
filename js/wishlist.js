/* =====================================================================
   wishlist.js  -  WISHLIST page
   Reads the saved product IDs from localStorage ("slw_wishlist"),
   shows them as cards, lets the visitor remove them, or move them
   to the cart (choosing size and colour first when needed).
   Silver Lining Wardrobe  |  Owner: Muzna Imran
   ===================================================================== */

const swWishGrid = document.getElementById("wishlist-grid");
const swWishEmpty = document.getElementById("wishlist-empty");
const swWishCountText = document.getElementById("wishlist-count-text");

/* Build one wishlist card. Size / colour drop-downs are shown only if
   the product has sizes / colours. The first option is pre-selected. */
function swBuildWishCard(product) {
  const detailsUrl = "product-details.html?id=" + encodeURIComponent(product.id);

  let sizeSelect = "";
  if (product.sizes.length > 0) {
    sizeSelect =
      '<select class="sw-select sw-select-sm" data-role="size" aria-label="Size for ' + product.name + '">' +
      product.sizes.map(function (s) { return "<option>" + s + "</option>"; }).join("") +
      "</select>";
  }

  let colorSelect = "";
  if (product.colors.length > 0) {
    colorSelect =
      '<select class="sw-select sw-select-sm" data-role="color" aria-label="Colour for ' + product.name + '">' +
      product.colors.map(function (c) { return "<option>" + c.name + "</option>"; }).join("") +
      "</select>";
  }

  return (
    '<article class="sw-card" data-id="' + product.id + '">' +
      '<div class="sw-card-media">' +
        '<a href="' + detailsUrl + '"><img src="' + product.images[0] + '" alt="' + product.name + '" loading="lazy"></a>' +
      "</div>" +
      '<div class="sw-card-body">' +
        '<p class="sw-card-cat">' + product.category + "</p>" +
        '<h3 class="sw-card-name"><a href="' + detailsUrl + '">' + product.name + "</a></h3>" +
        '<p class="sw-card-price">' + SLW.formatPrice(product.price) + "</p>" +
        '<div class="sw-wl-controls">' + sizeSelect + colorSelect + "</div>" +
        '<div class="sw-wl-actions">' +
          '<button type="button" class="sw-btn sw-btn-small" data-action="move">Move to Cart</button>' +
          '<button type="button" class="sw-link-btn" data-action="remove">Remove</button>' +
        "</div>" +
      "</div>" +
    "</article>"
  );
}

/* Draw the whole wishlist (called at start and after every change) */
function swRenderWishlist() {
  // Turn the saved IDs into product objects. filter(Boolean) drops any
  // ID that no longer exists in products.js, so the page never breaks.
  const products = SLW.getWishlist().map(SLW.getProductById).filter(Boolean);

  if (products.length === 0) {
    swWishGrid.innerHTML = "";
    swWishEmpty.hidden = false;
    swWishCountText.textContent = "";
    return;
  }

  swWishEmpty.hidden = true;
  swWishGrid.innerHTML = products.map(swBuildWishCard).join("");
  swWishCountText.textContent =
    products.length + (products.length === 1 ? " saved item" : " saved items");
}

/* One listener handles the Remove and Move to Cart buttons of every card */
swWishGrid.addEventListener("click", function (event) {
  const button = event.target.closest("[data-action]");
  if (!button) { return; }

  const card = button.closest(".sw-card");
  const id = card.dataset.id;
  const product = SLW.getProductById(id);

  if (button.dataset.action === "remove") {
    SLW.removeFromWishlist(id);
    swRenderWishlist();                       // updates immediately
    SLW.showToast("Removed from your wishlist");
  }

if (button.dataset.action === "move") {
  const sizeBox = card.querySelector('[data-role="size"]');
  const colorBox = card.querySelector('[data-role="color"]');

  const size = sizeBox ? sizeBox.value : "";
  const color = colorBox ? colorBox.value : "";

  const added = SLW.addToCart(id, size, color, 1);

  if (added) {
    SLW.removeFromWishlist(id);
    swRenderWishlist();
    SLW.showToast(product.name + " moved to your cart");
  } else {
    SLW.showToast("Could not add this product to your cart");
  }
}
});

swRenderWishlist();
