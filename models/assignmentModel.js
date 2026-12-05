const mongoose = require("mongoose");
const assignmentSchema = require("./assignmentSchema");

module.exports = mongoose.model("AssignmentModel", assignmentSchema);