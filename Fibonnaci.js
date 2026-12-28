
// let n = 10;
// let a = 0, b = 1;

// console.log("Fibonacci Series:");

// for (let i = 1; i <= n; i++) {
//     console.log(a);

//     let c = a + b;
//     a = b;
//     b = c;
// }

// let a=1;
// let b =0;
// for( let i=1;i<=10;i++){
//     console.log(a)
//     let c = a+ b
//     a  = b 
//     b = c 
// }


let n = 7;
let count = 0;

for (let i = 1; i <= n; i++) {
    if (n % i == 0) {
        count++;
    }
}

if (count == 2) {
    console.log(n + " is a Prime Number");
} else {
    console.log(n + " is Not a Prime Number");
}
