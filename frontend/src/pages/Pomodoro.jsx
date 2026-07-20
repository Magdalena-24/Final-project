import { useState, useEffect, useRef } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import useTimer from "../hooks/useTimer";
import { startPomodoro, completePomodoro, extendPomodoro } from "../services/pomodoroService";

const TWENTY_FIVE_MIN = 25 * 60;

function Pomodoro() {
  const { taskId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const task = location.state?.task; // passed from TaskCard's navigate() call

  const [session, setSession] = useState(null);
  const [starting, setStarting] = useState(true);
  const [startError, setStartError] = useState(null);
  const [actionMessage, setActionMessage] = useState("");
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
    await completePomodoro(session._id);
    setActionMessage("Session marked complete! Nice work. 🎉");
  };

  const handleExtend = async (minutes) => {
    if (!session?._id) return;
    await extendPomodoro(session._id, minutes);
    timer.addSeconds(minutes * 60);
    setActionMessage(`Extended by ${minutes} minutes.`);
  };

  return (
    <div className="page pomodoro-page">
      <button className="btn-back" onClick={() => navigate("/")}>← Back to Dashboard</button>

      <div className="card pomodoro-card">
        <h2>{task?.name || "Focus Session"}</h2>
        {task && (
          <div className="task-tags" style={{ justifyContent: "center", marginBottom: "1rem" }}>
            <span className="tag tag-category">{task.category}</span>
            <span className="tag tag-priority">{task.priority}</span>
          </div>
        )}

        {starting && <p>Starting your session...</p>}
        {startError && <p className="error-text">{startError}</p>}

        {!starting && !startError && (
          <>
            <div className={`timer-display ${timer.isFinished ? "timer-finished" : ""}`}>
              {timer.display}
            </div>

            {!timer.isFinished && <p className="timer-hint">Stay focused. You've got this.</p>}

            {timer.isFinished && (
              <div className="timer-actions">
                <p>Time's up! Mark this session complete, or keep going:</p>
                <div className="timer-buttons">
                  <button className="btn-primary" onClick={handleComplete}>✓ Mark Complete</button>
                  <button className="btn-secondary" onClick={() => handleExtend(10)}>+10 min</button>
                  <button className="btn-secondary" onClick={() => handleExtend(25)}>+25 min</button>
                </div>
              </div>
            )}

            {actionMessage && <p className="action-message">{actionMessage}</p>}
          </>
        )}
      </div>
    </div>
  );
}

export default Pomodoro;
