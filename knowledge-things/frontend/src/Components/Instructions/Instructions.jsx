import "./Instructions.css";

function Instructions({ subject, onStart, onBack }) {
  return (
    <div className="instructions-container">
      <h1>How to Play</h1>

      <div className="instructions-box">
        <div className="instruction-item">
          <span className="icon">💡</span>
          <p>Solve the problems together as a team!</p>
        </div>

        <div className="instruction-item">
          <span className="icon">🤝</span>
          <p>Discuss before submitting your answer.</p>
        </div>

        <div className="instruction-item">
          <span className="icon">⭐</span>
          <p>Have fun and complete all levels!</p>
        </div>
      </div>

      <div className="button-group">
        <button className="back-button" onClick={onBack}>
          ← Back
        </button>

        <button className="start-button" onClick={onStart}>
          Start Playing →
        </button>
      </div>
    </div>
  );
}

export default Instructions;
