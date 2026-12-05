const mongoose = require("mongoose");
const moduleSchema = require("./moduleSchema");

module.exports = mongoose.model("ModuleModel", moduleSchema);