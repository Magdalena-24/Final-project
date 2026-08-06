const PomodoroSession = require("../models/PomodoroSession");
const Task = require("../models/Task");   // 👈 added — needed to update the task too

const startSession = async (req, res) => {
  try {

    const { taskId } = req.body;

    const session = await PomodoroSession.create({
      taskId,
      user: req.userId
    });

    res.status(201).json(session);

  } catch (error) {
    console.error("START SESSION ERROR:", error);
    res.status(500).json({
      message: error.message
    });
  }
};

const completeSession = async (req, res) => {
  try {

    const session =
      await PomodoroSession.findOneAndUpdate(
        { _id: req.params.id, user: req.userId },
        {
          completed: true,
          endTime: new Date()
        },
        { new: true }
      );

    if (!session) {
      return res.status(404).json({
        message: "Session not found"
      });
    }

    // 👇 New: also mark the task this session belongs to as completed.
    // This is what makes "Finish Session" / "Mark Complete" on the
    // Pomodoro page automatically check the task off on the Dashboard
    // and count it in this week's Analytics (via completedAt).
    await Task.findOneAndUpdate(
      { _id: session.taskId, user: req.userId },
      { completed: true, completedAt: new Date() }
    );

    res.json(session);

  } catch (error) {
    console.error("COMPLETE SESSION ERROR:", error);
    res.status(500).json({
      message: error.message
    });
  }
};

const getTaskSessions = async (req, res) => {
  try {

    const sessions =
      await PomodoroSession.find({
        taskId: req.params.taskId,
        user: req.userId
      });

    res.json(sessions);

  } catch (error) {
    console.error("GET TASK SESSIONS ERROR:", error);
    res.status(500).json({
      message: error.message
    });
  }
};

const extendSession = async (req, res) => {
  try {

    const { minutes } = req.body;

    const session =
      await PomodoroSession.findOne({
        _id: req.params.id,
        user: req.userId
      });

    if (!session) {
      return res.status(404).json({
        message: "Session not found"
      });
    }

    session.duration += minutes;

    await session.save();

    res.json(session);

  } catch (error) {
    console.error("EXTEND SESSION ERROR:", error);
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  startSession,
  completeSession,
  getTaskSessions,
  extendSession
};