// 1. Leap Year Checker
// Logic: Divisible by 4, but not by 100 unless also divisible by 400.
function isLeapYear(year) {
  if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    return `${year} is a leap year.`;
  } else {
    return `${year} is not a leap year.`;
  }
}

// 2. Ticket Pricing
// Logic: Pricing based on age brackets using if-else.
function getTicketPrice(age) {
  let price;
  if (age <= 12) {
    price = 10;
  } else if (age >= 13 && age <= 17) {
    price = 15;
  } else if (age >= 18) {
    price = 20;
  } else {
    return "Invalid age.";
  }
  return `The ticket price is $${price}.`;
}

/**
 * RECURSION TASKS
 */

// 1. Fibonacci Sequence
// Logic: F(n) = F(n-1) + F(n-2). Base cases: 0 and 1.
function fibonacci(n) {
  if (n <= 0) return 0;
  if (n === 1) return 1;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// 2. Palindrome Checker
// Logic: Recursive check after cleaning string of non-alphanumeric characters.
function isPalindrome(str) {
  // Helper function to handle the recursive logic
  function checkRecursive(cleanStr) {
    // Base case: if length is 0 or 1, it's a palindrome
    if (cleanStr.length <= 1) return true;

    // If first and last characters don't match, it's not a palindrome
    if (cleanStr[0] !== cleanStr[cleanStr.length - 1]) return false;

    // Recurse with the inner substring
    return checkRecursive(cleanStr.slice(1, -1));
  }

  // Pre-processing: remove spaces, punctuation, and convert to lowercase
  const processedStr = str.toLowerCase().replace(/[^a-z0-9]/g, "");

  return checkRecursive(processedStr);
}

/**
 * TESTING THE SOLUTIONS
 */

console.log("--- Decision Making: Leap Year ---");
console.log(isLeapYear(2024)); // Leap
console.log(isLeapYear(2100)); // Not Leap

console.log("\n--- Decision Making: Ticket Pricing ---");
console.log(getTicketPrice(10)); // $10
console.log(getTicketPrice(15)); // $15
console.log(getTicketPrice(25)); // $20

console.log("\n--- Recursion: Fibonacci ---");
console.log(`6th Fibonacci number: ${fibonacci(6)}`); // Output: 8 (0, 1, 1, 2, 3, 5, 8)

console.log("\n--- Recursion: Palindrome Checker ---");
console.log(
  `Is 'A man, a plan, a canal. Panama' a palindrome? ${isPalindrome("A man, a plan, a canal. Panama")}`,
); // true
console.log(`Is 'Hello' a palindrome? ${isPalindrome("Hello")}`); // false
