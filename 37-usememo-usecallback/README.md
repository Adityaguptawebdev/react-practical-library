# 37. useMemo and useCallback

## 1. Practical Question

Optimise a component using useMemo, useCallback and React.memo.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here
- [AddButton.jsx](./AddButton.jsx)

## 3. Logic and Steps

`useMemo` value yaad rakhta hai, `useCallback` function yaad rakhta hai. Dependency same ho to dobara nahi banate.

1. Calculate total in `useMemo` with `[numbers]`.
2. Create `addNumber` in `useCallback`.
3. Wrap the child with `memo`.
4. Type in the input and watch the console.

## 4. Expected Output

Typing does not print "Calculating total" or "AddButton rendered". Adding a number recalculates the total only.

## 5. Viva Questions

- **useMemo vs useCallback?** useMemo stores a result; useCallback stores a function.
- **What does React.memo do?** Skips re-render when props are the same.
- **Why is useCallback needed with memo?** A new function on every render counts as a changed prop.
- **Use them everywhere?** No, only when there is a real performance need.

## 6. Common Mistakes

- Missing dependencies, which gives old values.
- Using useCallback without memo on the child.
- Using them for very small calculations.

## 7. Hook / Concept Used and Why

`useMemo` and `useCallback`, to avoid unnecessary work.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **37-usememo-usecallback**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './37-usememo-usecallback/App.jsx'`.
