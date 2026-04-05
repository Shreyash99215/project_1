import { useState, useEffect } from "react";
import "./Gameplay.css";

function Gameplay({ subject, difficulty, players = [], onFinish }) {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [timeLeft, setTimeLeft] = useState(10);
  const [loading, setLoading] = useState(true);

  const [playerScores, setPlayerScores] = useState(
    players.map((player) => ({ name: player, score: 0 })),
  );

  const [fontSize, setFontSize] = useState(20);
  const [highContrast, setHighContrast] = useState(false);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/ai/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ subject, difficulty }),
        });

        const data = await response.json();
        setQuestions(Array.isArray(data) ? data : []);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching questions:", error);
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [subject, difficulty]);

  const currentQuestion = questions[currentIndex];

  const currentPlayerIndex =
    players.length > 0 ? currentIndex % players.length : 0;

  const currentPlayer =
    players.length > 0 ? players[currentPlayerIndex] : "Player";

  useEffect(() => {
    if (!currentQuestion) return;

    if (timeLeft === 0) {
      handleNext();
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, currentIndex, currentQuestion]);

  const handleAnswer = (option) => {
    if (selected || !currentQuestion) return;

    setSelected(option);

    if (option === currentQuestion.answer) {
      setPlayerScores((prevScores) =>
        prevScores.map((player, index) =>
          index === currentPlayerIndex
            ? { ...player, score: player.score + 1 }
            : player,
        ),
      );
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelected(null);
      setTimeLeft(10);
    } else {
      onFinish(playerScores, questions.length);
    }
  };

  const speakQuestion = () => {
    if (!currentQuestion) return;
    const speech = new SpeechSynthesisUtterance(currentQuestion.question);
    window.speechSynthesis.speak(speech);
  };

  if (loading) return <div className="game-container">Loading...</div>;

  if (!questions.length)
    return <div className="game-container">No questions available.</div>;

  return (
    <div className={`game-container ${highContrast ? "contrast-mode" : ""}`}>
      {/* TOP SECTION */}
      <div className="top-section">
        <div className="team-name">👥 Team: {players.join(" & ")}</div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${((currentIndex + 1) / questions.length) * 100}%`,
            }}
          ></div>
        </div>

        <div className="info-row">
          <div className="timer">⏳ Time Left: {timeLeft}s</div>

          <div className="current-player">🎯 Turn: {currentPlayer}</div>
        </div>

        <div className="accessibility-controls">
          <button onClick={speakQuestion}>🔊 Read</button>
          <button onClick={() => setFontSize((f) => f + 2)}>A+</button>
          <button onClick={() => setFontSize((f) => f - 2)}>A-</button>
          <button onClick={() => setHighContrast(!highContrast)}>
            🌓 Contrast
          </button>
        </div>
      </div>

      {/* QUESTION CARD */}
      <div className="question-card">
        <h2>
          {subject === "math" ? "🔢 Math Challenge" : "📘 English Challenge"}
        </h2>

        <h3 style={{ fontSize: `${fontSize}px` }}>
          {currentQuestion.question}
        </h3>

        <div className="options">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              className={`option-button ${
                selected === option
                  ? option === currentQuestion.answer
                    ? "correct"
                    : "wrong"
                  : ""
              }`}
              onClick={() => handleAnswer(option)}
              disabled={selected !== null}
            >
              {index + 1}. {option}
            </button>
          ))}
        </div>

        {selected && (
          <div className="feedback-section">
            <p>
              {selected === currentQuestion.answer
                ? "🎉 Correct!"
                : "❌ Incorrect!"}
            </p>
            <button className="next-button" onClick={handleNext}>
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Gameplay;
