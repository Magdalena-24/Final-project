const Task = require("../models/Task");

// CREATE
const createTask = async (req, res) => {
  const task = await Task.create(req.body);
  res.json(task);
};

// READ
const getTasks = async (req, res) => {
  try {
    const filter = {};

    if (req.query.completed) {
      filter.completed = req.query.completed === "true";
    }

    if (req.query.category) {
      filter.category = req.query.category;
    }

    if (req.query.priority) {
      filter.priority = req.query.priority;
    }
    if (req.query.search) {
      filter.name = {
        $regex: req.query.search,
        $options: "i"
      };
    }
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const skip = (page - 1) * limit;

    let query = Task.find(filter);

    if (req.query.sort) {
      query = query.sort(req.query.sort);
    }

    const tasks = await query
    .skip(skip)
    .limit(limit);

    const totalTasks = await Task.countDocuments(filter);

    res.json({
    page,
    limit,
    totalTasks,
    totalPages: Math.ceil(totalTasks / limit),
    tasks
});

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE
const updateTask = async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(task);
};

// DELETE
const deleteTask = async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Task deleted" });
};

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask
};