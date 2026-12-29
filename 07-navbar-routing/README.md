# 07. Navigation Bar with Page Routing

## 1. Practical Question

Create a navigation bar with routing, active link, dynamic route and a 404 page.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here
- [Layout.jsx](./Layout.jsx)
- [Navbar.jsx](./Navbar.jsx)
- [pages/Contact.jsx](./pages/Contact.jsx)
- [pages/CourseDetails.jsx](./pages/CourseDetails.jsx)
- [pages/Courses.jsx](./pages/Courses.jsx)
- [pages/Home.jsx](./pages/Home.jsx)
- [pages/NotFound.jsx](./pages/NotFound.jsx)

## 3. Logic and Steps

Navbar `Layout` me hai isliye har page par dikhta hai. `Outlet` ki jagah current page aata hai.

1. Create `Navbar` with `NavLink`.
2. Put Navbar and `Outlet` in `Layout`.
3. Nest page routes inside the Layout route.
4. Use `courses/:courseName` for the dynamic page.
5. Add `path="*"` for 404.

## 4. Expected Output

Navbar stays on all pages, current link is bold, and a wrong URL shows 404.

## 5. Viva Questions

- **Link vs NavLink?** NavLink also knows if it is active.
- **What is Outlet?** The place where the child route is shown.
- **What does useParams do?** Reads dynamic values from the URL.
- **What does useNavigate do?** Changes the page from code, for example after login.
- **What is an index route?** The default child route.

## 6. Common Mistakes

- Forgetting `Outlet`, so pages do not appear.
- Param name different in the route and `useParams`.
- Forgetting `end` on the Home NavLink when it should match only `/`.

## 7. Hook / Concept Used and Why

`useNavigate` for button navigation and `useParams` to read the course name.

## Packages and Run

- Extra frontend package: `npm install react-router-dom`
- In this library: run `npm run dev` in the main folder and click **07-navbar-routing**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './07-navbar-routing/App.jsx'`.
