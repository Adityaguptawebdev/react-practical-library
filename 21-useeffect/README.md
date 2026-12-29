# 21. useEffect Implementation

## 1. Practical Question

Demonstrate useEffect with no dependency, empty dependency, with dependency and cleanup.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here
- [WindowWidth.jsx](./WindowWidth.jsx)

## 3. Logic and Steps

Side effect = render ke bahar ka kaam (API, timer, title). Dependency array batata hai effect kab chalega.

1. Write an effect without an array.
2. Write one with `[]`.
3. Write one with `[count]` to change the tab title.
4. Add and remove a resize listener in `WindowWidth`.

## 4. Expected Output

Messages in the console, the tab title shows the count, and the width updates on resize.

## 5. Viva Questions

- **When does useEffect run?** After React updates the screen.
- **Meaning of `[]`?** Run once after mounting.
- **When does cleanup run?** Before the effect runs again and on unmount.
- **Why twice in development?** StrictMode does an extra mount to check cleanup.

## 6. Common Mistakes

- Missing dependency array with a state update causes an infinite loop.
- Forgetting cleanup of listeners and timers.
- Using a value in the effect but not in dependencies.

## 7. Hook / Concept Used and Why

`useEffect`, to run code after render.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **21-useeffect**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './21-useeffect/App.jsx'`.
