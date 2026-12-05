const mongoose = require("mongoose");

const moduleSchema = new mongoose.Schema({
  name: String,
  course: String,
  lessons: [String],
});

module.exports = moduleSchema;