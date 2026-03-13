import { useEffect, useState } from "react";
import "./PracticeHistory.css";

function PracticeHistory({ onBack }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/game-results/history",
        );
        const data = await response.json();
        setHistory(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching history:", error);
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  return (
    <div className="page-container">
      <div className="card">
        <h1>📊 Practice History</h1>

        {loading && <p>Loading...</p>}

        {!loading && history.length === 0 && <p>No practice history yet.</p>}

        <div className="history-list">
          {history.map((game, index) => (
            <div key={index} className="history-card">
              <h3>
                {game.subject.toUpperCase()} - {game.difficulty}
              </h3>

              <div className="history-players">
                {game.players.map((p, i) => (
                  <p key={i}>
                    {p.name}: {p.score} / {game.totalQuestions}
                  </p>
                ))}
              </div>

              <small>{new Date(game.createdAt).toLocaleString()}</small>
            </div>
          ))}
        </div>

        <button onClick={onBack} className="back-button">
          ⬅ Back Home
        </button>
      </div>
    </div>
  );
}

export default PracticeHistory;
