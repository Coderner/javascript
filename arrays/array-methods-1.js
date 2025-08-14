// From an array of numbers, create a new array with each number doubled.
const nums = [2, 5, 7, 10];

console.log(nums.map((num)=>num*2));

// From the same array, get only the numbers greater than 5.

console.log(nums.filter((num)=>num>5));

// From the same array, find the first number that is divisible by 5.

console.log(nums.find((num)=>num%5==0));

// From the same array, get the sum of all numbers.
console.log(nums.reduce((sum,num)=> sum+num, 0));

// From this array, turn all names into uppercase:
const names = ["shreya", "ankur", "priya", "mayank"];

console.log(names.map((name)=>name.toUpperCase()));

// From the same names array, check if at least one name starts with "a".
console.log(names.some(name => name.startsWith("a")));

// From the same names array, check if all names have more than 4 letters.
console.log(names.every(name=> name.length>4));

// From the same names array, combine them into a single string separated by -.
console.log(names.join("-"));

// From this array, remove the last element:
const fruits = ["apple", "banana", "cherry", "mango"];

console.log(fruits.splice(fruits.length-1,1));
console.log(fruits);

// From the same fruits array, add "grapes" to the end.
console.log(fruits.push("grapes"));
console.log(fruits);