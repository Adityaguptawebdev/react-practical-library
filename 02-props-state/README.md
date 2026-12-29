# 02. Props and State

## 1. Practical Question

Create a component that receives student details through props and manages marks using state.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here
- [Student.jsx](./Student.jsx)

## 3. Logic and Steps

Props bahar se (parent se) aate hain aur read-only hote hain. State component ka apna data hai jo change ho sakta hai.

1. Keep `course` state in `App.jsx`.
2. Pass `name` and `course` to `Student`.
3. Keep `marks` state inside `Student`.
4. Change marks with `setMarks` on button click.

## 4. Expected Output

Each student has separate marks. The course button changes the course for both students.

## 5. Viva Questions

- **Props vs state?** Props come from the parent and are read-only; state is owned by the component.
- **Can a child change props?** No, it should ask the parent through a function.
- **What happens when state changes?** The component re-renders.
- **Is marks shared between the two students?** No, every component instance has its own state.

## 6. Common Mistakes

- Changing state directly (`marks = 10`) instead of `setMarks(10)`.
- Trying to modify props.
- Forgetting `{ }` while destructuring props.

## 7. Hook / Concept Used and Why

`useState`, because marks and course must update the screen when they change.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **02-props-state**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './02-props-state/App.jsx'`.
