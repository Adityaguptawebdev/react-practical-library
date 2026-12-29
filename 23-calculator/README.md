# 23. Calculator

## 1. Practical Question

Create a calculator for addition, subtraction, multiplication and division.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here
- [calculate.js](./calculate.js)

## 3. Logic and Steps

Teen cheezein yaad rakho: pehla number, operator aur display. `=` dabane par `calculate()` call hota hai.

1. Create buttons from an array.
2. Join digits in `handleDigit`.
3. Save first number and operator in `handleOperator`.
4. Calculate in `handleEqual`.
5. Show Error on division by zero.

## 4. Expected Output

`2 + 3 =` gives 5, `0.1 + 0.2 =` gives 0.3 and `8 / 0 =` gives Error. It solves left to right: `2 + 3 * 4 =` gives 20.

## 5. Viva Questions

- **Why not eval()?** It runs any code given to it, so it is unsafe.
- **Why Number()?** Display is a string, and "2" + "3" becomes "23".
- **What is 8 / 0 in JavaScript?** Infinity.
- **Why toFixed?** To remove small decimal errors.

## 6. Common Mistakes

- Adding strings instead of numbers.
- Allowing two decimal points.
- Not handling division by zero.

## 7. Hook / Concept Used and Why

`useState`, for display, first number, operator and new-number flag.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **23-calculator**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './23-calculator/App.jsx'`.
