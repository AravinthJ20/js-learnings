function calculateCompoundInterest(principal, rate, time, n) {
    const amount = principal * Math.pow((1 + rate / (100 * n)), n * time);
    const interest = amount - principal;

    return {
        amount: amount.toFixed(2),
        interest: interest.toFixed(2)
    };
}

const principal = 10000;
const rate = 10; // 10%
const time = 2;  // 2 years
const n = 1;     // compounded yearly

const result = calculateCompoundInterest(principal, rate, time, n);

console.log("Compound Interest:", result.interest);
console.log("Total Amount:", result.amount);