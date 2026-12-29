# 29. Context API

## 1. Practical Question

Use Context API to share theme data between components without prop drilling.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here
- [Page.jsx](./Page.jsx)
- [ThemeButton.jsx](./ThemeButton.jsx)
- [ThemeContext.jsx](./ThemeContext.jsx)
- [ThemeText.jsx](./ThemeText.jsx)

## 3. Logic and Steps

Provider ke andar koi bhi component direct value le sakta hai. Beech wale components ko props pass nahi karne padte.

1. Create context with `createContext`.
2. Make `ThemeProvider` with state.
3. Wrap the app with it.
4. Read values using `useContext` (inside `useTheme`).

## 4. Expected Output

The button changes the theme of the text, although `Page` passes no props.

## 5. Viva Questions

- **What problem does Context solve?** Prop drilling.
- **What does Provider do?** Gives the value to all components inside it.
- **Context vs Redux?** Context is built in and good for simple shared data; Redux suits large, complex state.
- **What happens when the value changes?** All components using the context re-render.

## 6. Common Mistakes

- Using context outside the Provider.
- Forgetting `{children}` in the Provider.
- Using Context for data needed by only one component.

## 7. Hook / Concept Used and Why

`useContext` to read shared data; `useState` to store the theme.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **29-context-api**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './29-context-api/App.jsx'`.
