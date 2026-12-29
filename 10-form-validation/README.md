# 10. Form Validation

## 1. Practical Question

Create a form with validation for name, email, phone, password and confirm password.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here
- [validateForm.js](./validateForm.js)

## 3. Logic and Steps

`validateForm` ek errors object return karta hai. Object khali hai to form valid hai.

1. Store form values and errors.
2. Check each field in `validateForm.js`.
3. Save returned errors in state.
4. Show each error near its input.
5. Submit only when there are no errors.

## 4. Expected Output

Wrong fields show red messages. Correct data shows "Form submitted successfully".

## 5. Viva Questions

- **Client vs server validation?** Client gives quick feedback; server is needed for security.
- **What is regex?** A pattern used to check text.
- **What does `test()` return?** true or false.
- **What does noValidate do?** Turns off built-in browser validation.

## 6. Common Mistakes

- Not clearing old errors.
- Checking `errors` state immediately after `setErrors` (it still has the old value).
- Forgetting `^` and `$` in regex.

## 7. Hook / Concept Used and Why

`useState`, for form values, errors and the success message.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **10-form-validation**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './10-form-validation/App.jsx'`.
