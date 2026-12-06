require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const TodoModel = require("./models/todoModel");
const UserModel = require("./models/userModel");
const CourseModel = require("./models/courseModel");
const ModuleModel = require("./models/moduleModel");
const EnrollmentModel = require("./models/enrollmentModel");
const AssignmentModel = require("./models/assignmentModel");

const app = express();
app.use(cors());
app.use(express.json());

const CONNECTION_STRING = process.env.DATABASE_CONNECTION_STRING;

if (CONNECTION_STRING) {
  mongoose.connect(CONNECTION_STRING)
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.error("MongoDB connection error:", err));
}

// ---------- Lab 5 ----------

app.get("/lab5/welcome", (req, res) => res.send("Welcome to Lab 5!"));
app.get("/lab5/add/:a/:b", (req, res) => {
  const { a, b } = req.params;
  res.json({ result: Number(a) + Number(b) });
});
app.get("/lab5/subtract/:a/:b", (req, res) => {
  const { a, b } = req.params;
  res.json({ result: Number(a) - Number(b) });
});
app.get("/lab5/multiply/:a/:b", (req, res) => {
  const { a, b } = req.params;
  res.json({ result: Number(a) * Number(b) });
});
app.get("/lab5/divide/:a/:b", (req, res) => {
  const { a, b } = req.params;
  res.json({ result: Number(a) / Number(b) });
});
app.get("/lab5/calculator", (req, res) => {
  const { operation, a, b } = req.query;
  const numA = Number(a), numB = Number(b);
  let result;
  if (operation === "add") result = numA + numB;
  else if (operation === "subtract") result = numA - numB;
  else if (operation === "multiply") result = numA * numB;
  else if (operation === "divide") result = numA / numB;
  res.json({ result });
});

const assignment = { _id: "a1", title: "A1 - HTML user interfaces", points: 125 };
app.get("/lab5/assignment", (req, res) => res.json(assignment));
app.get("/lab5/assignment/title", (req, res) => res.send(assignment.title));

const moduleObj = { _id: "m1", name: "Week 1 - Introduction" };
app.get("/lab5/module", (req, res) => res.json(moduleObj));
app.get("/lab5/module/name", (req, res) => res.send(moduleObj.name));

const lab5Todos = [
  { _id: "1", title: "Buy milk", completed: true },
  { _id: "2", title: "Walk dog", completed: false },
  { _id: "3", title: "Finish homework", completed: false },
];
app.get("/lab5/todos", (req, res) => {
  if (req.query.completed === "true") {
    return res.json(lab5Todos.filter((t) => t.completed));
  }
  res.json(lab5Todos);
});
app.get("/lab5/todos/:id", (req, res) => {
  const todo = lab5Todos.find((t) => t._id === req.params.id);
  res.json(todo);
});

// ---------- Lab 6 ----------

app.get("/lab6/status", (req, res) => {
  const mongoConnected = mongoose.connection.readyState === 1;
  res.json({
    mongo: mongoConnected,
    connectionString: CONNECTION_STRING ? "configured" : "not set",
  });
});

app.post("/lab6/todos", async (req, res) => {
  const todo = await TodoModel.create(req.body);
  res.json(todo);
});
app.get("/lab6/todos", async (req, res) => {
  const filter = {};
  if (req.query.completed !== undefined) {
    filter.completed = req.query.completed === "true";
  }
  const todos = await TodoModel.find(filter);
  res.json(todos);
});
app.get("/lab6/todos/:id", async (req, res) => {
  const todo = await TodoModel.findById(req.params.id);
  res.json(todo);
});
app.put("/lab6/todos/:id", async (req, res) => {
  const status = await TodoModel.updateOne({ _id: req.params.id }, { $set: req.body });
  res.json(status);
});
app.delete("/lab6/todos/:id", async (req, res) => {
  const status = await TodoModel.deleteOne({ _id: req.params.id });
  res.json(status);
});

// ---------- Users ----------

app.get("/api/users", async (req, res) => {
  const filter = {};
  if (req.query.role) filter.role = req.query.role;
  if (req.query.name) {
    const regex = new RegExp(req.query.name, "i");
    filter.$or = [{ firstName: regex }, { lastName: regex }];
  }
  const users = await UserModel.find(filter);
  res.json(users);
});
app.get("/api/users/:id", async (req, res) => {
  const user = await UserModel.findById(req.params.id);
  res.json(user);
});
app.post("/api/users", async (req, res) => {
  const user = await UserModel.create(req.body);
  res.json(user);
});
app.post("/api/users/signup", async (req, res) => {
  const existing = await UserModel.findOne({ username: req.body.username });
  if (existing) {
    return res.status(400).json({ message: "Username already taken" });
  }
  const user = await UserModel.create(req.body);
  res.json(user);
});
app.post("/api/users/signin", async (req, res) => {
  const { username, password } = req.body;
  const user = await UserModel.findOne({ username, password });
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }
  res.json(user);
});
app.put("/api/users/:id", async (req, res) => {
  const status = await UserModel.updateOne({ _id: req.params.id }, { $set: req.body });
  res.json(status);
});
app.delete("/api/users/:id", async (req, res) => {
  const status = await UserModel.deleteOne({ _id: req.params.id });
  res.json(status);
});

// ---------- Courses ----------

app.get("/api/courses", async (req, res) => {
  const courses = await CourseModel.find();
  res.json(courses);
});
app.post("/api/courses", async (req, res) => {
  const course = await CourseModel.create(req.body);
  res.json(course);
});
app.put("/api/courses/:id", async (req, res) => {
  const status = await CourseModel.updateOne({ _id: req.params.id }, { $set: req.body });
  res.json(status);
});
app.delete("/api/courses/:id", async (req, res) => {
  const status = await CourseModel.deleteOne({ _id: req.params.id });
  res.json(status);
});

// ---------- Modules ----------

app.get("/api/courses/:courseId/modules", async (req, res) => {
  const modules = await ModuleModel.find({ course: req.params.courseId });
  res.json(modules);
});
app.post("/api/courses/:courseId/modules", async (req, res) => {
  const module = await ModuleModel.create({ ...req.body, course: req.params.courseId });
  res.json(module);
});
app.put("/api/modules/:id", async (req, res) => {
  const status = await ModuleModel.updateOne({ _id: req.params.id }, { $set: req.body });
  res.json(status);
});
app.delete("/api/modules/:id", async (req, res) => {
  const status = await ModuleModel.deleteOne({ _id: req.params.id });
  res.json(status);
});

// ---------- Enrollments ----------

app.get("/api/courses/:cid/users", async (req, res) => {
  const enrollments = await EnrollmentModel.find({ course: req.params.cid });
  const userIds = enrollments.map((e) => e.user);
  const users = await UserModel.find({ _id: { $in: userIds } });
  res.json(users);
});
app.post("/api/courses/:cid/users", async (req, res) => {
  const enrollment = await EnrollmentModel.create({ user: req.body.user, course: req.params.cid });
  res.json(enrollment);
});
app.delete("/api/courses/:cid/users/:uid", async (req, res) => {
  const status = await EnrollmentModel.deleteOne({ course: req.params.cid, user: req.params.uid });
  res.json(status);
});

app.post(["/api/users/:uid/courses/:cid", "/api/users/:uid/courses/:cid/"], async (req, res) => {
  const enrollment = await EnrollmentModel.create({ user: req.params.uid, course: req.params.cid });
  res.json(enrollment);
});
app.delete(["/api/users/:uid/courses/:cid", "/api/users/:uid/courses/:cid/"], async (req, res) => {
  const status = await EnrollmentModel.deleteOne({ course: req.params.cid, user: req.params.uid });
  res.json(status);
});

// ---------- Assignments ----------

app.get("/api/courses/:courseId/assignments", async (req, res) => {
  const assignments = await AssignmentModel.find({ course: req.params.courseId });
  res.json(assignments);
});
app.post("/api/courses/:courseId/assignments", async (req, res) => {
  const assignment = await AssignmentModel.create({ ...req.body, course: req.params.courseId });
  res.json(assignment);
});
app.put("/api/assignments/:id", async (req, res) => {
  const status = await AssignmentModel.updateOne({ _id: req.params.id }, { $set: req.body });
  res.json(status);
});
app.delete("/api/assignments/:id", async (req, res) => {
  const status = await AssignmentModel.deleteOne({ _id: req.params.id });
  res.json(status);
});

app.use((req, res) => {
  console.log("UNMATCHED REQUEST:", req.method, req.originalUrl);
  res.status(404).json({ error: "not found", method: req.method, path: req.originalUrl });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));