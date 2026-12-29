# 15. Fetch API

## 1. Practical Question

Fetch users from an API using fetch() and display them with loading and error states.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here

## 3. Logic and Steps

Component load hone par `useEffect` API call karta hai. Teen cheezein handle karo: loading, error, data.

1. Create `users`, `loading`, `error` states.
2. Write an async function inside `useEffect`.
3. Check `response.ok`.
4. Convert with `response.json()`.
5. Use try/catch/finally.

## 4. Expected Output

"Loading..." then a list of 10 users. Without internet, an error message. Internet is required.

## 5. Viva Questions

- **Why useEffect?** API call is a side effect and should not run on every render.
- **Why `[]`?** To call only once after the first render.
- **Can the effect callback be async?** No, create an async function inside it.
- **Does fetch reject on 404?** No, only on network failure.
- **Why is the API called twice in development?** `StrictMode` mounts twice to find bugs; not in production.

## 6. Common Mistakes

- Forgetting `[]`, causing an infinite loop.
- Forgetting `await` before `response.json()`.
- `useEffect(async () => ...)`.

## 7. Hook / Concept Used and Why

`useEffect` to call the API; `useState` for data, loading and error.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **15-fetch-api**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './15-fetch-api/App.jsx'`.
