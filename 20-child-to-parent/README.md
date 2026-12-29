# 20. Child to Parent Communication

## 1. Practical Question

Send data from a child component to its parent.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here
- [ChildForm.jsx](./ChildForm.jsx)

## 3. Logic and Steps

Parent apna function props se child ko deta hai. Child us function ko data ke saath call karta hai.

1. Create `message` state in the parent.
2. Write `receiveMessage`.
3. Pass it as `onSendMessage`.
4. Child calls `onSendMessage(text)` on submit.

## 4. Expected Output

Text typed in the child is shown in the parent after clicking the button.

## 5. Viva Questions

- **How does a child send data to its parent?** By calling a function received through props.
- **What is a callback?** A function passed to another function or component.
- **What is lifting state up?** Keeping shared state in the common parent.
- **How do siblings share data?** Through the common parent.

## 6. Common Mistakes

- Passing `receiveMessage()` instead of `receiveMessage`.
- Keeping the message only in the child state.
- Different prop names.

## 7. Hook / Concept Used and Why

`useState` in both components; the main concept is a callback prop.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **20-child-to-parent**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './20-child-to-parent/App.jsx'`.
