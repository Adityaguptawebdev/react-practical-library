# 24. Tabs Component

## 1. Practical Question

Create a tabs component that shows content of the selected tab.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here
- [Tabs.jsx](./Tabs.jsx)

## 3. Logic and Steps

State me active tab ka index rakho aur `tabs[activeIndex]` ka content dikhao.

1. Create the tabs array.
2. Store `activeIndex`.
3. Make buttons using `map`.
4. Show the active content.

## 4. Expected Output

Clicking a tab makes it bold and shows its content.

## 5. Viva Questions

- **Why store only the index?** Content can be found from the array using it.
- **How is Tabs reusable?** Data comes from props.
- **Tabs vs accordion?** Tabs always show one section; an accordion can close all.

## 6. Common Mistakes

- Creating separate state for each tab.
- `onClick={setActiveIndex(index)}` without an arrow function.

## 7. Hook / Concept Used and Why

`useState`, to remember the active tab.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **24-tabs**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './24-tabs/App.jsx'`.
