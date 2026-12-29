# 11. Search Functionality

## 1. Practical Question

Create a search box that filters a list of students.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here

## 3. Logic and Steps

State me sirf search text rakho. Filtered list har render par original list se calculate hoti hai.

1. Create `searchText` state.
2. Convert both texts to lowercase.
3. Use `filter` with `includes`.
4. Show the result with `map`.
5. Show a message if nothing matches.

## 4. Expected Output

The list becomes smaller while typing. "No student found" appears for no match.

## 5. Viva Questions

- **Why toLowerCase?** For case-insensitive search.
- **Does filter change the original array?** No, it returns a new array.
- **Why not keep the filtered list in state?** It can be calculated from existing data.
- **What is debouncing?** Waiting for the user to stop typing before searching.

## 6. Common Mistakes

- Replacing the original list with the filtered list, so items do not come back.
- Forgetting `return` when the arrow function uses `{ }`.

## 7. Hook / Concept Used and Why

`useState`, for the search text.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **11-search**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './11-search/App.jsx'`.
