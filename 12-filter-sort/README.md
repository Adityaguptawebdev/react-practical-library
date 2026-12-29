# 12. Filter and Sort

## 1. Practical Question

Display products with category filter and sorting by price and name.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here

## 3. Logic and Steps

Pehle `filter`, phir copy banakar `sort`. `sort()` original array ko change karta hai, isliye `[...array]` zaroori hai.

1. Create `category` and `sortBy` states.
2. Filter by category.
3. Copy the result.
4. Sort numbers with `a - b` and text with `localeCompare`.
5. Display with `map`.

## 4. Expected Output

Products change according to the selected category and sort order.

## 5. Viva Questions

- **What does `a - b` do?** Ascending order; `b - a` is descending.
- **Does sort mutate?** Yes, it changes the same array.
- **Why a compare function for numbers?** Default sort compares as strings, so 100 comes before 20.
- **What is localeCompare?** Compares two strings alphabetically.

## 6. Common Mistakes

- Sorting the state or original array directly.
- Using `a - b` for strings.
- Filtering an already filtered list.

## 7. Hook / Concept Used and Why

`useState`, for selected filter and sort option.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **12-filter-sort**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './12-filter-sort/App.jsx'`.
