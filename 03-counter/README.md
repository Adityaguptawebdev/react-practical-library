# 03. Counter

## 1. Practical Question

Create a counter with Increment, Decrement and Reset buttons.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here

## 3. Logic and Steps

`count` state me number rakho. Button click par `setCount` call karo, React screen khud update karega.

1. Create state with `useState(0)`.
2. Show `{count}`.
3. Add three buttons.
4. Call `setCount` with +1, -1 and 0.

## 4. Expected Output

Count starts at 0 and changes on every click. Reset makes it 0.

## 5. Viva Questions

- **What does useState return?** An array: current value and setter function.
- **Why not a normal variable?** Changing it does not re-render the component.
- **What is `setCount(prev => prev + 1)`?** Functional update; it uses the latest value and is safer for many updates together.
- **Is setCount immediate?** No, the new value is available in the next render.

## 6. Common Mistakes

- `onClick={setCount(count + 1)}` runs during render and causes an infinite loop; use an arrow function.
- Writing `count++`.
- Forgetting to import `useState`.

## 7. Hook / Concept Used and Why

`useState`, because the count must be remembered and shown again after every change.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **03-counter**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './03-counter/App.jsx'`.
