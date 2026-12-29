# 18. Local Storage

## 1. Practical Question

Save notes in local storage and retrieve them after page refresh.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here

## 3. Logic and Steps

Local storage sirf string save karta hai. Save karte waqt `JSON.stringify`, read karte waqt `JSON.parse`.

1. Read saved notes in `getSavedNotes`.
2. Pass this function to `useState`.
3. Save in `useEffect` when notes change.
4. Clear by setting an empty array.

## 4. Expected Output

Notes remain after refresh. Clear all removes them.

## 5. Viva Questions

- **localStorage vs sessionStorage?** localStorage stays after closing the browser; sessionStorage is cleared when the tab closes.
- **Why JSON.stringify?** Storage accepts only strings.
- **Why pass a function to useState?** It runs only on the first render.
- **Is it safe for passwords?** No, any JavaScript on the page can read it.

## 6. Common Mistakes

- Saving an object without `JSON.stringify` gives `[object Object]`.
- Not handling `null` on first use.
- Loading in one effect and saving in another can overwrite saved data with `[]`.

## 7. Hook / Concept Used and Why

`useState` with an initial function to load; `useEffect` to save after every change.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **18-local-storage**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './18-local-storage/App.jsx'`.
