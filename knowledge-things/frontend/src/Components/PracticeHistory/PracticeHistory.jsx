import { useEffect, useState } from "react";
import "./PracticeHistory.css";

function PracticeHistory({ onBack }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 👤 Get logged-in user
  let user = null;
  try {
    user = JSON.parse(localStorage.getItem("user"));
  } catch (e) {
    user = null;
  }

  const fetchHistory = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "http://localhost:5000/api/game-results/history",
      );

      const data = await response.json();

      setHistory(Array.isArray(data) ? data : []);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching history:", error);
      setError("Failed to load history");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div className="page-container">
      <div className="card">
        {/* 🔝 HEADER */}
        <div className="history-header">
          <h1>📊 {user?.name || "User"}'s Practice History</h1>
          <button onClick={fetchHistory} className="refresh-btn">
            🔄 Refresh
          </button>
        </div>

        {/* 🔄 LOADING */}
        {loading && <p className="status-text">Loading...</p>}

        {/* ❌ ERROR */}
        {error && <p className="error-text">{error}</p>}

        {/* 📭 EMPTY */}
        {!loading && history.length === 0 && (
          <p className="empty-text">
            No practice history yet. Start playing! 🎮
          </p>
        )}

        {/* 📜 HISTORY LIST */}
        <div className="history-list">
          {history.map((game, index) => (
            <div key={index} className="history-card">
              <div className="history-top">
                <h3>
                  {game.subject?.toUpperCase()} - {game.difficulty}
                </h3>
                <span className="date">
                  {new Date(game.createdAt).toLocaleString()}
                </span>
              </div>

              <div className="history-players">
                {game.players?.map((p, i) => (
                  <div key={i} className="player-row">
                    <span>{p.name}</span>
                    <span>
                      {p.score} / {game.totalQuestions}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* 🔙 BACK BUTTON */}
        <button onClick={onBack} className="back-button">
          ⬅ Back Home
        </button>
      </div>
    </div>
  );
}

export default PracticeHistory;
