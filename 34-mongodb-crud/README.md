# 34. MongoDB Basic CRUD

## 1. Practical Question

Create a full stack student app with React, Express and MongoDB CRUD.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here
- [backend/models/Student.js](./backend/models/Student.js)
- [backend/package.json](./backend/package.json)
- [backend/server.js](./backend/server.js)

## 3. Logic and Steps

React -> Express -> Mongoose -> MongoDB. Schema data ka structure batata hai, Model se database operations karte hain.

1. Connect with `mongoose.connect`.
2. Create schema and model in `models/Student.js`.
3. Write routes using `create`, `find`, `findByIdAndUpdate`, `findByIdAndDelete`.
4. Call them from React with Axios.
5. Reload the list after every change.

## 4. Expected Output

Students can be added, edited and deleted, and they remain after refresh or server restart.

## 5. Viva Questions

- **What is MongoDB?** A NoSQL database that stores documents.
- **What is Mongoose?** A library to use MongoDB with schemas in Node.js.
- **Schema vs Model?** Schema is structure; Model performs operations.
- **Collection vs document?** Like a table and a row.
- **What is `_id`?** Unique id created automatically.
- **What is MERN?** MongoDB, Express, React, Node.js.

## 6. Common Mistakes

- MongoDB service not running.
- Using `student.id` instead of `student._id` in React.
- Forgetting `await`.
- With Express 4, async errors are not handled automatically; use try/catch in each route.

## 7. Hook / Concept Used and Why

`useEffect` to load data; `useState` for list, form and edit mode. Backend concept: Mongoose model.

## Packages and Run

- Extra frontend package: `npm install axios`
- In this library: run `npm run dev` in the main folder and click **34-mongodb-crud**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './34-mongodb-crud/App.jsx'`.

### Backend (port 5002)

Open a second terminal (MongoDB must be running first):

```bash
cd 34-mongodb-crud/backend
npm install
npm start
```

Backend packages (already in its package.json): `express cors mongoose`

Default database: `mongodb://127.0.0.1:27017/practicaldb`. For MongoDB Atlas (Mac/Linux):

```bash
MONGO_URL="your-atlas-url" npm start
```
