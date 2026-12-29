# 08. Todo Application

## 1. Practical Question

Create a Todo app to add, delete and complete tasks.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here
- [TodoItem.jsx](./TodoItem.jsx)

## 3. Logic and Steps

Todos ek array of objects hai. Add = spread, Delete = `filter`, Complete = `map`. Purane array ko directly change nahi karte.

1. Create `text` and `todos` states.
2. Add a new object with id, text and completed.
3. Delete using `filter`.
4. Toggle using `map`.
5. Show each task with `TodoItem`.

## 4. Expected Output

Tasks can be added, ticked (line-through) and deleted. Completed count updates.

## 5. Viva Questions

- **Why use key?** React identifies each list item with it.
- **Why not `todos.push()`?** It mutates the same array, so React may not re-render.
- **Why preventDefault?** To stop the page reload on form submit.
- **filter vs map?** filter removes items, map changes items.

## 6. Common Mistakes

- Using `push`.
- Using index as key when items can be deleted.
- `onClick={onDelete(id)}` instead of `onClick={() => onDelete(id)}`.
- Adding empty tasks.

## 7. Hook / Concept Used and Why

`useState`, for the input text and the task list.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **08-todo-app**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './08-todo-app/App.jsx'`.
