const Task = require("../models/Task");
const PomodoroSession = require("../models/PomodoroSession");

const getStats = async (req, res) => {
  try {

    const totalTasks =
      await Task.countDocuments({
        user: req.userId
      });

    const completedTasks =
      await Task.countDocuments({
        user: req.userId,
        completed: true
      });

    const activeTasks =
      await Task.countDocuments({
        user: req.userId,
        completed: false
      });

    const completedSessions =
      await PomodoroSession.countDocuments({
        user: req.userId,
        completed: true
      });

    const sessions =
      await PomodoroSession.find({
        user: req.userId,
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
    console.error("GET STATS ERROR:", error);
    res.status(500).json({
      message: error.message
    });
  }
};

// Monday 00:00:00 of the current week (local server time).
function getStartOfWeek() {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 1 = Monday, ... 6 = Saturday
  const diffToMonday = day === 0 ? 6 : day - 1;
  const start = new Date(now);
  start.setDate(now.getDate() - diffToMonday);
  start.setHours(0, 0, 0, 0);
  return start;
}

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const getWeeklyStats = async (req, res) => {
  try {
    const startOfWeek = getStartOfWeek();

    const sessions = await PomodoroSession.find({
      user: req.userId,
      completed: true,
      endTime: { $gte: startOfWeek }
    });

    const completedTasksThisWeek = await Task.countDocuments({
      user: req.userId,
      completed: true,
      completedAt: { $gte: startOfWeek }
    });

    const totalMinutes = sessions.reduce((sum, s) => sum + (s.duration || 0), 0);
    const longestSessionMinutes = sessions.length
      ? Math.max(...sessions.map((s) => s.duration || 0))
      : 0;
    const averageSessionMinutes = sessions.length
      ? Math.round(totalMinutes / sessions.length)
      : 0;

    const weeklyFocusByDay = {
      Monday: 0, Tuesday: 0, Wednesday: 0, Thursday: 0,
      Friday: 0, Saturday: 0, Sunday: 0
    };
    sessions.forEach((s) => {
      const dayName = DAY_NAMES[new Date(s.endTime).getDay()];
      weeklyFocusByDay[dayName] += (s.duration || 0) / 60; // minutes -> hours
    });

    Object.keys(weeklyFocusByDay).forEach((day) => {
      weeklyFocusByDay[day] = Math.round(weeklyFocusByDay[day] * 10) / 10;
    });

    const mostProductiveDay =
      Object.entries(weeklyFocusByDay).sort((a, b) => b[1] - a[1])[0]?.[0] || "—";

    res.json({
      completedTasksThisWeek,
      focusHoursThisWeek: Math.round((totalMinutes / 60) * 10) / 10,
      longestSessionMinutes,
      mostProductiveDay,
      averageSessionMinutes,
      weeklyFocusByDay
    });
  } catch (error) {
    console.error("GET WEEKLY STATS ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getStats,
  getWeeklyStats
};