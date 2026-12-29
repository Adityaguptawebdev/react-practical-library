# React.js Full Stack Practical Library

37 small, independent React practicals for college exams. Simple code, no CSS framework.

## Run

Node.js 20.19+ (or 22.12+) is required.

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173) and click any practical.

Practicals 31, 33 and 34 also have a backend. Start it in a second terminal:

```bash
cd 33-node-express-api/backend
npm install
npm start
```

Practical 34 also needs MongoDB running. Practicals 15, 16 and 30 need internet.

## Practicals

| No. | Practical | Extra package | Backend (port) |
| --- | --- | --- | --- |
| 01 | [Functional Components](./01-functional-components/README.md) | - | - |
| 02 | [Props and State](./02-props-state/README.md) | - | - |
| 03 | [Counter](./03-counter/README.md) | - | - |
| 04 | [Show and Hide Password](./04-show-hide-password/README.md) | - | - |
| 05 | [Image Slider](./05-image-slider/README.md) | - | - |
| 06 | [React Router](./06-react-router/README.md) | react-router-dom | - |
| 07 | [Navigation Bar with Page Routing](./07-navbar-routing/README.md) | react-router-dom | - |
| 08 | [Todo Application](./08-todo-app/README.md) | - | - |
| 09 | [Form Handling](./09-form-handling/README.md) | - | - |
| 10 | [Form Validation](./10-form-validation/README.md) | - | - |
| 11 | [Search Functionality](./11-search/README.md) | - | - |
| 12 | [Filter and Sort](./12-filter-sort/README.md) | - | - |
| 13 | [List Rendering using map()](./13-list-rendering/README.md) | - | - |
| 14 | [Conditional Rendering](./14-conditional-rendering/README.md) | - | - |
| 15 | [Fetch API](./15-fetch-api/README.md) | - | - |
| 16 | [API Integration using Axios](./16-axios-api/README.md) | axios | - |
| 17 | [CRUD Operations](./17-crud-operations/README.md) | - | - |
| 18 | [Local Storage](./18-local-storage/README.md) | - | - |
| 19 | [Parent to Child Data Passing](./19-parent-to-child/README.md) | - | - |
| 20 | [Child to Parent Communication](./20-child-to-parent/README.md) | - | - |
| 21 | [useEffect Implementation](./21-useeffect/README.md) | - | - |
| 22 | [Digital Clock and Timer](./22-digital-clock-timer/README.md) | - | - |
| 23 | [Calculator](./23-calculator/README.md) | - | - |
| 24 | [Tabs Component](./24-tabs/README.md) | - | - |
| 25 | [Accordion Component](./25-accordion/README.md) | - | - |
| 26 | [Pagination](./26-pagination/README.md) | - | - |
| 27 | [Shopping Cart](./27-shopping-cart/README.md) | - | - |
| 28 | [Login and Registration](./28-login-register/README.md) | - | - |
| 29 | [Context API](./29-context-api/README.md) | - | - |
| 30 | [Custom Hooks](./30-custom-hooks/README.md) | - | - |
| 31 | [File Upload](./31-file-upload/README.md) | - | Yes (5003) |
| 32 | [React Lifecycle Methods](./32-lifecycle-methods/README.md) | - | - |
| 33 | [Node.js and Express Basic API](./33-node-express-api/README.md) | - | Yes (5001) |
| 34 | [MongoDB Basic CRUD](./34-mongodb-crud/README.md) | axios | Yes (5002) |
| 35 | [useReducer](./35-usereducer/README.md) | - | - |
| 36 | [useRef](./36-useref/README.md) | - | - |
| 37 | [useMemo and useCallback](./37-usememo-usecallback/README.md) | - | - |

## Use One Practical in Another Project

```bash
npm create vite@latest my-app -- --template react
cd my-app
npm install
```

1. Copy a folder, for example `03-counter`, into `my-app/src/`.
2. In `src/main.jsx` change the import to `import App from './03-counter/App.jsx'`.
3. Install the extra package from the table, if any.
4. Run `npm run dev`.

## How to Revise

1. Read the question in the practical's README and write the code yourself.
2. Compare it with `App.jsx`.
3. Revise the viva questions and common mistakes.

`src/Launcher.jsx` only opens the practicals; it is not part of any answer.
In development `StrictMode` runs effects twice, so some console messages appear two times. This is normal.
