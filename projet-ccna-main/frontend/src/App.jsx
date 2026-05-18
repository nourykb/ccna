import React, { useState } from 'react';
import Login from './components/Login';
import GameMap from './components/GameMap';
import Quiz from './components/Quiz';
import './App.css';
 
const API_URL = "http://localhost:5000/api";
 
function App() {
  const [screen, setScreen]           = useState('login');
  const [user, setUser]               = useState({ nom: '', prenom: '', filiere: '' });
  const [progression, setProgression] = useState(1);
  const [currentLevel, setCurrentLevel] = useState(null);
 
  // 1. Connexion
  const handleLogin = async () => {
    if (!user.nom || !user.prenom || !user.filiere) {
      alert("Veuillez remplir tous les champs.");
      return;
    }
    try {
      const response = await fetch(`${API_URL}/users/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: `${user.nom}_${user.prenom}`,
          curriculum: user.filiere
        })
      });
      if (response.ok) {
        const data = await response.json();
        setProgression(data.currentLevel || 1);
        setScreen('map');
      } else {
        console.warn("Erreur serveur, mode démo local.");
        setProgression(1);
        setScreen('map');
      }
    } catch (err) {
      console.warn("Backend injoignable, mode démo local.");
      setProgression(1);
      setScreen('map');
    }
  };
 
  // 2. Lancer un niveau
  const handleStartLevel = (levelNumber) => {
    if (levelNumber <= progression) {
      setCurrentLevel(levelNumber);
      setScreen('quiz');
    } else {
      alert("Niveau verrouillé ! Terminez le niveau précédent d'abord.");
    }
  };
 
  // 3. Fin du Quiz
  const handleFinishQuiz = async (score, total) => {
    if (score >= total / 2) {
      if (currentLevel === progression && progression < 5) {
        const nextLevel = progression + 1;
        try {
          await fetch(`${API_URL}/users/update-progress`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              username: `${user.nom}_${user.prenom}`,
              level: nextLevel
            })
          });
        } catch (e) {
          console.log("Sauvegarde locale uniquement.");
        }
        setProgression(nextLevel);
      }
    }
    setScreen('map');
    setCurrentLevel(null);
  };
 
  return (
    <div className="App">
 
      {screen === 'login' && (
        <Login
          user={user}
          setUser={setUser}
          onLogin={handleLogin}
        />
      )}
 
      {screen === 'map' && (
        <GameMap
          user={user}
          progression={progression}
          maxLevel={5}
          onStartLevel={handleStartLevel}
          onLogout={() => setScreen('login')}
        />
      )}
 
      {screen === 'quiz' && (
        <Quiz
          key={`${user.filiere}-${currentLevel}`}
          currentLevel={currentLevel}
          user={user}
          onFinish={handleFinishQuiz}
          onBack={() => setScreen('map')}
        />
      )}
 
    </div>
  );
}
 
export default App;