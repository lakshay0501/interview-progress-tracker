const mongoose = require("mongoose");

module.exports = mongoose.model("Task",{
    projectId: mongoose.Schema.Types.ObjectId,
    title: String,
    description: String,
    status: { type: String, enum: ['pending', 'in-progress', 'completed'], default: 'pending' },
})