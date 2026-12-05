const mongoose = require("mongoose");
const enrollmentSchema = require("./enrollmentSchema");

module.exports = mongoose.model("EnrollmentModel", enrollmentSchema);