# 31. File Upload

## 1. Practical Question

Create a file upload form with preview and upload the file to a server.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here
- [backend/package.json](./backend/package.json)
- [backend/server.js](./backend/server.js)

## 3. Logic and Steps

File `event.target.files[0]` se milti hai. `FormData` me daal kar backend ko bhejte hain, jahan multer use save karta hai.

1. Read the selected file.
2. Show name, type and size.
3. Create an image preview with `URL.createObjectURL`.
4. Add the file to `FormData`.
5. Send it using POST.
6. Save it with multer in the backend.

## 4. Expected Output

File details and image preview appear. After Upload: "photo.png uploaded successfully". The file is saved in `backend/uploads`. Preview works without the backend.

## 5. Viva Questions

- **What is FormData?** An object used to send files and form fields.
- **What is multer?** Express middleware for file uploads.
- **Why not set Content-Type?** The browser adds it with the correct boundary.
- **Can a file input be controlled with value?** No, it is read-only for security.
- **Why revokeObjectURL?** To free memory.

## 6. Common Mistakes

- Different field names in `append('file')` and `upload.single('file')`.
- Using `event.target.value` instead of `files[0]`.
- Setting `Content-Type` manually.

## 7. Hook / Concept Used and Why

`useState` for file and message; `useEffect` to create and free the preview URL.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **31-file-upload**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './31-file-upload/App.jsx'`.

### Backend (port 5003)

Open a second terminal:

```bash
cd 31-file-upload/backend
npm install
npm start
```

Backend packages (already in its package.json): `express cors multer`
