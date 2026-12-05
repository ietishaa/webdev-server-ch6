const mongoose = require("mongoose");

const enrollmentSchema = new mongoose.Schema({
  user: String,
  course: String,
});

module.exports = enrollmentSchema;