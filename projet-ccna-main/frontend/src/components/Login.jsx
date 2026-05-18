import React from 'react';

function Login({ user, setUser, onLogin }) {
  return (
    <div className="login-screen fun-theme">
      {/* Décors animés en arrière-plan */}
      <div className="floating-item item-1">🌐</div>
      <div className="floating-item item-2">⚡</div>
      <div className="floating-item item-3">🌐</div>

      <div className="login-card-fun">
        <div className="game-logo">
          <div className="bouncy-bars">
            <span></span><span></span><span></span><span></span><span></span>
          </div>
          <h1 className="game-title">CISCO<span>QUEST</span></h1>
        </div>

        <p className="game-subtitle">Prêt pour l'aventure réseau ?</p>

        <form className="login-form-fun" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
          <div className="fun-input">
            <label>Ton Prénom</label>
            <input
              type="text" placeholder="Ex: Jean" required
              value={user.prenom} onChange={(e) => setUser({...user, prenom: e.target.value})}
            />
          </div>

          <div className="fun-input">
            <label>Ton Nom</label>
            <input
              type="text" placeholder="Ex: Dupont" required
              value={user.nom} onChange={(e) => setUser({...user, nom: e.target.value})}
            />
          </div>

          <div className="fun-input">
            <label>Ta Spécialité</label>
            <select required value={user.filiere} onChange={(e) => setUser({...user, filiere: e.target.value})}>
              <option value="">-- Choisis ta classe --</option>
              <option value="SEIOT">⚡ SEIOT </option>
              <option value="GLSI">💻 GLSI </option>
              <option value="CI">☁️🌐 CI /esrv</option>
            </select>
          </div>

          <button type="submit" className="btn-play-game">
            C'EST PARTI !
          </button>
        </form>


      </div>
    </div>
  );
}

export default Login;