const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: { type: String, unique: true },
  password: String,
  firstName: String,
  lastName: String,
  email: String,
  role: { type: String, enum: ["STUDENT", "FACULTY", "ADMIN"], default: "STUDENT" },
});

module.exports = userSchema;