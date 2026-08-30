require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const taskRoutes = require("./routes/tasksRoutes");
const pomodoroRoutes = require("./routes/pomodoro");
const statsRoutes = require("./routes/stats");
const authRoutes = require("./routes/auth");  


connectDB();
const app = express();

// middleware
app.use(cors({
  origin: [
    "http://localhost:5173",              // local dev
    "https://final-project-peach-nu.vercel.app/" // deployed frontend
  ],
  credentials: true
}));
app.use(express.json());
app.use("/api/tasks", taskRoutes);
app.use("/api/pomodoro",pomodoroRoutes);
app.use("/api/stats",statsRoutes);
app.use("/api/auth", authRoutes);

// test route
app.get("/", (req, res) => {
  res.send("TaskFlow API is running");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});