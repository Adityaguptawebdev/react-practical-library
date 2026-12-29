# 27. Shopping Cart

## 1. Practical Question

Create a shopping cart to add and remove products, change quantity and show the total.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here
- [Cart.jsx](./Cart.jsx)
- [ProductList.jsx](./ProductList.jsx)

## 3. Logic and Steps

Product pehle se cart me hai to quantity badhao, nahi to `quantity: 1` ke saath add karo. Total `reduce` se nikalta hai.

1. Create the products array.
2. Store `cartItems`.
3. Check with `some` before adding.
4. Change quantity with `map` and remove zero items with `filter`.
5. Calculate total with `reduce`.

## 4. Expected Output

Products are added with quantity and total. Empty cart shows "Cart is empty".

## 5. Viva Questions

- **What does reduce do?** Converts an array into one value.
- **Why is total not in state?** It can be calculated from cartItems.
- **What does some return?** true if at least one item matches.
- **Why keep the cart in App?** Both ProductList and Cart need it (lifting state up).

## 6. Common Mistakes

- Adding the same product twice as separate items.
- Forgetting the initial value `0` in reduce.
- Doing `item.quantity++` directly.

## 7. Hook / Concept Used and Why

`useState`, for the cart items.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **27-shopping-cart**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './27-shopping-cart/App.jsx'`.
