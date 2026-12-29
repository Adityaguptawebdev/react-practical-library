# 30. Custom Hooks

## 1. Practical Question

Create custom hooks for counter, toggle and fetching data.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here
- [hooks/useCounter.js](./hooks/useCounter.js)
- [hooks/useFetch.js](./hooks/useFetch.js)
- [hooks/useToggle.js](./hooks/useToggle.js)

## 3. Logic and Steps

Jo logic baar baar likhna pade use `use...` naam ke function me daal do. Hook logic share karta hai, state nahi.

1. Create a function starting with `use`.
2. Move state and effects into it.
3. Return the needed values.
4. Call it in a component.

## 4. Expected Output

Counter starts at 5, text toggles, and users load from the API. Internet is required for useFetch.

## 5. Viva Questions

- **What is a custom hook?** A function starting with `use` that uses other Hooks.
- **Why the `use` prefix?** React tools can check the rules of Hooks.
- **Is state shared between two components using the same hook?** No, each call has its own state.
- **Rules of Hooks?** Call only at the top level, and only in components or custom hooks.

## 6. Common Mistakes

- Calling a Hook inside if or a loop.
- Name without `use`.
- Returning JSX; a hook should return data and functions.

## 7. Hook / Concept Used and Why

`useState` and `useEffect` inside custom hooks, to reuse logic.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **30-custom-hooks**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './30-custom-hooks/App.jsx'`.
