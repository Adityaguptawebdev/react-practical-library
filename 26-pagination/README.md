# 26. Pagination

## 1. Practical Question

Display a list with pagination, page numbers, Next and Previous.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here
- [Pagination.jsx](./Pagination.jsx)

## 3. Logic and Steps

`slice(start, end)` se sirf current page ke items lo. Start = (page - 1) * itemsPerPage.

1. Store `currentPage`.
2. Find total pages with `Math.ceil`.
3. Find the start index.
4. Use `slice`.
5. Create page buttons and disable them at the ends.

## 4. Expected Output

Five students per page, and three on the last page (Page 5 of 5).

## 5. Viva Questions

- **Why Math.ceil?** 23 / 5 = 4.6, so 5 pages are needed.
- **slice vs splice?** slice returns a copy; splice changes the array.
- **Client vs server pagination?** Client loads all data once; server sends one page at a time.

## 6. Common Mistakes

- Forgetting `- 1` in the start index.
- Using `splice`.
- Not disabling Next on the last page.

## 7. Hook / Concept Used and Why

`useState`, for the current page. Other values are calculated.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **26-pagination**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './26-pagination/App.jsx'`.
