// try {
//     const a = 5;
//     a = 10; // ❌ Error: Assignment to constant variable
//   } catch (err) {
//     console.log("Error happened:", err.message);
//   } finally {
//     console.log("✅ Code finished running.");
//   }
  function add(a, b) {
    debugger; // 👈 Pauses here
    return a + b;
  }
  
  console.log(add(1, 2));
  