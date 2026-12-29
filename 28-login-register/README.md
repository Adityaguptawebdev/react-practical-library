# 28. Login and Registration

## 1. Practical Question

Create registration and login forms with validation and a welcome screen.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here
- [LoginForm.jsx](./LoginForm.jsx)
- [RegisterForm.jsx](./RegisterForm.jsx)
- [userStorage.js](./userStorage.js)

## 3. Logic and Steps

Register user ko local storage me save karta hai. Login wahan email aur password match karta hai.

1. Write `getUsers` and `saveUser`.
2. Check duplicate email in Register.
3. Find the user in Login.
4. Save the logged-in user in `App` state.
5. Show Welcome and Logout.

## 4. Expected Output

After registration the user can log in. Wrong details show "Invalid email or password".

## 5. Viva Questions

- **Is this secure?** No, it is only for practice. A real app checks login on the server.
- **How are passwords stored in real apps?** As a hash, for example with bcrypt.
- **Authentication vs authorization?** Who you are vs what you can access.
- **What is JWT?** A signed token the server gives after login.
- **Why does refresh log out?** The logged-in user is only in state.

## 6. Common Mistakes

- Not handling `null` from local storage.
- Allowing duplicate emails.
- Telling exactly whether email or password is wrong.

## 7. Hook / Concept Used and Why

`useState`, for form values, messages, current page and logged-in user.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **28-login-register**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './28-login-register/App.jsx'`.
