import "./Home.css";
import holdingBook from "../../assets/holding_book.png";

function Home({ onStart }) {
  return (
    <div className="home-container">
      {/* Background Decorations */}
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
    </div>
  );
}

export default Home;
