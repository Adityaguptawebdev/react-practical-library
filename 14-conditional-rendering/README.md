# 14. Conditional Rendering

## 1. Practical Question

Show different UI for login status, messages and pass/fail result.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here
- [Result.jsx](./Result.jsx)

## 3. Logic and Steps

Condition ke hisaab se alag JSX dikhana. Do option ho to ternary, sirf ek ho to `&&`, zyada ho to `if`.

1. Create the states.
2. Use a ternary for Login/Logout.
3. Use `&&` for messages.
4. Use `if` with return in `Result.jsx`.

## 4. Expected Output

Login text toggles, messages appear after a click, and marks 40 or above show Pass.

## 5. Viva Questions

- **Ternary vs &&?** Ternary has two results; && shows something or nothing.
- **Can we use if inside JSX?** No, only expressions. Use if before return.
- **What happens if a component returns null?** Nothing is displayed.

## 6. Common Mistakes

- `count && <p>` shows `0` when count is 0; write `count > 0 &&`.
- Writing `if` directly inside JSX.
- Comparing input strings without `Number()`.

## 7. Hook / Concept Used and Why

`useState`, for the values used in conditions.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **14-conditional-rendering**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './14-conditional-rendering/App.jsx'`.
