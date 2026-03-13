import { useState } from "react";
import Home from "./Components/Home/Home";
import PlayerSetup from "./Components/Playersetup/playersetup";
import SubjectSelection from "./Components/SubjectSelection/SubjectSelection";
import Instructions from "./Components/Instructions/Instructions";
import Gameplay from "./Components/GamePlay/GamePlay";
import Results from "./Components/Results/Results";
import PracticeHistory from "./Components/PracticeHistory/PracticeHistory";

function App() {
  const [screen, setScreen] = useState("home");
  const [players, setPlayers] = useState([]);
  const [subject, setSubject] = useState("");
  const [difficulty, setDifficulty] = useState("easy");

  // ✅ NEW: store full player scores array
  const [gameResults, setGameResults] = useState([]);
  const [totalQuestions, setTotalQuestions] = useState(0);

  return (
    <>
      {screen === "home" && <Home onStart={() => setScreen("playerSetup")} />}

      {screen === "playerSetup" && (
        <PlayerSetup
          onContinue={(playerList) => {
            setPlayers(playerList);
            setScreen("subjectSelection");
          }}
        />
      )}

      {screen === "subjectSelection" && (
        <SubjectSelection
          onSelect={(chosenSubject, chosenDifficulty) => {
            setSubject(chosenSubject);
            setDifficulty(chosenDifficulty);
            setScreen("instructions");
          }}
          onBack={() => setScreen("playerSetup")}
        />
      )}

      {screen === "instructions" && (
        <Instructions
          subject={subject}
          onStart={() => setScreen("gameplay")}
          onBack={() => setScreen("subjectSelection")}
        />
      )}

      {screen === "gameplay" && (
        <Gameplay
          subject={subject}
          difficulty={difficulty}
          players={players}
          onFinish={async (playerScores, total) => {
            setGameResults(playerScores);
            setTotalQuestions(total);

            try {
              await fetch("http://localhost:5000/api/game-results/save", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  players: playerScores,
                  subject,
                  difficulty,
                  totalQuestions: total,
                }),
              });

              console.log("Game result saved successfully ✅");
            } catch (error) {
              console.error("Error saving result ❌", error);
            }

            setScreen("results");
          }}
        />
      )}

      {screen === "results" && (
        <Results
          playerScores={gameResults}
          totalQuestions={totalQuestions}
          onRestart={() => setScreen("subjectSelection")}
        />
      )}

      {screen === "history" && (
        <PracticeHistory onBack={() => setScreen("home")} />
      )}
    </>
  );
}

export default App;
