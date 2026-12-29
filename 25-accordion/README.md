# 25. Accordion Component

## 1. Practical Question

Create an FAQ accordion where only one answer is open at a time.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here
- [Accordion.jsx](./Accordion.jsx)

## 3. Logic and Steps

`openId` me khule hue item ki id hai. Same item par click karo to `null`, yaani band.

1. Create the questions array.
2. Store `openId` as null.
3. Toggle in `toggleItem`.
4. Show the answer only when ids match.

## 4. Expected Output

Clicking a question opens its answer and closes the previous one. Clicking again closes it.

## 5. Viva Questions

- **Why null at the start?** No item is open.
- **How to allow many open items?** Store an array of open ids.
- **Which rendering is used for the answer?** Conditional rendering with `&&`.

## 6. Common Mistakes

- One boolean for all items, so all open together.
- Not closing the item on second click.

## 7. Hook / Concept Used and Why

`useState`, to remember which item is open.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **25-accordion**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './25-accordion/App.jsx'`.
