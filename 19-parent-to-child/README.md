# 19. Parent to Child Data Passing

## 1. Practical Question

Pass string, object and array data from a parent component to a child component.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here
- [ChildProfile.jsx](./ChildProfile.jsx)

## 3. Logic and Steps

Parent attribute ki tarah data deta hai, child use props me receive karta hai. Data upar se neeche jaata hai.

1. Create data in `App.jsx`.
2. Pass it as props to `ChildProfile`.
3. Destructure props in the child.
4. Use `children` for content between tags.

## 4. Expected Output

Child shows name, age, city and skills. Changing the city input updates the child.

## 5. Viva Questions

- **What are props?** Inputs given to a component.
- **What is one-way data flow?** Data moves from parent to child.
- **What is children?** Content written between the component tags.
- **What is prop drilling?** Passing props through many levels that do not need them.

## 6. Common Mistakes

- Spelling a prop differently in parent and child.
- Passing a number or object without `{ }`.
- Trying to change props in the child.

## 7. Hook / Concept Used and Why

`useState` for the city; the main concept is props.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **19-parent-to-child**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './19-parent-to-child/App.jsx'`.
