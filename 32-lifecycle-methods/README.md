# 32. React Lifecycle Methods

## 1. Practical Question

Demonstrate mounting, updating and unmounting lifecycle methods.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here
- [ClassLifecycle.jsx](./ClassLifecycle.jsx)
- [HookLifecycle.jsx](./HookLifecycle.jsx)

## 3. Logic and Steps

Component ki life: mount (aaya), update (badla), unmount (gaya). Ye methods sirf class component me hote hain; function me `useEffect` use hota hai.

1. Create a class component.
2. Log in constructor, render and componentDidMount.
3. Log in shouldComponentUpdate and componentDidUpdate.
4. Log in componentWillUnmount.
5. Write the same using `useEffect`.

## 4. Expected Output

Console order: constructor, render, componentDidMount. On update: shouldComponentUpdate, render, componentDidUpdate. On hide: componentWillUnmount. StrictMode repeats some messages in development.

## 5. Viva Questions

- **Three phases?** Mounting, Updating, Unmounting.
- **Where to call an API in a class?** componentDidMount.
- **useEffect for componentDidMount?** `useEffect(() => {}, [])`.
- **useEffect for componentWillUnmount?** The returned cleanup function.
- **What does shouldComponentUpdate do?** Returning false stops the re-render.

## 6. Common Mistakes

- Forgetting `super(props)`.
- Calling `setState` inside render.
- Calling `setState` in componentDidUpdate without a condition.

## 7. Hook / Concept Used and Why

Class lifecycle methods, and `useEffect` as their Hook version. This is the only practical that needs a class.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **32-lifecycle-methods**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './32-lifecycle-methods/App.jsx'`.
