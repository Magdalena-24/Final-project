const express = require("express");

const router = express.Router();

const requireAuth = require("../middleware/auth");   

const {
  startSession,
  completeSession,
  getTaskSessions,
  extendSession
} = require("../controllers/pomodoroController");

router.use(requireAuth);  

router.get("/task/:taskId",getTaskSessions);
router.post("/start", startSession);
router.put("/:id/complete", completeSession);
router.put("/:id/extend",extendSession);

module.exports = router;