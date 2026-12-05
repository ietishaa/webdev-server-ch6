const mongoose = require("mongoose");

const assignmentSchema = new mongoose.Schema({
  title: String,
  course: String,
  points: Number,
});

module.exports = assignmentSchema;