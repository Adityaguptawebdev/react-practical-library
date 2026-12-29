# 17. CRUD Operations

## 1. Practical Question

Create a student management app with Create, Read, Update and Delete.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here
- [StudentForm.jsx](./StudentForm.jsx)
- [StudentTable.jsx](./StudentTable.jsx)

## 3. Logic and Steps

`editId` decide karta hai form Add kar raha hai ya Update. `null` = add mode, id = edit mode.

1. Store students, formData and editId.
2. Create with spread.
3. Read with `map` in the table.
4. Update with `map`.
5. Delete with `filter`.
6. Reset the form after saving.

## 4. Expected Output

Students can be added, edited in the same form and deleted. Data resets on refresh.

## 5. Viva Questions

- **Full form of CRUD?** Create, Read, Update, Delete.
- **HTTP methods for CRUD?** POST, GET, PUT/PATCH, DELETE.
- **How does one form do add and edit?** With `editId`.
- **Why is data lost on refresh?** State is only in memory.

## 6. Common Mistakes

- Forgetting to reset `editId`.
- Changing the object directly instead of a copy.
- Cancel button without `type="button"` submits the form.

## 7. Hook / Concept Used and Why

`useState`, for the list, the form and the edit mode.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **17-crud-operations**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './17-crud-operations/App.jsx'`.
