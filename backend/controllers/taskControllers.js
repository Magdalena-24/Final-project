const Task = require("../models/Task");

// CREATE
const createTask = async (req, res) => {
  try {
    const task = await Task.create({
      ...req.body,
      user: req.userId
    });
    res.status(201).json(task);
  } catch (error) {
    console.error("CREATE TASK ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// READ
const getTasks = async (req, res) => {
  try {
    const filter = { user: req.userId };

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

    const sortField = req.query.sort || "-createdAt";
    if (sortField.replace("-", "") === "priority") {
      const sortSpec = { priorityRank: sortField.startsWith("-") ? -1 : 1 };
      query = query.sort(sortSpec);
    } else {
      query = query.sort(sortField);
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
    console.error("GET TASKS ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// UPDATE
const updateTask = async (req, res) => {
  try {
    const updates = { ...req.body };

    if (updates.priority) {
      updates.priorityRank = { Low: 1, Medium: 2, High: 3 }[updates.priority] ?? 0;
    }

  
    if (updates.completed === true) {
      updates.completedAt = new Date();
    } else if (updates.completed === false) {
      updates.completedAt = null;
    }

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      updates,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(task);
  } catch (error) {
    console.error("UPDATE TASK ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// DELETE
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.userId
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task deleted" });
  } catch (error) {
    console.error("DELETE TASK ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask
};
