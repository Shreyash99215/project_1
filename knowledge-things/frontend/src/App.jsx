import { useState, useEffect } from "react";
import Home from "./Components/Home/Home";
import PlayerSetup from "./Components/Playersetup/playersetup";
import SubjectSelection from "./Components/SubjectSelection/SubjectSelection";
import Instructions from "./Components/Instructions/Instructions";
import Gameplay from "./Components/GamePlay/GamePlay";
import Results from "./Components/Results/Results";
import PracticeHistory from "./Components/PracticeHistory/PracticeHistory";
import Login from "./Components/Auth/Login";
import Register from "./Components/Auth/Register";

function App() {
  // 🔐 AUTH STATE
  const [user, setUser] = useState(null);

  // 🎮 APP STATE
  const [screen, setScreen] = useState("login");
  const [players, setPlayers] = useState([]);
  const [subject, setSubject] = useState("");
  const [difficulty, setDifficulty] = useState("easy");

  const [gameResults, setGameResults] = useState([]);
  const [totalQuestions, setTotalQuestions] = useState(0);

  // ✅ AUTO LOGIN
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setScreen("home");
    }
  }, []);

  // 🔐 LOGOUT FUNCTION
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    setScreen("login");
  };

  return (
    <>
      {/* 🔐 LOGIN */}
      {!user && screen === "login" && (
        <Login
          onLogin={(userData) => {
            setUser(userData);
            setScreen("home");
          }}
          goToRegister={() => setScreen("register")}
        />
      )}

      {/* 🔐 REGISTER */}
      {!user && screen === "register" && (
        <Register goToLogin={() => setScreen("login")} />
      )}

      {/* 🏠 HOME */}
      {user && screen === "home" && (
        <Home
          user={user}
          onStart={() => setScreen("playerSetup")}
          onHistory={() => setScreen("history")}
          onLogout={handleLogout}
        />
      )}

      {/* 👥 PLAYER SETUP */}
      {user && screen === "playerSetup" && (
        <PlayerSetup
          onContinue={(playerList) => {
            setPlayers(playerList);
            setScreen("subjectSelection");
          }}
        />
      )}

      {/* 📚 SUBJECT */}
      {user && screen === "subjectSelection" && (
        <SubjectSelection
          onSelect={(chosenSubject, chosenDifficulty) => {
            setSubject(chosenSubject);
            setDifficulty(chosenDifficulty);
            setScreen("instructions");
          }}
          onBack={() => setScreen("playerSetup")}
        />
      )}

      {/* 📖 INSTRUCTIONS */}
      {user && screen === "instructions" && (
        <Instructions
          subject={subject}
          onStart={() => setScreen("gameplay")}
          onBack={() => setScreen("subjectSelection")}
        />
      )}

      {/* 🎮 GAMEPLAY */}
      {user && screen === "gameplay" && (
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

      {/* 🏆 RESULTS */}
      {user && screen === "results" && (
        <Results
          playerScores={gameResults}
          totalQuestions={totalQuestions}
          onRestart={() => setScreen("subjectSelection")}
        />
      )}

      {/* 📊 HISTORY */}
      {user && screen === "history" && (
        <PracticeHistory user={user} onBack={() => setScreen("home")} />
      )}
    </>
  );
}

export default App;
