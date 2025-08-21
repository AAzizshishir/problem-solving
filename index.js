// Problem 1: Reverse a String
const string = "hello";

function reverseStr(str) {
  const words = str.split("").reverse().join("");
  return words;
}
console.log(reverseStr(string));

// Problem 2: Count Vowels in a String

let vowels = "aeiouAEIOU";
const words = "programming";

function countVowels(words) {
  let count = 0;
  for (word of words) {
    if (vowels.includes(word)) {
      count++;
    }
  }
  return count;
}
// console.log(countVowels(words));

// Problem 3: Check for Palindrome

const palindrome = "madam";

function checkPelindrome(str) {
  const removeSpaceWord = str.replaceAll(" ", "");
  const lowerCaseWord = removeSpaceWord.toLowerCase();
  const reverseWord = lowerCaseWord.split("").reverse().join("");
  if (str === reverseWord) {
    return true;
  } else {
    return false;
  }
}
// console.log(checkPelindrome(palindrome));

// Problem 4: Find the Maximum Number
let number = [5, 1, 9, 3];

function checkLargeNumber(arr) {
  let n = [];

  for (number of arr) {
    if (number > n) {
      n = number;
    }
  }
  return n;
}
// console.log(checkLargeNumber(number));

// Problem 5: Remove Duplicates from an Array
let array = [1, 2, 2, 3, 4, 4];

function removeDuplicate(arr) {
  const unique = [];
  for (number of arr) {
    if (!unique.includes(number)) {
      unique.push(number);
    }
  }
  return unique;
}
// console.log(removeDuplicate(array));

// Problem 6: Sum of All Numbers in an Array

const numberArr = [1, 2, 3, 4];

function sumOfNumber(arr) {
  let sum = 0;
  for (number of arr) {
    sum += number;
  }
  return sum;
}
// console.log(sumOfNumber(numberArr));

// Problem 7: Find Even Numbers in an Array
let numbersArr = [1, 2, 3, 4, 5, 6];

function checkEven(arr) {
  let even = [];
  for (number of arr) {
    if (number % 2 === 0) {
      even.push(number);
    }
  }
  return even;
}
// console.log(checkEven(numbersArr));

// Problem 8: Capitalize First Letter of Each Word
const sentence = "hello world";
function capitalizeWord(sentence) {
  const words = sentence
    .split(" ")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
  return words;
}
console.log(capitalizeWord(sentence));
// Problem 9: Find the Factorial of a Number

const num = 5;

function calculateFactorial(num) {
  let factorial = 1;
  for (let i = 1; i <= num; i++) {
    factorial *= i;
  }
  return factorial;
}
// console.log(calculateFactorial(5));

// Problem 10: PingPong Challenge
const pingPongArr = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
];
function pingPong(arr) {
  const res = [];
  for (let num = 1; num <= arr.length; num++) {
    if (num % 3 === 0 && num % 5 === 0) {
      res.push("pingpong");
    } else if (num % 5 === 0) {
      res.push("pong");
    } else if (num % 3 === 0) {
      res.push("ping");
    } else {
      res.push(num);
    }
  }
  return res;
}
// console.log(pingPong(pingPongArr));
