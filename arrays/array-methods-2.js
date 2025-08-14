const people = [
  { name: "Shreya", age: 24 },
  { name: "Ankur", age: 27 },
  { name: "Priya", age: 22 },
  { name: "Mayank", age: 19 }
];

// Get an array of just names.
console.log(people.map(person=>person.name));

// Get people older than 21.
console.log(people.filter(person=>person.age>21));

// Find the person named "Priya".
console.log(people.find(person=>person.name==="Priya"));

// Check if at least one person is under 20.
console.log(people.some(person=>person.age<20));

// Calculate the average age.
const avgAge = people.reduce((sum, person) => sum + person.age, 0) / people.length;
console.log(avgAge);


//-------------------------------------------------------------------------------------------------------

const scores = [45, 67, 89, 12, 38, 99];
// Sort the scores in ascending order.
console.log(scores.sort((a,b)=>a-b));

// Sort the scores in descending order.
console.log(scores.sort((a,b)=>b-a));

// Find the highest score.
console.log(Math.max(...scores));

// Find the index of score 38.
console.log(scores.indexOf(38));