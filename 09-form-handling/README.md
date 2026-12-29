# 09. Form Handling

## 1. Practical Question

Create a student form using useState and display the submitted data.

## 2. Complete Code

- [App.jsx](./App.jsx) - main file, start here

## 3. Logic and Steps

Poora form ek object state me hai. Input ka `name` attribute object ki key ke barabar hai, isliye ek hi `handleChange` kaafi hai.

1. Create `formData` object state.
2. Give every input a `name` and value.
3. Update using `[name]: value`.
4. For checkbox use `checked`.
5. On submit call `preventDefault` and show the data.

## 4. Expected Output

After Submit, the entered details are shown and the form becomes empty.

## 5. Viva Questions

- **Controlled vs uncontrolled?** Controlled value is in state; uncontrolled value is in the DOM and read with a ref.
- **What is `[name]`?** Computed property name.
- **Why spread `...formData`?** To keep the other fields.
- **Why checked for checkbox?** Its true/false value is in `checked`, not `value`.

## 6. Common Mistakes

- Missing `name` attribute.
- Forgetting `...formData`, which removes other fields.
- Forgetting `preventDefault`.

## 7. Hook / Concept Used and Why

`useState`, to store the form object and the submitted data.

## Packages and Run

- Extra frontend package: none
- In this library: run `npm run dev` in the main folder and click **09-form-handling**.
- In another Vite project: copy this folder into `src/` and in `src/main.jsx` write `import App from './09-form-handling/App.jsx'`.
