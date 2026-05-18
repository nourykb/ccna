import React from 'react';

function GameMap({ user, progression, onStartLevel, onLogout }) {
  const levels = [1, 2, 3];

  return (
    <div className="game-map-container">
      {/* HUD */}
      <div className="game-hud">
        <div className="player-badge">
          <div className="avatar-circle">⚡</div>
          <div className="player-text">
            <span className="name">{user.prenom}</span>
            <span className="rank"> Réseau</span>
          </div>
        </div>
        <div className="filiere-pill">{user.filiere}</div>
        <button className="quit-btn" onClick={onLogout}>✕</button>
      </div>

      <div className="scrollable-map">
        <div className="cloud c1">✉️</div>
        <div className="cloud c2">🌐</div>
        <div className="packet p1">✉️</div>

        <div className="path-wrapper">
          <svg className="svg-path" viewBox="0 0 200 600">
            <path d="M150,550 Q200,400 100,300 T50,50" fill="none" stroke="white" strokeWidth="6" strokeDasharray="15" opacity="0.3" />
          </svg>

          {[...levels].reverse().map((num) => {
            const isLocked = num > progression;

            return (
              <div
                key={num}
                className={`level-island pos-${num} ${!isLocked ? 'active' : 'locked'}`}
                // MODIFICATION ICI : On ne lance onStartLevel que si ce n'est pas verrouillé
                onClick={() => !isLocked && onStartLevel(num)}
                style={{
                  cursor: isLocked ? 'default' : 'pointer', // Change le curseur pour montrer que c'est bloqué
                  pointerEvents: isLocked ? 'none' : 'auto'   // Désactive techniquement tout événement de clic
                }}
              >
                <div className="island-platform">
                  <div className="node-3d">
                    {!isLocked ? <span className="level-num">{num}</span> : "🔒"}
                  </div>
                  {num < progression && <div className="stars-row">⭐⭐⭐</div>}
                  <div className="label-plate">NIVEAU {num}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bottom-bar">
        🚀 Prêt pour le prochain bond réseau ?
      </div>
    </div>
  );
}

export default GameMap;