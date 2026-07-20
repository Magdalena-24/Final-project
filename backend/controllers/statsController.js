const Task = require("../models/Task");
const PomodoroSession = require("../models/PomodoroSession");

const getStats = async (req, res) => {
  try {

    const totalTasks =
      await Task.countDocuments();

    const completedTasks =
      await Task.countDocuments({
        completed: true
      });

    const activeTasks =
      await Task.countDocuments({
        completed: false
      });

    const completedSessions =
      await PomodoroSession.countDocuments({
        completed: true
      });

    const sessions =
      await PomodoroSession.find({
        completed: true
      });

    const totalMinutes =
      sessions.reduce(
        (sum, session) =>
          sum + session.duration,
        0
      );

    const focusHours =
      Number(
        (totalMinutes / 60).toFixed(1)
      );

    res.json({
      totalTasks,
      completedTasks,
      activeTasks,
      completedSessions,
      focusHours
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  getStats
};