const mongoose = require("mongoose");

const priorityRankMap = { Low: 1, Medium: 2, High: 3 };

const TaskSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  category: {
    type: String,
    default: "General"
  },
  priority: {
    type: String,
    enum: ["Low", "Medium", "High"],
    default: "Medium",
    required: true
  },
  priorityRank: {
    type: Number
  },
  completed: {
    type: Boolean,
    default: false
  },

  completedAt: {
    type: Date
  },
  dueDate: {
    type: Date
  },

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

TaskSchema.pre("save", function () {
  this.priorityRank = priorityRankMap[this.priority] ?? 0;
});

module.exports = mongoose.model("Task", TaskSchema);
