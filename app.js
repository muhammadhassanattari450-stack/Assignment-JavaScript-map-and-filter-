let students = [
  { id: 1, name: "Ali", age: 18, marks: 85, isPresent: true },
  { id: 2, name: "Ahmad", age: 20, marks: 45, isPresent: false },
  { id: 3, name: "Zubair", age: 19, marks: 72, isPresent: true },
  { id: 4, name: "Sara", age: 21, marks: 95, isPresent: true },
  { id: 5, name: "Hina", age: 17, marks: 55, isPresent: false }
];

const names = students.map(student => student.name);
console.log(names);

console.log("-------------------------------------")

const marks = students.map(student => student.marks);
console.log(marks);

console.log("-------------------------------------")

const resultData = students.map(student => {
    return{
        id: student.id,
        name: student.name,
        marks: student.marks,
        result: student.marks >= 50 ? "pass" : "Fail"
    };
});
console.log(resultData)

console.log("-------------------------------------")

const upperName = students.map(student => student.name.toUpperCase());
console.log(upperName)

console.log("-------------------------------------")

const presentStudents = students.filter(student => student.isPresent === true);
console.log(presentStudents);

console.log("-------------------------------------")

const passedStudents = students.filter(student => student.marks >= 50);
console.log(passedStudents);

console.log("-------------------------------------")

const failedStudents = students.filter(student => student.marks < 50);
console.log(failedStudents);

console.log("-------------------------------------")

const adults = students.filter(student => student.age > 18)
console.log(adults)

console.log("-------------------------------------")

const passedName = students
.filter(student => student.marks >= 50)
.map(student => student.name);
console.log(passedName)

console.log("-------------------------------------")

const absentUpper = students
.filter(student => student.isPresent === false)
.map(student => student.name.toUpperCase());

console.log(absentUpper);

console.log("-------------------------------------")

const presentIDs = students
.filter(student => student.isPresent)
  .map(student => student.id);
  
  console.log(presentIDs);

  console.log("-------------------------------------")
  
  console.log("map() → Existing array ka har element transform karke naya array banata hai, size same rehta hai.")
  console.log("-------------------------------------")  
  console.log("filter() → Existing array me se condition match karne wale elements select karke naya array banata hai, size chhota ya same ho sakta hai.")
  console.log("-------------------------------------")  
  console.log("map() always returns an array because its main purpose is to transform every element of the original array and give you a new array of the same length. It doesn’t modify the original array, it just applies a function to each element and collects the results in a new array")