const students = [
  { studentId: 1, name: "Aarav", marks: 85, attendancePercentage: 92 },
  { studentId: 2, name: "Diya", marks: 54, attendancePercentage: 78 },
  { studentId: 3, name: "Rohan", marks: 76, attendancePercentage: 88 },
  { studentId: 4, name: "Meera", marks: 91, attendancePercentage: 95 },
  { studentId: 5, name: "Kabir", marks: 48, attendancePercentage: 70 }
];

const studentWithId3 = students.find(student => student.studentId === 3);
console.log("2. Student with ID 3:", studentWithId3);

const studentNames = students.map(student => student.name);
console.log("3. All Student Names:", studentNames);

const topScorers = students.filter(student => student.marks >= 60);
console.log("4. Students with 60 or more marks:", topScorers);

console.log("5. Name and Marks of Each Student:");
students.forEach(student => {
  console.log(`   ${student.name}: ${student.marks} marks`);
});

const totalMarks = students.reduce((sum, student) => sum + student.marks, 0);
console.log("6. Total Marks:", totalMarks);

const averageMarks = students.reduce((sum, student) => sum + student.marks, 0) / students.length;
console.log("7. Average Marks:", averageMarks);
