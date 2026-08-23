// ==========================================
// JS FUNCTIONS EXERCISE
// ==========================================


// ==========================================
// LEVEL 1 — Very Basic Functions
// ==========================================

// 1. Write a function sayHello() that prints "Hello World".

function sayHello() {
  console.log("Hello World");
}

sayHello();


// 2. Write a function showName(name) that prints the given name.

function showName(name) {
  console.log(name);
}

showName("Muhammad");


// 3. Write a function add(a, b) that returns the sum of two numbers.

function add(a, b) {
  return a + b;
}

console.log(add(10, 5));


// 4. Write a function subtract(a, b) that returns the difference between two numbers.

function subtract(a, b) {
  return a - b;
}

console.log(subtract(10, 5));


// 5. Write a function multiply(a, b) that returns the multiplication of two numbers.

function multiply(a, b) {
  return a * b;
}

console.log(multiply(10, 5));


// 6. Write a function square(num) that returns the square of a number.

function square(num) {
  return num * num;
}

console.log(square(5));


// 7. Write a function cube(num) that returns the cube of a number.

function cube(num) {
  return num * num * num;
}

console.log(cube(3));


// 8. Write a function getFullName(firstName, lastName)
// that returns the full name.

function getFullName(firstName, lastName) {
  return firstName + " " + lastName;
}

console.log(getFullName("Muhammad", "Harmain"));




// ==========================================
// LEVEL 2 — Functions + Conditions
// ==========================================


// 1. Write a function isEven(num)
// that returns true if the number is even and false otherwise.

function isEven(num) {
  if (num % 2 === 0) {
    return true;
  } else {
    return false;
  }
}

console.log(isEven(10));
console.log(isEven(7));


// 2. Write a function isPositive(num)
// that checks whether a number is positive, negative, or zero.

function isPositive(num) {
  if (num > 0) {
    return "Positive";
  } else if (num < 0) {
    return "Negative";
  } else {
    return "Zero";
  }
}

console.log(isPositive(10));
console.log(isPositive(-5));
console.log(isPositive(0));


// 3. Write a function findGreater(a, b)
// that returns the greater number.

function findGreater(a, b) {
  if (a > b) {
    return a;
  } else {
    return b;
  }
}

console.log(findGreater(20, 10));


// 4. Write a function canVote(age)
// that returns "Eligible" if age is 18 or above,
// otherwise "Not Eligible".

function canVote(age) {
  if (age >= 18) {
    return "Eligible";
  } else {
    return "Not Eligible";
  }
}

console.log(canVote(20));
console.log(canVote(16));


// 5. Write a function checkNumber(num)
// that returns "Even" or "Odd".

function checkNumber(num) {
  if (num % 2 === 0) {
    return "Even";
  } else {
    return "Odd";
  }
}

console.log(checkNumber(10));
console.log(checkNumber(7));


// 6. Write a function getGrade(marks)
// using these rules:
//
// 80+  -> A
// 70+  -> B
// 60+  -> C
// 50+  -> D
// Below 50 -> Fail

function getGrade(marks) {
  if (marks >= 80) {
    return "A";
  } else if (marks >= 70) {
    return "B";
  } else if (marks >= 60) {
    return "C";
  } else if (marks >= 50) {
    return "D";
  } else {
    return "Fail";
  }
}

console.log(getGrade(85));
console.log(getGrade(72));
console.log(getGrade(65));
console.log(getGrade(55));
console.log(getGrade(40));


// 7. Write a function isDivisibleBy5(num)
// that returns true if the number is divisible by 5.

function isDivisibleBy5(num) {
  if (num % 5 === 0) {
    return true;
  } else {
    return false;
  }
}

console.log(isDivisibleBy5(25));
console.log(isDivisibleBy5(23));




// ==========================================
// LEVEL 3 — Functions + Strings
// ==========================================


// 1. Write a function getLength(str)
// that returns the length of a string.

function getLength(str) {
  return str.length;
}

console.log(getLength("JavaScript"));


// 2. Write a function toUpperCase(str)
// that returns the string in uppercase.

function toUpperCase(str) {
  return str.toUpperCase();
}

console.log(toUpperCase("javascript"));


// 3. Write a function getFirstCharacter(str)
// that returns the first character.

function getFirstCharacter(str) {
  return str[0];
}

console.log(getFirstCharacter("JavaScript"));


// 4. Write a function getLastCharacter(str)
// that returns the last character.

function getLastCharacter(str) {
  return str[str.length - 1];
}

console.log(getLastCharacter("JavaScript"));


// 5. Write a function isLongWord(word)
// that returns true if the word contains more than 5 characters.

function isLongWord(word) {
  if (word.length > 5) {
    return true;
  } else {
    return false;
  }
}

console.log(isLongWord("JavaScript"));
console.log(isLongWord("Hello"));




// ==========================================
// LEVEL 4 — Small Problem Solving
// ==========================================


// 1. Write a function calculateDiscount(price, discount)
// that returns the final price after applying the discount percentage.
//
// Example:
// calculateDiscount(1000, 20);
// 800

function calculateDiscount(price, discount) {
  const discountAmount = (price * discount) / 100;
  const finalPrice = price - discountAmount;

  return finalPrice;
}

console.log(calculateDiscount(1000, 20));


// 2. Write a function calculateAge(birthYear, currentYear)
// that returns the person's age.

function calculateAge(birthYear, currentYear) {
  return currentYear - birthYear;
}

console.log(calculateAge(2000, 2026));


// 3. Write a function convertToMinutes(hours)
// that converts hours to minutes.

function convertToMinutes(hours) {
  return hours * 60;
}

console.log(convertToMinutes(2));


// 4. Write a function getLargest(a, b, c)
// that returns the largest of three numbers.

function getLargest(a, b, c) {
  if (a >= b && a >= c) {
    return a;
  } else if (b >= a && b >= c) {
    return b;
  } else {
    return c;
  }
}

console.log(getLargest(10, 20, 15));


// 5. Write a function calculator(a, b, operator).
//
// Examples:
// calculator(10, 5, "+"); // 15
// calculator(10, 5, "-"); // 5
// calculator(10, 5, "*"); // 50
// calculator(10, 5, "/"); // 2

function calculator(a, b, operator) {
  if (operator === "+") {
    return a + b;
  } else if (operator === "-") {
    return a - b;
  } else if (operator === "*") {
    return a * b;
  } else if (operator === "/") {
    return a / b;
  } else {
    return "Invalid Operator";
  }
}

console.log(calculator(10, 5, "+"));
console.log(calculator(10, 5, "-"));
console.log(calculator(10, 5, "*"));
console.log(calculator(10, 5, "/"));




// ==========================================
// BONUS CHALLENGES
// ==========================================


// 1. Create countCharacters(str)
// without using .length.
//
// Logic:
// Loop through every character and increase the count.

function countCharacters(str) {
  let count = 0;

  for (let character of str) {
    count++;
  }

  return count;
}

console.log(countCharacters("Hello"));


// 2. Create reverseString(str)
// that returns the reversed string.
//
// Example:
// reverseString("hello");
// "olleh"

function reverseString(str) {
  let reversed = "";

  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }

  return reversed;
}

console.log(reverseString("hello"));


// 3. Create countVowels(str)
// that returns the number of vowels.
//
// Vowels:
// a, e, i, o, u

function countVowels(str) {
  let count = 0;

  for (let character of str.toLowerCase()) {
    if (
      character === "a" ||
      character === "e" ||
      character === "i" ||
      character === "o" ||
      character === "u"
    ) {
      count++;
    }
  }

  return count;
}

console.log(countVowels("JavaScript"));


// 4. Create factorial(num).
//
// Example:
// factorial(5);
// 120
//
// Logic:
// 5 * 4 * 3 * 2 * 1 = 120

function factorial(num) {
  let result = 1;

  for (let i = 1; i <= num; i++) {
    result = result * i;
  }

  return result;
}

console.log(factorial(5));


// 5. Create isPalindrome(word)
// that checks whether a word reads the same backward.
//
// Example:
// isPalindrome("madam"); // true
// isPalindrome("hello"); // false

function isPalindrome(word) {
  let reversed = "";

  for (let i = word.length - 1; i >= 0; i--) {
    reversed += word[i];
  }

  if (word === reversed) {
    return true;
  } else {
    return false;
  }
}

console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));