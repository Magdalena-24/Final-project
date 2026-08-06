const express = require("express");
const router = express.Router();
const requireAuth = require("../middleware/auth");

const {
  createTask,
  getTasks,
  updateTask,
  deleteTask
} = require("../controllers/taskControllers");

router.use(requireAuth); 

router.post("/", createTask);
router.get("/", getTasks);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

module.exports = router;