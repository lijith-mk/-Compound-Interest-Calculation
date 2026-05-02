// Predefined values
let P = 50000;   // Principal
let r = 0.10;    // Rate (10%)
let n = 1;       // Compounded once per year
let t = 3;       // Time in years

// Formula
let A = P * (1 + (r / n)) ** (n * t);

// Compound Interest
let CI = A - P;

// Output
console.log("The compound interest after " + t + " years is: " + CI);