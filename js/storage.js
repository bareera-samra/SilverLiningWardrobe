/* =====================================================================
   storage.js  -  SHARED HELPERS: localStorage, wishlist, cart, toast
   Silver Lining Wardrobe  |  Owner: Muzna Imran

   Load order on every page:   products.js  ->  storage.js  ->  page script

   LOCALSTORAGE KEYS (shared with the whole group):
     "slw_wishlist"  ->  array of product ID strings
                          e.g.  ["SLW-001", "SLW-012"]
     "slw_cart"      ->  array of cart line objects
                          e.g.  [{ id:"SLW-001", name:"Linen Wrap Dress",
                                   price:8900, image:"assets/images/slw-001-1.svg",
                                   size:"M", color:"Ivory", qty:2 }]

   Everything is inside ONE object called SLW, so our variable names
   cannot clash with the other members' code.
   ===================================================================== */

const SLW = {
  /* The two localStorage keys */
  KEY_WISHLIST: "slw_wishlist",
  KEY_CART: "slw_cart",
  MAX_QTY: 10,

  /* ---------- Basic localStorage reading / writing ---------- */

  // Read an array from localStorage. If nothing is saved (or the data is
  // damaged) we safely return an empty array instead of crashing.
  readList: function (key) {
    try {
      const data = JSON.parse(localStorage.getItem(key));
      return Array.isArray(data) ? data : [];
    } catch (error) {
      return [];
    }
  },

  // Save an array to localStorage as text (JSON).
  writeList: function (key, list) {
    try {
      localStorage.setItem(key, JSON.stringify(list));
    } catch (error) {
      console.warn("Could not save to localStorage:", error);
    }
  },

  /* ---------- Products ---------- */

  // Find one product object using its ID (returns undefined if not found)
  getProductById: function (id) {
    return SLW_PRODUCTS.find(function (product) {
      return product.id === id;
    });
  },

  // Turn a number into text like "Rs. 8,900"
  formatPrice: function (amount) {
    return "Rs. " + Number(amount).toLocaleString("en-US");
  },

  /* ---------- Wishlist ---------- */

  getWishlist: function () {
    return SLW.readList(SLW.KEY_WISHLIST);
  },

  isInWishlist: function (id) {
    return SLW.getWishlist().includes(id);
  },

  // Adds the product if it is not saved, removes it if it is.
  // Returns true if the product is now in the wishlist.
  toggleWishlist: function (id) {
    let list = SLW.getWishlist();
    let nowSaved;
    if (list.includes(id)) {
      list = list.filter(function (savedId) { return savedId !== id; });
      nowSaved = false;
    } else {
      list.push(id);
      nowSaved = true;
    }
    SLW.writeList(SLW.KEY_WISHLIST, list);
    SLW.updateBadges();
    return nowSaved;
  },

  removeFromWishlist: function (id) {
    const list = SLW.getWishlist().filter(function (savedId) { return savedId !== id; });
    SLW.writeList(SLW.KEY_WISHLIST, list);
    SLW.updateBadges();
  },

  /* ---------- Cart ---------- */

  getCart: function () {
    return SLW.readList(SLW.KEY_CART);
  },

  saveCart: function (cart) {
    SLW.writeList(SLW.KEY_CART, cart);
    SLW.updateBadges();
  },

  // Add a product to the cart. If the SAME product with the SAME size and
  // colour is already there, we just increase its quantity.
  addToCart: function (id, size, color, qty) {
    const product = SLW.getProductById(id);
    if (!product) { return false; }

    const cart = SLW.getCart();
    const existing = cart.find(function (line) {
      return line.id === id && line.size === size && line.color === color;
    });

    if (existing) {
existing.qty = Math.min(Number(existing.qty) + Number(qty), SLW.MAX_QTY);    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        size: size,
        color: color,
qty: Math.min(Number(qty), SLW.MAX_QTY)      });
    }
    SLW.saveCart(cart);
    return true;
  },

  // Total number of items (adds up all quantities)
  getCartCount: function () {
    return SLW.getCart().reduce(function (sum, line) { return sum + line.qty; }, 0);
  },

  // Total price of the cart (price x quantity for every line)
  getCartTotal: function () {
    return SLW.getCart().reduce(function (sum, line) { return sum + line.price * line.qty; }, 0);
  },

  /* ---------- Header badges (the small numbers on the heart / bag icons) ---------- */

  updateBadges: function () {
    const cartCount = SLW.getCartCount();
    const wishCount = SLW.getWishlist().length;

    document.querySelectorAll("[data-cart-count]").forEach(function (badge) {
      badge.textContent = cartCount;
      badge.hidden = cartCount === 0;
    });
    document.querySelectorAll("[data-wishlist-count]").forEach(function (badge) {
      badge.textContent = wishCount;
      badge.hidden = wishCount === 0;
    });
  },

  /* ---------- Small pop-up message (toast) ---------- */

  showToast: function (message) {
    let toast = document.getElementById("sw-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "sw-toast";
      toast.className = "sw-toast";
      toast.setAttribute("role", "status");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(SLW.toastTimer);
    SLW.toastTimer = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2200);
  },

  /* ---------- Heart icon (SVG) used on cards and buttons ---------- */
  heartIcon:
    '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">' +
    '<path d="M12 20.5C5 16 3 12 3 9a4.5 4.5 0 0 1 9-1.2A4.5 4.5 0 0 1 21 9c0 3-2 7-9 11.5z" ' +
    'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>'
};

/* Run when any page finishes loading: show the correct badge numbers.
   Also keep badges in sync if the cart changes in another browser tab. */
document.addEventListener("DOMContentLoaded", SLW.updateBadges);
window.addEventListener("storage", SLW.updateBadges);
