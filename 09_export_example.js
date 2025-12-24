export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;
export default function greet(name) {
    console.log("Hello", name);
  }
  // gives error reason is we can have only one default export
//   export default function greets(name) {
//     console.log("Hello", name);
//   }
  