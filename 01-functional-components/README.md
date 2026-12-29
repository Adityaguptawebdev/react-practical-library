# 01. Functional Components

## 1. Practical Question

Create a React app using functional components. Show Header, Student Card and Footer as separate components.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here
- [Footer.jsx](./Footer.jsx)
- [Header.jsx](./Header.jsx)
- [StudentCard.jsx](./StudentCard.jsx)

## 3. Logic and Steps

Component ek JavaScript function hai jo JSX return karta hai. Ek baar banao, kai baar use karo.

1. Create `Header.jsx`, `StudentCard.jsx` and `Footer.jsx`.
2. Return JSX from each function and `export default` it.
3. Import them in `App.jsx`.
4. Use them like tags: `<Header />`.

## 4. Expected Output

A heading, the same student card two times, and the current year.

## 5. Viva Questions

- **What is a component?** A reusable piece of UI.
- **What is JSX?** HTML-like syntax inside JavaScript.
- **Functional vs class component?** Functional is a simple function and uses Hooks; class uses `this` and lifecycle methods.
- **Why wrap JSX in one parent?** A component must return a single root element. Use a `div` or fragment `<>...</>`.

## 6. Common Mistakes

- Component name in small letters (`header`): React treats it as an HTML tag.
- Forgetting `export default`.
- Returning two elements without a parent.

## 7. Hook / Concept Used and Why

No Hook. Concept: functional components and reusability.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **01-functional-components**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './01-functional-components/App.jsx'`.
