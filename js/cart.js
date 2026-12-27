/* =====================================================================
   cart.js  -  CART page
   Shows the cart saved in localStorage ("slw_cart"), lets the visitor
   change quantities or remove items, and recalculates every price.
   Silver Lining Wardrobe  |  Owner: Muzna Imran
   ===================================================================== */

const swCartContent = document.getElementById("cart-content");
const swCartEmpty = document.getElementById("cart-empty");
const swCartItems = document.getElementById("cart-items");
const swSummaryLines = document.getElementById("summary-lines");
const swSummarySubtotal = document.getElementById("summary-subtotal");
const swSummaryTotal = document.getElementById("summary-total");
const swCartCountText = document.getElementById("cart-count-text");
const swClearBtn = document.getElementById("clear-cart-btn");

/* Build the HTML for one cart line.
   "index" is the position of the line in the cart array. */
function swBuildCartLine(line, index) {
  const details = [
    line.size ? "Size: " + line.size : "",
    line.color ? "Colour: " + line.color : ""
  ].filter(Boolean).join(" &middot; ");
  const detailsUrl = "product-details.html?id=" + encodeURIComponent(line.id);
  const lineTotal = line.price * line.qty;          // subtotal of this product

  return (
    '<div class="sw-cart-item" data-index="' + index + '">' +
      '<div class="sw-cart-product">' +
        '<a class="sw-cart-thumb" href="' + detailsUrl + '"><img src="' + line.image + '" alt="' + line.name + '"></a>' +
        "<div>" +
          '<h3 class="sw-cart-name"><a href="' + detailsUrl + '">' + line.name + "</a></h3>" +
          '<p class="sw-cart-meta">' + (details || "One size") + "</p>" +
          '<p class="sw-cart-unit">' + SLW.formatPrice(line.price) + " each</p>" +
        "</div>" +
      "</div>" +
      '<div class="sw-qty">' +
        '<button type="button" data-action="minus" aria-label="Decrease quantity"' + (line.qty <= 1 ? " disabled" : "") + '>&minus;</button>' +
        '<span class="sw-qty-value">' + line.qty + "</span>" +
        '<button type="button" data-action="plus" aria-label="Increase quantity"' + (line.qty >= SLW.MAX_QTY ? " disabled" : "") + '>+</button>' +
      "</div>" +
      '<div class="sw-cart-line-total">' + SLW.formatPrice(lineTotal) + "</div>" +
      '<button type="button" class="sw-remove" data-action="remove" aria-label="Remove ' + line.name + ' from cart">&times;</button>' +
    "</div>"
  );
}

/* Draw the whole cart, including the order summary and the totals */
function swRenderCart() {
  const cart = SLW.getCart();

  if (cart.length === 0) {
    swCartContent.hidden = true;
    swCartEmpty.hidden = false;
    swCartCountText.textContent = "";
    return;
  }

  swCartEmpty.hidden = true;
  swCartContent.hidden = false;

  swCartItems.innerHTML = cart.map(swBuildCartLine).join("");

  // Summary: one line per product  ->  "Linen Wrap Dress x 2 ... Rs. 17,800"
  swSummaryLines.innerHTML = cart.map(function (line) {
    return "<li><span>" + line.name + " &times; " + line.qty + "</span><span>" +
           SLW.formatPrice(line.price * line.qty) + "</span></li>";
  }).join("");

  // Totals are calculated automatically from the saved cart every time
  const total = SLW.getCartTotal();
  swSummarySubtotal.textContent = SLW.formatPrice(total);
  swSummaryTotal.textContent = SLW.formatPrice(total);

  const count = SLW.getCartCount();
  swCartCountText.textContent = count + (count === 1 ? " item" : " items") + " in your cart";
}

/* Handle the + , - and remove buttons for every cart line */
swCartItems.addEventListener("click", function (event) {
  const button = event.target.closest("[data-action]");
  if (!button) { return; }

  const row = button.closest(".sw-cart-item");
  const index = Number(row.dataset.index);
  const cart = SLW.getCart();
  const line = cart[index];
  if (!line) { return; }

  if (button.dataset.action === "plus" && line.qty < SLW.MAX_QTY) {
    line.qty = Number(line.qty) + 1;
  } else if (button.dataset.action === "minus" && line.qty > 1) {
    line.qty = Number(line.qty) - 1;
  } else if (button.dataset.action === "remove") {
    cart.splice(index, 1);                   // delete this line from the array
    SLW.showToast("Item removed from cart");
  }

  SLW.saveCart(cart);                        // save to localStorage
  swRenderCart();                            // redraw + recalculate totals
});

/* Clear the entire cart (asks first) */
swClearBtn.addEventListener("click", function () {
if (window.confirm("Remove all items from your cart?")) {
  SLW.saveCart([]);
  swRenderCart();
  SLW.showToast("Your cart has been cleared");
}
});

swRenderCart();
