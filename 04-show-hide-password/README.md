# 04. Show and Hide Password

## 1. Practical Question

Create a password field with a button to show or hide the password.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here

## 3. Logic and Steps

Input ka `type` hi sab kuch hai: `password` hide karta hai, `text` show karta hai. Ek boolean state se type badlo.

1. Create `password` and `showPassword` states.
2. Make the input controlled.
3. Set type using a ternary operator.
4. Toggle with `!showPassword`.

## 4. Expected Output

Password appears as dots. Show makes it readable and the button text becomes Hide.

## 5. Viva Questions

- **What is a controlled input?** Its value comes from React state.
- **How do you toggle a boolean?** `setValue(!value)`.
- **Is the typed value lost on toggle?** No, it is stored in state.

## 6. Common Mistakes

- Using `value` without `onChange`, so the input cannot be edited.
- Button inside a form without `type="button"` submits the form.
- Storing "true"/"false" as strings.

## 7. Hook / Concept Used and Why

`useState`, for the password text and for the visible/hidden flag.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **04-show-hide-password**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './04-show-hide-password/App.jsx'`.
