const express = require("express");
const app = express();

app.use(express.json());

let students = [
  {
    id: 1,
    name: "Alice",
    birthday: "2003-04-15",
    email: "alice@example.com",
    major: "Computer Science",
    gpa: 3.8,
  },
  {
    id: 2,
    name: "Bob",
    birthday: "2002-09-22",
    email: "bob@example.com",
    major: "Mathematics",
    gpa: 3.6,
  },
  {
    id: 3,
    name: "Charlie",
    birthday: "2004-01-30",
    email: "charlie@email.com",
    major: "Physics",
    gpa: 3.9,
  },
  {
    id: 4,
    name: "Diana",
    birthday: "2003-07-12",
    email: "diana@example.com",
    major: "Chemistry",
    gpa: 3.7,
  },
  {
    id: 5,
    name: "Ethan",
    birthday: "2002-11-05",
    email: "ethan@example.com",
    major: "Biology",
    gpa: 3.5,
  },
];

// Get all students
app.get("/api/students", (req, res) => {
  res.json(students);
});

// Get a student by ID
app.get("/api/students/:id", (req, res) => {
  const studentId = parseInt(req.params.id);
  const student = students.find((s) => s.id === studentId);
  if (student) {
    res.json(student);
  } else {
    res.status(404).json({ message: "Student not found" });
  }
});

// Add a new student
app.post("/api/students", (req, res) => {
  const newStudent = req.body;
  students.push(newStudent);
  res.status(201).json(newStudent);
});

// Update a student by ID
app.put("/api/students/:id", (req, res) => {
  const studentId = parseInt(req.params.id);
  const studentIndex = students.findIndex((s) => s.id === studentId);
  if (studentIndex !== -1) {
    students[studentIndex] = { ...students[studentIndex], ...req.body };
    res.json(students[studentIndex]);
  } else {
    res.status(404).json({ message: "Student not found" });
  }
});

// Delete a student by ID
app.delete("/api/students/:id", (req, res) => {
  const studentId = parseInt(req.params.id);
  const studentIndex = students.findIndex((s) => s.id === studentId);
  if (studentIndex !== -1) {
    // const deletedStudent = students.splice(studentIndex, 1);
    // res.json(deletedStudent[0]);

    students.splice(studentIndex, 1);
    res.status(204).send();
  } else {
    res.status(404).json({ message: "Student not found" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
