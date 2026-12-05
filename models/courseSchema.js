const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  name: String,
  number: String,
  description: String,
  startDate: String,
});

module.exports = courseSchema;