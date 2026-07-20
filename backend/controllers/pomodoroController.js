const PomodoroSession = require("../models/PomodoroSession");

const startSession = async (req, res) => {
  try {

    const { taskId } = req.body;

    const session = await PomodoroSession.create({
      taskId
    });

    res.status(201).json(session);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const completeSession = async (req, res) => {
  try {

    const session =
      await PomodoroSession.findByIdAndUpdate(
        req.params.id,
        {
          completed: true,
          endTime: new Date()
        },
        { new: true }
      );

    res.json(session);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const getTaskSessions = async (req, res) => {
  try {

    const sessions =
      await PomodoroSession.find({
        taskId: req.params.taskId
      });

    res.json(sessions);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const extendSession = async (req, res) => {
  try {

    const { minutes } = req.body;

    const session =
      await PomodoroSession.findById(
        req.params.id
      );

    if (!session) {
      return res.status(404).json({
        message: "Session not found"
      });
    }

    session.duration += minutes;

    await session.save();

    res.json(session);

  } catch (error) {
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