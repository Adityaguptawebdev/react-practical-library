# 33. Node.js and Express Basic API

## 1. Practical Question

Create a REST API using Node.js and Express and display its data in React.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here
- [backend/package.json](./backend/package.json)
- [backend/server.js](./backend/server.js)

## 3. Logic and Steps

Express server routes banata hai. React `fetch` se in routes ko call karta hai. Data abhi memory (array) me hai.

1. Create the Express app.
2. Add `cors()` and `express.json()`.
3. Write GET, POST, PUT and DELETE routes.
4. Start with `app.listen`.
5. Call GET and POST from React.

## 4. Expected Output

React shows Aman and Priya and can add a student. PUT and DELETE can be tested in Postman at `http://localhost:5001/api/students/1` (PUT body: `{ "name": "Rahul" }`).

## 5. Viva Questions

- **What is Node.js?** A runtime to run JavaScript outside the browser.
- **What is Express?** A web framework for Node.js.
- **What is middleware?** A function that runs between request and response.
- **What is CORS?** A browser rule for requests between different origins.
- **req.params vs req.body vs req.query?** URL part, request data, and values after `?`.
- **Status 200, 201, 400, 404, 500?** OK, Created, Bad request, Not found, Server error.

## 6. Common Mistakes

- Forgetting `express.json()`, so `req.body` is undefined.
- Forgetting `cors()`.
- Comparing `req.params.id` (string) with a number id.
- Using port 5000 on Mac, where AirPlay may already use it.

## 7. Hook / Concept Used and Why

`useEffect` to load students; `useState` to store them. Backend concept: REST API.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **33-node-express-api**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './33-node-express-api/App.jsx'`.

### Backend (port 5001)

Open a second terminal:

```bash
cd 33-node-express-api/backend
npm install
npm start
```

Backend packages (already in its package.json): `express cors`
