# Bugs Fixed in `js/cart.js`

| # | Function | What the user sees | Cause in the code | Fix | How I found it |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `getCartTotal` | Red TypeError in Console when adding an item and header does not update | Loop used `i <= cart.length`, reading `undefined` past the end of `cart` | Changed `i <= cart.length` to `i < cart.length` | DevTools Console showed a red TypeError on `cart[i].price` |
| 2 | `addToCart` | Adding a second different product does not add it as a new item | Used assignment `=` instead of `===` inside `cart.find()` | Changed `item.id = product.id` to `item.id === product.id` | Added two different products and inspected `cart` in Console |
| 3 | `addToCart` | Clicking Add to cart twice on the same product keeps the price at 1 item | Computed `existing.qty + 1` without saving it back to `existing.qty` | Changed `existing.qty + 1;` to `existing.qty += 1;` | Clicked Foxtail Millet twice and checked `cart[0].qty` in Console |
| 4 | `renderCart` | Header shows number of unique products instead of total quantity | Used `cart.length` instead of summing `item.qty` for all items | Used `cart.reduce((sum, item) => sum + item.qty, 0)` for `#cart-count` | Added Foxtail Millet twice and saw `1 items` instead of `2 items` |
| 5 | `removeFromCart` | Removing one product deletes following items, and missing IDs delete the last item | Called `cart.splice(index)` with no delete count and no `index !== -1` check | Added `if (index !== -1)` and changed to `cart.splice(index, 1)` | Ran `removeFromCart("P04")` and `removeFromCart("P99")` in Console |
| 6 | `removeFromCart` | Header count and total do not update after removing an item | `removeFromCart()` did not call `renderCart()` | Added `renderCart();` at the end of `removeFromCart()` | Checked the header after running `removeFromCart("P04")` in Console |
