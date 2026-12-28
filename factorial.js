// function factorial(n) {
//   if (n < 0) return undefined; // Factorials are not defined for negative numbers
//   let result = 1;
//   for (let i = 2; i <= n; i++) {
//     result *= i;
//   }
//   return result;
// }

// console.log(factorial(5)); // 120
 let Number = 5 ;
 let fact = 1;
 for(let i = 2; i <= Number; i++){
    fact = fact * i
 }
 console.log("5 Factorial Number is :",fact)