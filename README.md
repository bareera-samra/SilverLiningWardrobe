# Silver Lining Wardrobe: Muzna Imran's Module
**ICT Group 6, IoBM** | Shop All · Product Details · Wishlist · Cart

---

## PART A: Project understanding

My four pages form one shopping flow, held together by **one product list** and **two localStorage keys**:

```
 Shop All ──click product──▶ Product Details ──Add to Cart──▶ Cart ──▶ Checkout (Lata)
    │ ♥                          │ ♥                            ▲
    └────────────┬───────────────┘                              │
                 ▼                                              │
              Wishlist ──────────Move to Cart───────────────────┘
```

* `js/products.js` holds every product once (ID, name, price, sizes, colours, images). All four pages read from it, so a product is identical everywhere.
* `js/storage.js` holds the shared helpers (wishlist, cart, badges, pop-up message) inside one object called `SLW`.
* Shop All links to Product Details using the product ID in the address: `product-details.html?id=SLW-005`.
* Wishlist is saved as a list of IDs; Cart is saved as a list of lines (product + size + colour + quantity).

**Scope:** only my four pages. The header/footer in my files are *temporary placeholders* for Bareera's shared ones. There is no checkout page (Lata's), no backend, no payment.

---

## PART C: File organisation

```
silver-lining-wardrobe/
├── shop.html                 Page 1  Shop All
├── product-details.html      Page 2  Product Details
├── wishlist.html             Page 3  Wishlist
├── cart.html                 Page 4  Cart
├── css/
│   └── shopping.css          All styles for my 4 pages (classes start with sw-)
├── js/
│   ├── products.js           Product data (22 products) + category list
│   ├── storage.js            Shared helpers + localStorage (object SLW)
│   ├── shop.js               Search, category filter, sorting, hearts
│   ├── product-details.js    Load by ID, image switch, size/colour/qty, add to cart/wishlist
│   ├── wishlist.js           Show / remove / move-to-cart
│   └── cart.js               Quantity +/-, remove, totals
└── images/products/          66 SVG images (3 per product: slw-001-1.svg ...)
```

Every page loads scripts in this order: `products.js` → `storage.js` → page script.

---

## PART D: Running in VS Code

1. Unzip and open the `silver-lining-wardrobe` folder in VS Code (File → Open Folder).
2. Install the **Live Server** extension (Ritwick Dey).
3. Right-click `shop.html` → **Open with Live Server**.
4. Or simply double-click `shop.html`; it also works without a server.
5. Press F12 → Console to confirm there are no errors. To inspect saved data: F12 → Application → Local Storage.

Note: the Google Fonts link needs internet. Offline, the browser falls back to Georgia / Segoe UI and everything still works.

---

## PART E: How each feature works

| Feature | How it works |
|---|---|
| **Search** | `shop.js` keeps `swShopState.search`. On every keystroke, `filter()` keeps products whose lowercase name `includes()` the lowercase keyword. If 0 remain, the "No products found" box shows. |
| **Category filter** | Buttons set `swShopState.category`. The same `filter()` checks category **and** search together. |
| **Sorting** | After filtering, `sort()` orders by `a.price - b.price` (low→high) or `b.price - a.price`. Because all three live in one function (`swGetVisibleProducts`), they always work together. |
| **Reset** | Sets state back to defaults, clears the input and dropdown, re-draws. Appears only when a filter is active. |
| **Open correct product** | Card links to `product-details.html?id=SLW-005`. `URLSearchParams` reads `id`; `SLW.getProductById(id)` finds the object with `find()`. Wrong ID → "Product not found". |
| **Image switching** | Each thumbnail has `data-index`. Clicking sets `main-image.src = product.images[index]` and moves the `is-active` highlight. |
| **Size / colour** | Buttons are built from the product's `sizes` / `colors` arrays. Click stores the choice in `swChoice` and adds the `is-selected` class (dark fill / ring). Perfumes have only sizes (ml); jewellery mostly only colours. |
| **Wishlist** | `SLW.toggleWishlist(id)` adds/removes the ID in `slw_wishlist` and saves. Hearts on Shop All and Product Details both use it. Wishlist page maps IDs back to products. |
| **Move to cart** | Reads the chosen size/colour from the card's drop-downs, calls `SLW.addToCart`, then removes it from the wishlist. |
| **Add to cart** | `SLW.addToCart(id,size,color,qty)`: same product+size+colour → increases quantity; otherwise a new line. Saved to `slw_cart`. A confirmation message and pop-up appear. |
| **Quantity** | Cart `+`/`−` change `line.qty` (1 to 10), then `saveCart()` and re-render. ✕ uses `splice()` to delete the line. |
| **Totals** | Line subtotal = `price × qty`. Cart total = `reduce()` adding all lines, recalculated on every render, never stored. |
| **localStorage** | Data is saved with `JSON.stringify` and read with `JSON.parse` inside try/catch (bad/missing data → empty list). It survives refresh and page changes. |
| **Header badges** | Any element with `data-cart-count` / `data-wishlist-count` is updated automatically by `SLW.updateBadges()`. |

---

## PART F: Group integration guide

### localStorage contract (share this with the team)

| Key | Format | Example |
|---|---|---|
| `slw_wishlist` | Array of product ID strings | `["SLW-001","SLW-012"]` |
| `slw_cart` | Array of line objects | `[{"id":"SLW-001","name":"Linen Wrap Dress","price":8900,"image":"images/products/slw-001-1.svg","size":"M","color":"Ivory","qty":2}]` |

Cart line fields: `id, name, price (number, PKR), image, size ("" if none), color ("" if none), qty`.
Product IDs are `SLW-001` … `SLW-022`. **Never reuse or change an ID.** Only the keys `slw_*` and the global names `SLW`, `SLW_PRODUCTS`, `SLW_CATEGORIES`, `SW_*` and `sw*` are used by my code, and CSS uses the prefix `sw-` / `--sw-`, so there are no clashes.

### With Bareera (navigation, footer, theme, collections)
1. **Navigation/footer:** in each of my 4 HTML files, delete the block between `TEMPORARY HEADER` comments and paste her nav; do the same for the footer. (Or, if she uses a JS include, put her include there.)
2. **Live counters:** her nav needs `<span data-wishlist-count hidden>0</span>` and `<span data-cart-count hidden>0</span>`. `storage.js` fills them on every page. Her links should point to `wishlist.html` and `cart.html`.
3. **Theme:** link her `theme.css` *before* `shopping.css` in `<head>` (placeholder comment is already there). My styles are prefixed so they won't override hers. Remove my `.sw-header/.sw-footer` CSS once her nav is in.
4. **Collection pages (Women/Men/Footwear/Jewellery):** include `products.js` + `storage.js`, and build cards with a link `product-details.html?id=<ID>` and the heart via `SLW.toggleWishlist(id)`. Alternatively link to `shop.html?category=Footwear` (supported). Her categories should use the same four names: Clothing, Footwear, Perfumes, Jewellery. Women/Men are *not* a field in my data; if she needs that, add a `gender` field to products in `products.js` (one line per product).

### With Lata (checkout)
* The Checkout button on `cart.html` links to `checkout.html` (id `checkout-link`). If her file is named differently, change only that `href`.
* She reads the order with `SLW.getCart()` and the total with `SLW.getCartTotal()`, or directly `JSON.parse(localStorage.getItem("slw_cart"))`. After a successful demo order she can call `SLW.saveCart([])` to empty the cart.
* She must include `products.js` and `storage.js` only if she uses `SLW`.

### With Atika (Home, New Arrivals & Sale, Lookbook)
* Link product images/buttons to `product-details.html?id=SLW-0xx`, and use `shop.html` for "Shop Now".
* Pages she links to: `index.html`, `about.html`, `size-guide.html`. These filenames are used in my temporary header and footer; change them if hers differ.

---

## PART G: Testing checklist

I ran an automated browser test (52 checks, all passing: Chromium via Playwright) covering every item below at desktop, 768 px and 390 px widths. Repeat by hand before presenting.

**Shop All**
- [ ] 22 products show in a grid; each has image, category, name, price, ♥, View Details
- [ ] Search "boots" → 1 result; "zzzz" → "No products found" + Reset
- [ ] Category buttons show 10 / 4 / 4 / 4 products (Clothing/Footwear/Perfumes/Jewellery)
- [ ] Category + search + sort work together; Reset restores everything
- [ ] Price Low→High and High→Low sort correctly
- [ ] ♥ fills red, header counter updates, stays after refresh

**Product Details**
- [ ] Clicking different products shows different details; `?id=BAD` shows "Product not found"
- [ ] Thumbnails switch the main image
- [ ] Selected size and colour are highlighted; label shows the choice
- [ ] Quantity stops at 1 and 10
- [ ] Add to Cart shows confirmation + "View Cart"; ♥ button saves to wishlist
- [ ] Perfumes show sizes only; jewellery shows colours

**Wishlist**
- [ ] Saved items appear after refresh; Remove updates instantly
- [ ] Choose size/colour → Move to Cart puts it in cart with those choices
- [ ] Empty message with "Browse Shop All" button

**Cart**
- [ ] Items show image, name, size, colour, unit price, quantity, subtotal
- [ ] + / − / ✕ update totals instantly; same item twice merges
- [ ] Refresh keeps the cart; badge matches total quantity
- [ ] Empty message with Continue Shopping; Checkout button links to `checkout.html`

**General:** no console errors; no broken images; works at phone width.

---

## PART H: Viva questions and answers

1. **What is localStorage and why use it?** Browser storage that keeps text data (key/value) even after refresh or closing the tab. We have no backend, so it lets the cart and wishlist persist and be shared between pages.
2. **Why JSON.stringify and JSON.parse?** localStorage only stores strings. `stringify` turns my array of objects into text to save; `parse` turns it back into an array when reading.
3. **What happens if localStorage is empty or corrupted?** `readList()` uses try/catch and returns `[]`, so the page never crashes.
4. **How does Product Details know which product to show?** The link carries `?id=SLW-005`. `URLSearchParams` reads the id and `find()` locates the matching object in `SLW_PRODUCTS`.
5. **Why store only IDs in the wishlist but full lines in the cart?** Wishlist items need nothing but the product (data is looked up from `products.js`). Cart lines also need the chosen size, colour and quantity, and the same product may appear several times with different choices.
6. **How do search, filter and sort work together?** All three choices live in one state object. One function filters by category and keyword, then sorts, then the grid is redrawn.
7. **Which array methods did you use?** `filter` (search/category/remove), `map` (build cards), `find` (product by ID), `reduce` (totals/counts), `sort` (price), `includes`, `splice`, `forEach`, `join`.
8. **Explain `reduce` in the cart total.** It starts at 0 and adds `price × qty` of each line, returning the grand total.
9. **How does image switching work?** Clicking a thumbnail changes the `src` of the main `<img>` to `images[index]` and moves the active class.
10. **What is event delegation?** One listener on a parent (e.g. the product grid) handles clicks of all children using `event.target.closest()`. It also works for cards created later by JavaScript.
11. **Why `innerHTML` and `map().join("")`?** Cards are generated from data, so adding a product to the array adds it to the page automatically.
12. **How do you stop duplicate cart lines?** `addToCart` looks for a line with the same id, size and colour; if found, it increases `qty`, otherwise it pushes a new line.
13. **Why limit quantity to 10?** To avoid unrealistic orders; it's a constant `SLW.MAX_QTY` that can be changed in one place.
14. **Why is the total not stored in localStorage?** Stored totals can become outdated. Recalculating from the cart each time guarantees it's always correct.
15. **How does the header badge update?** `updateBadges()` counts the saved items and writes the numbers into elements with `data-cart-count` / `data-wishlist-count`; it runs on page load and after every change.
16. **Why wrap everything in an `SLW` object and use `sw-` CSS prefixes?** Because four people's code is combined; prefixes prevent clashes in variable, function and class names.
17. **How is it responsive?** CSS Grid for products (4→3→2→1 columns), Flexbox for toolbars, and `@media` queries at 1024, 820, 640 and 380 px. The cart summary stacks below items on small screens.
18. **How would you add a new product?** Add one object with a new unique ID in `products.js` and three images; every page picks it up automatically.
19. **How does Move to Cart choose size/colour?** It reads the value of that card's `<select>` boxes and passes them to `addToCart`, then removes the item from the wishlist.
20. **What are the limits of this project?** It is front-end only: data lives in one browser, there is no login, real stock or payment. A real shop would need a backend database and payment gateway.

---

## Adding more products
Copy a product block in `js/products.js`, give a new ID (`SLW-023`), and add `slw-023-1/2/3.svg` (or `.jpg`) to `images/products/`. Replace the `swImages()` call with an explicit array of image paths if you use real photos.
