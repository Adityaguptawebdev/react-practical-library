# 36. useRef

## 1. Practical Question

Use useRef to focus an input and to build a stopwatch.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here
- [FocusInput.jsx](./FocusInput.jsx)
- [Stopwatch.jsx](./Stopwatch.jsx)

## 3. Logic and Steps

`useRef` ek dabba hai jiski value `.current` me hoti hai. Ise badalne se re-render nahi hota.

1. Create `inputRef` and attach it with `ref`.
2. Call `inputRef.current.focus()`.
3. Store the interval id in `intervalRef`.
4. Clear it on Stop, Reset and unmount.

## 4. Expected Output

Focus puts the cursor in the input. Stopwatch starts, stops and resets.

## 5. Viva Questions

- **useRef vs useState?** Changing a ref does not re-render; changing state does.
- **Two uses of useRef?** Access DOM elements and keep values between renders.
- **Why not a normal variable for the interval id?** It is lost on re-render.

## 6. Common Mistakes

- Forgetting `.current`.
- Using a ref for data shown on screen.
- Starting many intervals by clicking Start again.

## 7. Hook / Concept Used and Why

`useRef` for the DOM element and interval id; `useState` for seconds; `useEffect` for cleanup.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **36-useref**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './36-useref/App.jsx'`.
