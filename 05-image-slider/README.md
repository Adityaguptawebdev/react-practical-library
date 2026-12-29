# 05. Image Slider

## 1. Practical Question

Create an image slider with Next, Previous and automatic sliding.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here
- [images/slide1.svg](./images/slide1.svg)
- [images/slide2.svg](./images/slide2.svg)
- [images/slide3.svg](./images/slide3.svg)
- [ImageSlider.jsx](./ImageSlider.jsx)

## 3. Logic and Steps

Images array me hain. State me sirf current index rakho. `%` operator last image ke baad index ko wapas 0 karta hai.

1. Import images and put them in an array.
2. Store `currentIndex`.
3. Write `showNext` and `showPrevious` using `%`.
4. Use `setTimeout` in `useEffect` for auto sliding.
5. Clear the timer in cleanup.

## 4. Expected Output

The image changes on button click and also every 3 seconds. After the last image, the first comes again.

## 5. Viva Questions

- **Why use `%`?** To go back to 0 after the last index.
- **Why add `images.length` in Previous?** To avoid -1.
- **Why cleanup?** Otherwise old timers keep running and images jump.
- **Why is currentIndex a dependency?** So a new timer starts after each slide.

## 6. Common Mistakes

- Not clearing the timer.
- Index going out of range.
- Writing the image path as a plain string from the component folder instead of importing it.

## 7. Hook / Concept Used and Why

`useState` for the index; `useEffect` because a timer is a side effect.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **05-image-slider**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './05-image-slider/App.jsx'`.
