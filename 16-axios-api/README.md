# 16. API Integration using Axios

## 1. Practical Question

Use Axios to get posts from an API and add a new post.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here

## 3. Logic and Steps

Axios JSON ko khud convert karta hai aur 404/500 par error throw karta hai. Data `response.data` me milta hai.

1. Install axios.
2. Call `axios.get` in `useEffect`.
3. Save `response.data`.
4. Call `axios.post` on submit.
5. Put the new post at the top of the list.

## 4. Expected Output

Five posts are shown. A new post appears on top (the demo API does not save it permanently). Internet is required.

## 5. Viva Questions

- **Fetch vs Axios?** Axios parses JSON automatically and throws on 4xx/5xx; fetch is built in.
- **GET vs POST?** GET reads data, POST creates data.
- **What is `params`?** Query string values, here `?_limit=5`.
- **What is async/await?** A simple way to work with promises.

## 6. Common Mistakes

- Writing `response.json()` with Axios.
- Forgetting to install axios.
- No try/catch.

## 7. Hook / Concept Used and Why

`useEffect` for the first GET; `useState` for posts, title, loading and error.

## Packages and Run

- Extra frontend package: `npm install axios`
- In this library: run `npm run dev` in the main folder and click **16-axios-api**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './16-axios-api/App.jsx'`.
