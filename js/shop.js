/* =====================================================================
   shop.js  -  SHOP ALL page: display, search, category filter, sorting,
               wishlist hearts.
   Silver Lining Wardrobe  |  Owner: Muzna Imran
   Needs: products.js and storage.js to be loaded first.
   ===================================================================== */

/* The "state" remembers what the visitor has chosen so far.
   Search, category and sort are ALWAYS applied together. */
const swShopState = {
  search: "",          // text typed in the search bar
  category: "All",     // "All" or one of the category names
  sort: "featured"     // "featured" | "price-asc" | "price-desc"
};

/* Grab the HTML elements we need */
const swGrid = document.getElementById("product-grid");
const swSearchInput = document.getElementById("search-input");
const swSortSelect = document.getElementById("sort-select");
const swChipsBox = document.getElementById("category-chips");
const swResultCount = document.getElementById("result-count");
const swResetBtn = document.getElementById("reset-btn");
const swNoResults = document.getElementById("no-results");
const swNoResultsText = document.getElementById("no-results-text");
const swNoResultsReset = document.getElementById("no-results-reset");

/* ---------- 1. Work out which products should be shown ---------- */
function swGetVisibleProducts() {
  const keyword = swShopState.search.trim().toLowerCase();

  // Step 1: keep products that match BOTH the category and the search keyword
  const list = SLW_PRODUCTS.filter(function (product) {
    const categoryMatches =
      swShopState.category === "All" || product.category === swShopState.category;
    const searchMatches = product.name.toLowerCase().includes(keyword);
    return categoryMatches && searchMatches;
  });

  // Step 2: sort by price if the visitor asked for it
  if (swShopState.sort === "price-asc") {
    list.sort(function (a, b) { return a.price - b.price; });      // low to high
  } else if (swShopState.sort === "price-desc") {
    list.sort(function (a, b) { return b.price - a.price; });      // high to low
  }
  return list;
}

/* ---------- 2. Build the HTML for one product card ---------- */
function swBuildCard(product) {
  const saved = SLW.isInWishlist(product.id);
  const detailsUrl = "product-details.html?id=" + encodeURIComponent(product.id);
  // The second image appears when the mouse hovers over the card
  const hoverImage = product.images[1] || product.images[0];

  return (
    '<article class="sw-card">' +
      '<div class="sw-card-media">' +
        '<a href="' + detailsUrl + '" aria-label="View ' + product.name + '">' +
          '<img src="' + product.images[0] + '" alt="' + product.name + '" loading="lazy">' +
          '<img class="sw-img-hover" src="' + hoverImage + '" alt="" loading="lazy">' +
        '</a>' +
        '<button type="button" class="sw-heart' + (saved ? " is-active" : "") + '" ' +
          'data-wish-id="' + product.id + '" aria-pressed="' + saved + '" ' +
          'aria-label="' + (saved ? "Remove from wishlist" : "Add to wishlist") + '">' +
          SLW.heartIcon +
        '</button>' +
      '</div>' +
      '<div class="sw-card-body">' +
        '<p class="sw-card-cat">' + product.category + '</p>' +
        '<h3 class="sw-card-name"><a href="' + detailsUrl + '">' + product.name + '</a></h3>' +
        '<p class="sw-card-price">' + SLW.formatPrice(product.price) + '</p>' +
        '<a class="sw-btn sw-btn-outline sw-btn-small" href="' + detailsUrl + '">View Details</a>' +
      '</div>' +
    '</article>'
  );
}

/* ---------- 3. Draw the grid on the page ---------- */
function swRenderProducts() {
  const products = swGetVisibleProducts();

  // map() turns every product into card HTML, join() glues them together
  swGrid.innerHTML = products.map(swBuildCard).join("");

  // Result count text
  swResultCount.textContent =
    "Showing " + products.length + " of " + SLW_PRODUCTS.length + " products";

  // Show the "no results" box only when nothing matches
  if (products.length === 0) {
    swNoResults.hidden = false;
    const typed = swShopState.search.trim();
    swNoResultsText.textContent = typed
      ? 'No products match "' + typed + '"' +
        (swShopState.category !== "All" ? " in " + swShopState.category : "") +
        ". Try a different keyword or category."
      : "There are no products in this category yet.";
  } else {
    swNoResults.hidden = true;
  }

  // Show the reset link only when some filter is active
  const filtersActive =
    swShopState.search.trim() !== "" ||
    swShopState.category !== "All" ||
    swShopState.sort !== "featured";
  swResetBtn.hidden = !filtersActive;
}

/* ---------- 4. Category buttons ---------- */
function swRenderChips() {
  const names = ["All"].concat(SLW_CATEGORIES);
  swChipsBox.innerHTML = names.map(function (name) {
    const active = name === swShopState.category;
    return '<button type="button" class="sw-chip' + (active ? " is-active" : "") +
           '" data-category="' + name + '" aria-pressed="' + active + '">' + name + "</button>";
  }).join("");
}

/* ---------- 5. Reset everything back to the start ---------- */
function swResetFilters() {
  swShopState.search = "";
  swShopState.category = "All";
  swShopState.sort = "featured";
  swSearchInput.value = "";
  swSortSelect.value = "featured";
  swRenderChips();
  swRenderProducts();
}

/* ---------- 6. Event listeners ---------- */

// Typing in the search bar updates results immediately
swSearchInput.addEventListener("input", function () {
  swShopState.search = swSearchInput.value;
  swRenderProducts();
});

// Changing the sort dropdown
swSortSelect.addEventListener("change", function () {
  swShopState.sort = swSortSelect.value;
  swRenderProducts();
});

// Clicking a category button (one listener handles all buttons)
swChipsBox.addEventListener("click", function (event) {
  const button = event.target.closest("[data-category]");
  if (!button) { return; }
  swShopState.category = button.dataset.category;
  swRenderChips();
  swRenderProducts();
});

// Reset buttons
swResetBtn.addEventListener("click", swResetFilters);
swNoResultsReset.addEventListener("click", swResetFilters);

// Clicking a wishlist heart on any card
swGrid.addEventListener("click", function (event) {
  const heart = event.target.closest("[data-wish-id]");
  if (!heart) { return; }

  const id = heart.dataset.wishId;
  const nowSaved = SLW.toggleWishlist(id);          // saves to localStorage

  heart.classList.toggle("is-active", nowSaved);
  heart.setAttribute("aria-pressed", nowSaved);
  heart.setAttribute("aria-label", nowSaved ? "Remove from wishlist" : "Add to wishlist");
  SLW.showToast(nowSaved ? "Added to your wishlist" : "Removed from your wishlist");
});

/* ---------- 7. Start-up ---------- */
// Other pages can link here with  shop.html?category=Footwear  or  ?search=boots
(function swReadUrlFilters() {
  const params = new URLSearchParams(window.location.search);
  const categoryParam = params.get("category");
  const searchParam = params.get("search");

  if (categoryParam && SLW_CATEGORIES.includes(categoryParam)) {
    swShopState.category = categoryParam;
  }
  if (searchParam) {
    swShopState.search = searchParam;
    swSearchInput.value = searchParam;
  }
})();

swRenderChips();
swRenderProducts();
