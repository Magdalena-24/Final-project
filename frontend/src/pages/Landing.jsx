import { Link } from "react-router-dom";

const FEATURES = [
  "Organize your tasks",
  "Use the Pomodoro Technique",
  "Track your productivity",
  "Build better study habits",
];

function Landing() {
  return (
    <div className="landing">
      <header className="landing-header">
        <span className="landing-logo">🌸 TaskFlow</span>
      </header>

      <main className="landing-hero">
        <h1>Build Better Focus.</h1>
        <p className="landing-subhead">Stop procrastinating.</p>
        <p className="landing-copy">
          TaskFlow helps you overcome the hardest part of productivity:
          getting started.
        </p>

        <ul className="landing-features">
          {FEATURES.map((f) => (
            <li key={f}>✔ {f}</li>
          ))}
        </ul>

        <div className="landing-actions">
          <Link to="/signup" className="btn-primary landing-btn">Get Started</Link>
          <Link to="/login" className="btn-secondary landing-btn">Login</Link>
        </div>
      </main>
    </div>
  );
}

export default Landing;
