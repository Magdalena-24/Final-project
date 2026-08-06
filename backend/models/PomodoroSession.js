const mongoose = require("mongoose");

const pomodoroSessionSchema = new mongoose.Schema({
  taskId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Task",
    required: true
  },

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  startTime: {
    type: Date,
    default: Date.now
  },

  endTime: {
    type: Date
  },

  duration: {
    type: Number,
    default: 25
  },

  completed: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model(
  "PomodoroSession",
  pomodoroSessionSchema
);