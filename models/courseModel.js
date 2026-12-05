const mongoose = require("mongoose");
const courseSchema = require("./courseSchema");

module.exports = mongoose.model("CourseModel", courseSchema);