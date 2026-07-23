// Task 1: Welcome Message

console.log("========== Task 1 ==========");
console.log("Welcome to the Student Record System!");


// Task 2: Declare and Update Variables

console.log("\n========== Task 2 ==========");

let systemName = "Student Record System";
let totalStudents = 4;

console.log("System Name:", systemName);
console.log("Total Students:", totalStudents);


// Task 3: Identify Datatypes

console.log("\n========== Task 3 ==========");

let studentMarks = 87;
let studentName = "Rahul";
let isPassed = true;

console.log(typeof studentMarks);
console.log(typeof studentName);
console.log(typeof isPassed);


// Task 4: Perform a Calculation

console.log("\n========== Task 4 ==========");

let marks1 = 85;
let marks2 = 92;
let marks3 = 78;

let average = (marks1 + marks2 + marks3) / 3;

console.log("Average Marks =", average);


// Student Array (Used in Tasks 6-9)

let students = [
    {
        id: 1,
        name: "Rahul",
        marks: 85,
        age: 20
    },
    {
        id: 2,
        name: "Sneha",
        marks: 92,
        age: 19
    },
    {
        id: 3,
        name: "Amit",
        marks: 74,
        age: 21
    },
    {
        id: 4,
        name: "Priya",
        marks: 66,
        age: 20
    }
];


// Task 5: Classify a Record

console.log("\n========== Task 5 ==========");

let marks = 72;

if (marks >= 40) {
    console.log("Student Passed");
} else {
    console.log("Student Failed");
}


// Task 6: Iterate Over Records

console.log("\n========== Task 6 ==========");

for (let student of students) {
    console.log(student);
}


// Task 7: Skip or Stop Early

console.log("\n========== Task 7 ==========");

for (let student of students) {

    if (student.marks < 70) {
        continue;
    }

    console.log(student.name + " : " + student.marks);
}


// Task 8: Add & Find

console.log("\n========== Task 8 ==========");

// Add new student
students.push({
    id: 5,
    name: "Karan",
    marks: 95,
    age: 20
});

console.log("Student Added Successfully.");

let highest = students[0];

for (let student of students) {

    if (student.marks > highest.marks) {
        highest = student;
    }

}

console.log("Highest Marks Student:");
console.log(highest);


// Task 9: Remove & Sort

console.log("\n========== Task 9 ==========");

// Remove last student
students.pop();

console.log("After Removing Last Student:");
console.log(students);

// Sort according to marks

students.sort(function(a, b) {
    return a.marks - b.marks;
});

console.log("Sorted Students:");

for (let student of students) {
    console.log(student);
}


// Task 10: Create and Print an Object

console.log("\n========== Task 10 ==========");

let student = {

    id: 101,
    name: "Anjali",
    age: 20,
    marks: 88,
    course: "B.Tech AIML"

};

console.log(student.id);
console.log(student.name);
console.log(student.age);
console.log(student.marks);
console.log(student.course);
