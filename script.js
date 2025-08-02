// Part 1: Understanding Type Coercion

console.log('5' + 7);       // Answer: "57"
console.log(Boolean(0));    // Answer: false
console.log('10' - '2');    // Answer: 8 
console.log('5' == 5);      // Answer: true 
console.log('5' === 5);     // Answer: false 
console.log(Boolean(''));   // Answer: false 
console.log('5' + true);    // Answer: "5true"
console.log('5' * 2);       // Answer: 10 
console.log(0 == false);    // Answer: true 
console.log(Boolean(NaN));  // Answer: false
// Part 2: Conditional Checks

function check(num) {
    if (num > 0) 
       return "Positive";
    else if (num < 0) 
       return "Negative";
    else 
       return "Zero";
  }

function canVote(age) {
  if (age >= 18) {
    return "Eligible to vote";
  } else {
    return "Not eligible";
  }
}


// Part 3: Loop Exercises

//Factorial of a Number
function factorial(n) {
    let result = 1;
    for (let i = 2; i <= n; i++) {
      result *= i;
    }
    return result;
  }
  
//Fibonacci Sequence
function fibonacci(n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
  }
//Find Prime Numbers 
function findPrimes(limit) {
    let primes = [];
  
    for (let num = 2; num <= limit; num++) {
      let isPrime = true;
  
      for (let i = 2; i < num; i++) {
        if (num % i === 0) isPrime = false;
      }
  
      if (isPrime) primes.push(num);
    }
  
    return primes;
  }
// Part 4: Function Tasks

//Average of Two Numbers
function average(a, b) {
    if (typeof a !== 'number' || typeof b !== 'number') {
      throw Error("Input must be number");
    }
    return (a + b) / 2;
  }
//Calculate Factorial
const factor = (n) => {
    if (n < 0 || !Number.isInteger(n)) {
      throw new Error("Must be a non-negative integer");
    }
    return n === 0 ? 1 : n * factornode(n - 1);
  };
//Find Prime Numbers
const isPrime = function(n) {
    if (typeof n !== 'number' || n < 2 || !Number.isInteger(n)) {
      throw new Error("Input must be an integer ≥ 2");
    }
    for (let i = 2; i <= Math.sqrt(n); i++) {
      if (n % i === 0) return false;
    }
    return true;
  };

// Part 5: Array Operations

const numbers = [3, 7, 12, 5, 8, 1];

//Print each number
numbers.forEach(num => console.log(num));

//New array with each number squared
const squared = numbers.map(num => num ** 2);
console.log("Squared:", squared);

//New array with only odd numbers
const oddNumbers = numbers.filter(num => num % 2 !== 0);
console.log("Odd Numbers:", oddNumbers);

//Sum of all numbers
const sum = numbers.reduce((acc, num) => acc + num, 0);
console.log("Sum:", sum);

//First number greater than 10
const firstAboveTen = numbers.find(num => num > 10);
console.log("First > 10:", firstAboveTen);

//Index of first even number
const firstEvenIndex = numbers.findIndex(num => num % 2 === 0);
console.log("Index of First Even:", firstEvenIndex);

//Check if number 5 is present
const hasFive = numbers.includes(5);
console.log("Includes 5:", hasFive);

//First three elements
const firstThree = numbers.slice(0, 3);
console.log("First Three:", firstThree);

//Replace last number with 99
numbers.splice(numbers.length - 1, 1, 99);
console.log("After Splice:", numbers);

//Sort numbers in ascending order
const sorted = [...numbers].sort((a, b) => a - b);
console.log("Sorted:", sorted);

//Join numbers into string
const numberString = numbers.join(",");
console.log("Joined String:", numberString);
