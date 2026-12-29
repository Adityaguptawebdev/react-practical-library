# 22. Digital Clock and Timer

## 1. Practical Question

Create a digital clock and a countdown timer with Start, Pause and Reset.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here
- [CountdownTimer.jsx](./CountdownTimer.jsx)
- [DigitalClock.jsx](./DigitalClock.jsx)

## 3. Logic and Steps

Clock har second `new Date()` leta hai. Timer har second 1 kam karta hai aur 0 par ruk jaata hai.

1. Store the time in state.
2. Update it with `setInterval`.
3. Clear it in cleanup.
4. For the timer store `secondsLeft` and `isRunning`.
5. Use `setTimeout` while running and above 0.

## 4. Expected Output

Clock updates every second. Timer goes from 10 to "Time is up!".

## 5. Viva Questions

- **setInterval vs setTimeout?** Interval repeats; timeout runs once.
- **Why clearInterval?** To avoid extra timers and memory leaks.
- **How does Pause work?** `isRunning` becomes false and cleanup clears the timeout.

## 6. Common Mistakes

- Calling `setInterval` outside `useEffect`, creating a new one on every render.
- No cleanup.
- Timer going below 0.

## 7. Hook / Concept Used and Why

`useEffect` for timers; `useState` to show time on screen.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **22-digital-clock-timer**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './22-digital-clock-timer/App.jsx'`.
