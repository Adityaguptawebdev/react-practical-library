# 06. React Router

## 1. Practical Question

Create a React app with Home, About, Services and Contact pages using React Router.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here
- [About.jsx](./About.jsx)
- [Contact.jsx](./Contact.jsx)
- [Home.jsx](./Home.jsx)
- [Services.jsx](./Services.jsx)

## 3. Logic and Steps

Router URL ko dekh kar sahi component dikhata hai. `Link` page reload kiye bina URL badalta hai.

1. Install `react-router-dom`.
2. Create four page components.
3. Wrap the app in `BrowserRouter`.
4. Add `Link` for navigation.
5. Add a `Route` for each path inside `Routes`.

## 4. Expected Output

Clicking a link changes the URL and page without a full reload.

## 5. Viva Questions

- **Link vs anchor tag?** `Link` does not reload the page; `<a>` does.
- **What does Routes do?** Shows the best matching Route.
- **What is BrowserRouter?** It connects React with the browser URL.
- **What is an SPA?** Single Page Application: one HTML page, content changes with JavaScript.

## 6. Common Mistakes

- Using `Link` outside `BrowserRouter`.
- Using old `Switch` or `component={Home}`; from v6 use `Routes` and `element={<Home />}`.
- Using two BrowserRouters in one app.

## 7. Hook / Concept Used and Why

No Hook. Concept: client-side routing.

## Packages and Run

- Extra frontend package: `npm install react-router-dom`
- In this library: run `npm run dev` in the main folder and click **06-react-router**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './06-react-router/App.jsx'`.
