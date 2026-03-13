import { useState } from "react";
import "./playersetup.css";

function PlayerSetup({ onContinue }) {
  const [players, setPlayers] = useState(["", ""]);

  const handleChange = (index, value) => {
    const updatedPlayers = [...players];
    updatedPlayers[index] = value;
    setPlayers(updatedPlayers);
  };

  const addPlayer = () => {
    if (players.length < 4) {
      setPlayers([...players, ""]);
    }
  };

  const handleContinue = () => {
    const validPlayers = players.filter((name) => name.trim() !== "");
    if (validPlayers.length >= 2) {
      onContinue(validPlayers);
    } else {
      alert("Please enter at least 2 player names.");
    }
  };

  return (
    <div className="player-container">
      <h1>Enter Player Names</h1>

      {players.map((player, index) => (
        <input
          key={index}
          type="text"
          placeholder={`Player ${index + 1}`}
          value={player}
          onChange={(e) => handleChange(index, e.target.value)}
          className="player-input"
        />
      ))}

      <button className="add-button" onClick={addPlayer}>
        + Add Player
      </button>

      <button className="continue-button" onClick={handleContinue}>
        Continue →
      </button>
    </div>
  );
}

export default PlayerSetup;
