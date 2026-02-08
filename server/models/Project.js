const mongoose = require("mongoose");

module.exports = mongoose.model("Project", {
    userId: mongoose.Schema.Types.ObjectId,
    title: String,
})