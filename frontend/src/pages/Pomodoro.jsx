import { useState, useEffect, useRef } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import useTimer from "../hooks/useTimer";
import { startPomodoro, completePomodoro, extendPomodoro } from "../services/pomodoroService";
import Navbar from "../components/Navbar";

const TWENTY_FIVE_MIN = 25 * 60;

const PRIORITY_CLASS = {
  High: "tag-priority-high",
  Medium: "tag-priority-medium",
  Low: "tag-priority-low",
};

function Pomodoro() {
  const { taskId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const task = location.state?.task; // passed from TaskCard's navigate() call

  const [session, setSession] = useState(null);
  const [starting, setStarting] = useState(true);
  const [startError, setStartError] = useState(null);
  const [actionMessage, setActionMessage] = useState("");
  const [sessionComplete, setSessionComplete] = useState(false);
  const hasStarted = useRef(false); // guards against double-start in StrictMode

  const timer = useTimer(TWENTY_FIVE_MIN);

  // Start the pomodoro session on the backend the moment this page mounts,
  // so the 25-minute timer begins automatically as required.
  useEffect(() => {
    if (hasStarted.current) return;
    hasStarted.current = true;

    const begin = async () => {
      try {
        const data = await startPomodoro(taskId);
        setSession(data);
      } catch (err) {
        setStartError(err.message || "Could not start session");
      } finally {
        setStarting(false);
      }
    };
    begin();
  }, [taskId]);

const handleComplete = async () => {
  if (!session?._id) return;

  try {
    await completePomodoro(session._id);

    timer.pause();          // Stop the countdown
    setSessionComplete(true);

    setActionMessage("Session marked complete! Nice work. 🎉");
  } catch (err) {
    setActionMessage(err.message || "Could not complete session.");
  }
};

  const handleExtend = async (minutes) => {
    if (!session?._id) return;
    await extendPomodoro(session._id, minutes);
    timer.addSeconds(minutes * 60);
    setActionMessage(`Extended by ${minutes} minutes.`);
  };

  const handlePauseResume = () => {
    if (timer.isRunning) {
      timer.pause();
    } else {
      timer.resume();
    }
  };

  return (
    <div>
      <Navbar />
      <div className="page pomodoro-page">
        <button className="btn-back" onClick={() => navigate("/dashboard")}>← Back to Dashboard</button>

        <div className="card pomodoro-card">
          <p className="pomodoro-label">Current Task</p>
          <h2>{task?.name || "Focus Session"}</h2>
          {task && (
            <div className="task-tags" style={{ justifyContent: "center", marginBottom: "1rem" }}>
              <span className="tag tag-category">{task.category}</span>
              <span className={`tag ${PRIORITY_CLASS[task.priority] || "tag-priority-medium"}`}>{task.priority}</span>
            </div>
          )}

          {starting && <p>Starting your session...</p>}
          {startError && <p className="error-text">{startError}</p>}

          {!starting && !startError && (
            <>
              <div className={`timer-display ${timer.isFinished ? "timer-finished" : ""}`}>
                {timer.display}
              </div>

              {!timer.isFinished && (
                <div className="timer-buttons">
                  <button className="btn-secondary" onClick={handlePauseResume}>
                    {timer.isRunning ? "⏸ Pause" : "▶ Resume"}
                  </button>
                  <button className="btn-secondary" onClick={timer.reset}>↺ Reset</button>
                  <button className="btn-secondary" onClick={() => handleExtend(10)}>+10</button>
                  <button className="btn-secondary" onClick={() => handleExtend(25)}>+25</button>
                 {!sessionComplete && (
                    <button className="btn-primary" onClick={handleComplete}>
                      Finish Session
                    </button>
                  )}
                </div>
              )}

              {timer.isFinished && (
                <div className="timer-actions">
                  <p>Time's up! Mark this session complete, or keep going:</p>
                  <div className="timer-buttons">
                    <button className="btn-primary" onClick={handleComplete}>✓ Mark Complete</button>
                    <button className="btn-secondary" onClick={() => handleExtend(10)}>+10 min</button>
                    <button className="btn-secondary" onClick={() => handleExtend(25)}>+25 min</button>
                    <button className="btn-secondary" onClick={timer.reset}>↺ Reset</button>
                  </div>
                </div>
              )}

             {actionMessage && (
                <p className="action-message">
                  {actionMessage}
                </p>
              )}

              {sessionComplete && (
                <button
                  className="btn-primary"
                  onClick={() => navigate("/dashboard")}
                  style={{ marginTop: "1rem" }}
                >
                  Back to Dashboard
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Pomodoro;
