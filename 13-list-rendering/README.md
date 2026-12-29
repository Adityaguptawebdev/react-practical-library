# 13. List Rendering using map()

## 1. Practical Question

Display an array of subjects and a table of students using map().

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here

## 3. Logic and Steps

`map()` array ke har item ko JSX me badalta hai. Har item ko unique `key` do.

1. Create the arrays.
2. Use `map` inside `{ }`.
3. Return `<li>` or `<tr>` for each item.
4. Add a unique `key`.

## 4. Expected Output

A list of four subjects and a table with three students.

## 5. Viva Questions

- **Why map and not forEach?** map returns a new array; forEach returns undefined.
- **Why key?** It helps React find which item changed.
- **Can index be a key?** Only if the list never changes order and items are not added or removed.

## 6. Common Mistakes

- Missing `key`.
- Using `{ }` in the arrow function without `return`.
- Putting key inside the child instead of on the outer element in map.

## 7. Hook / Concept Used and Why

No Hook. Concept: list rendering with keys.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **13-list-rendering**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './13-list-rendering/App.jsx'`.
