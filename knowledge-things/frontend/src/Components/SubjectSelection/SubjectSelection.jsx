import { useState } from "react";
import "./SubjectSelection.css";

function SubjectSelection({ onSelect, onBack }) {
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [difficulty, setDifficulty] = useState("easy");

  const handleContinue = () => {
    if (!selectedSubject) {
      alert("Please select a subject!");
      return;
    }

    onSelect(selectedSubject, difficulty);
  };

  return (
    <div className="subject-container">
      <h1>Choose Subject & Difficulty</h1>

      <div className="card-container">
        <div
          className={`subject-card ${
            selectedSubject === "math" ? "selected" : ""
          }`}
          onClick={() => setSelectedSubject("math")}
        >
          🔢
          <h2>Math</h2>
        </div>

        <div
          className={`subject-card ${
            selectedSubject === "english" ? "selected" : ""
          }`}
          onClick={() => setSelectedSubject("english")}
        >
          📘
          <h2>English</h2>
        </div>
      </div>

      <div className="difficulty-section">
        <h3>Select Difficulty</h3>
        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
        >
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </div>

      <div className="button-group">
        <button className="back-button" onClick={onBack}>
          ← Back
        </button>

        <button className="continue-button" onClick={handleContinue}>
          Continue →
        </button>
      </div>
    </div>
  );
}

export default SubjectSelection;
