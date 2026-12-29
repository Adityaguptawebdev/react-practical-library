# 35. useReducer

## 1. Practical Question

Create a counter using the useReducer Hook.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here
- [counterReducer.js](./counterReducer.js)

## 3. Logic and Steps

Component `dispatch` se action bhejta hai, reducer purani state aur action dekh kar nayi state return karta hai.

1. Create `initialState`.
2. Write the reducer with `switch`.
3. Call `useReducer`.
4. Dispatch actions on button clicks.

## 4. Expected Output

Count changes by +1, -1 or +5, and Reset makes it 0.

## 5. Viva Questions

- **useState vs useReducer?** useState for simple state; useReducer for many related updates.
- **What is an action?** An object that tells what happened, usually with `type`.
- **What is payload?** Extra data in the action.
- **What is a pure function?** Same input gives same output, with no side effects.

## 6. Common Mistakes

- Changing state directly in the reducer.
- Forgetting `return`.
- Spelling the action type differently.

## 7. Hook / Concept Used and Why

`useReducer`, because all update logic stays in one place.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **35-usereducer**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './35-usereducer/App.jsx'`.
