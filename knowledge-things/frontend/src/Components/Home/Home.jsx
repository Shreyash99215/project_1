import "./Home.css";
import holdingBook from "../../assets/holding_book.png";

function Home({ onStart, onHistory, onLogout }) {

  let user = null;
  try {
    user = JSON.parse(localStorage.getItem("user"));
  } catch (e) {
    user = null;
  }

  return (
    <div className="home-container">
      <div className="circle circle1"></div>
      <div className="circle circle2"></div>
      <div className="star star1">⭐</div>
      <div className="star star2">✨</div>

      <h1 className="title">KnowledgeThings</h1>

      <img
        src={holdingBook}
        alt="Kids reading together"
        className="home-image"
      />

      <p className="subtitle">Learn Together & Have Fun!</p>

      <button className="start-button" onClick={onStart}>
        Start Game
      </button>

      <div className="home-topbar">
        <span>👋 {user?.name || "User"}</span>

        <div>
          <button onClick={onHistory}>📊 History</button>
          <button onClick={onLogout}>🚪 Logout</button>
        </div>
      </div>
    </div>
  );
}

export default Home;