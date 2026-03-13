import { useEffect } from "react";
import "./Results.css";

function Results({ playerScores = [], totalQuestions, onRestart }) {
  // 🏆 Determine Winner
  const highestScore = Math.max(...playerScores.map((p) => p.score));
  const winners = playerScores.filter((p) => p.score === highestScore);

  // 💾 Save Scores To Backend
  useEffect(() => {
    const saveResults = async () => {
      try {
        await fetch("http://localhost:5000/api/results/save", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            players: playerScores,
            totalQuestions,
            date: new Date(),
          }),
        });
      } catch (error) {
        console.error("Error saving results:", error);
      }
    };

    if (playerScores.length > 0) {
      saveResults();
    }
  }, [playerScores, totalQuestions]);

  return (
    <div className="results-container">
      <h1>🏁 Game Results</h1>

      <div className="scoreboard">
        {playerScores.map((player, index) => (
          <div
            key={index}
            className={`score-card ${
              player.score === highestScore ? "winner" : ""
            }`}
          >
            <h2>{player.name}</h2>
            <p>
              Score: {player.score} / {totalQuestions}
            </p>
          </div>
        ))}
      </div>

      <div className="winner-section">
        {winners.length === 1 ? (
          <h2>🏆 Winner: {winners[0].name}</h2>
        ) : (
          <h2>🤝 It's a Tie!</h2>
        )}
      </div>

      <button onClick={onRestart} className="restart-button">
        Play Again
      </button>
    </div>
  );
}

export default Results;
