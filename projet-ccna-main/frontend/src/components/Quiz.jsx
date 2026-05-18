import React, { useState, useEffect, useRef } from 'react';
import { topologiesData, ALL_NODES, ALL_LINKS } from '../data/levelsContent';
import routerImg from '../assets/Router.png';
import switchImg from '../assets/switch.png';
import pcImg     from '../assets/pc.jpg';

const EXTRA_CSS = `
  .qz-screen { display:flex; flex-direction:column; height:100vh; width:100vw; overflow:hidden; background:#f1f5f9; font-family:sans-serif; }
  .qz-hud { display:flex; align-items:center; gap:15px; padding:10px 20px; background:#fff; border-bottom:3px solid #0369a1; }
  .qz-back { width:40px; height:40px; border-radius:8px; border:2px solid #0369a1; cursor:pointer; color:#0369a1; font-weight:bold; }
  .qz-title { flex:1; font-weight:800; font-size:18px; color:#0369a1; text-transform:uppercase; }
  .qz-score { background:#0369a1; border-radius:6px; padding:6px 15px; font-weight:900; color:#fff; }
  .qz-body { display:flex; flex:1; gap:15px; padding:15px; overflow:hidden; }
  .qz-topo { flex:2.5; background:white; border-radius:20px; box-shadow:0 5px 20px rgba(0,0,0,0.1); border:1px solid #cbd5e1; overflow:hidden; display:flex; flex-direction:column; }
  .qz-console { flex:1; min-width:400px; background:white; border-radius:20px; border:1px solid #cbd5e1; overflow:hidden; display:flex; flex-direction:column; }
  .qz-console-header { background:#0369a1; padding:15px; color:white; font-weight:bold; }
  .qz-question { font-size:20px; font-weight:bold; padding:20px; background:#f8fafc; border-bottom:1px solid #e2e8f0; }
  .qz-opt-btn { width:100%; padding:15px; border-radius:10px; border:2px solid #e2e8f0; background:#fff; font-size:16px; font-weight:600; text-align:left; cursor:pointer; margin-bottom:10px; }
  .qz-opt-ok { background:#dcfce7 !important; color:#166534 !important; border-color:#22c55e !important; }
  .qz-opt-bad { background:#fee2e2 !important; color:#991b1b !important; border-color:#ef4444 !important; }
  .iface-text { font-family:monospace; font-weight:bold; font-size:13px; fill:#334155; }
`;

// Nettoie le nom de l'interface (ex: "Gi0/0 trunk" -> "Gi0/0")
const cleanIface = (str) => str ? str.split(' ')[0] : "";

function InterfaceLabel({ x, y, text, side }) {
  if (!text) return null;
  const clean = cleanIface(text);
  const width = clean.length * 8 + 6;
  // On décale un peu vers le haut (side=1) ou le bas (side=-1)
  const dy = side * 15;
  return (
    <g transform={`translate(${x}, ${y + dy})`}>
      <rect x={-width/2} y={-9} width={width} height={18} rx={3} fill="white" fillOpacity="0.9" />
      <text textAnchor="middle" y={4} className="iface-text">{clean}</text>
    </g>
  );
}

function TopoSVG({ levelData, activeLinks, imgs, currentLevel }) {
  return (
    <svg viewBox="0 0 1200 660" style={{ width:'100%', height:'100%' }}>
      {ALL_LINKS.filter(l => levelData.visibleLinks.includes(l.id)).map(lnk => {
        const A = ALL_NODES[lnk.from], B = ALL_NODES[lnk.to];
        if (!A || !B) return null;
        const up = activeLinks.includes(lnk.id);
        const dx=B.x-A.x, dy=B.y-A.y;

        return (
          <g key={lnk.id}>
            <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={up ? '#22c55e' : '#94a3b8'} strokeWidth={up ? 5 : 3} />
            {/* pA à 22% (en haut), pB à 78% (en bas) pour éviter les superpositions */}
            <InterfaceLabel x={A.x + dx * 0.22} y={A.y + dy * 0.22} text={lnk.pA} side={-1} />
            <InterfaceLabel x={A.x + dx * 0.78} y={A.y + dy * 0.78} text={lnk.pB} side={1} />
          </g>
        );
      })}

      {levelData.visibleNodes.map(id => {
        const n = ALL_NODES[id]; if (!n) return null;
        const sz = currentLevel >= 2 ? 65 : 80;
        return (
          <g key={id} transform={`translate(${n.x},${n.y})`}>
            <rect x={-sz/2-5} y={-sz/2-5} width={sz+10} height={sz+10} rx="10" fill="white" stroke="#cbd5e1" strokeWidth="1.5"/>
            <image href={imgs[n.type]} x={-sz/2} y={-sz/2} width={sz} height={sz}/>
            <text y={sz/2+22} textAnchor="middle" fontSize="16" fontWeight="bold" fill="#0369a1">{n.label}</text>
            {n.sub && <text y={sz/2+38} textAnchor="middle" fontSize="13" fill="#64748b" fontWeight="bold">{n.sub}</text>}
          </g>
        );
      })}
    </svg>
  );
}

export default function Quiz({ currentLevel, user, onFinish, onBack }) {
  const [qIdx, setQIdx] = useState(0);
  const [activeLinks, setActiveLinks] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [score, setScore] = useState(0);
  const [shuffled, setShuffled] = useState([]);
  const [showHint, setShowHint] = useState(false);

  const filiere = (user?.filiere || 'CI').toUpperCase();
  const category = (filiere==='CI'||filiere==='ESRV') ? 'CI_MASTER' : 'SEIOT_GLSI';

  // Questions adaptées au niveau Licence/Master (Adressage, Diffusion, Masques)
  const getQuestions = () => {
    if (category === "SEIOT_GLSI" && currentLevel === 2) {
      return [
        { q: "Quelle IP est l'adresse de diffusion (broadcast) pour 192.168.10.0/24 ?", options: ["192.168.10.255", "192.168.10.0", "192.168.10.1", "255.255.255.0"], correct: 0, hint: "Dernière adresse du segment." },
        { q: "Sur Switch S0, chaque port actif représente quoi ?", options: ["Un domaine de collision unique", "Un domaine de diffusion unique", "Un trunk automatique", "Une boucle réseau"], correct: 0, hint: "Micro-segmentation du Switch." },
        { q: "PC-VLAN10 est en 192.168.10.10/24. Quelle est sa classe d'adresse ?", options: ["Classe C", "Classe B", "Classe A", "Classe D"], correct: 0, hint: "Range 192-223." },
        { q: "Pour communiquer entre PC-VLAN10 et PC-VLAN30, quel équipement est nécessaire ?", options: ["Le Routeur R0 (Passerelle)", "Seulement le Switch S0", "Un simple Hub", "Un câble croisé"], correct: 0, hint: "Routage inter-VLAN." },
        { q: "Un masque /24 correspond à quelle valeur décimale ?", options: ["255.255.255.0", "255.255.0.0", "255.0.0.0", "255.255.255.128"], correct: 0, hint: "24 bits à 1." }
      ];
    }
    return topologiesData[category]?.[currentLevel]?.questions || [];
  };

  const levelData = topologiesData[category]?.[currentLevel];
  const questions = getQuestions();
  const currentQ = questions[qIdx];

  useEffect(() => {
    if (!currentQ) return;
    const opts = currentQ.options.map((t,i) => ({ text:t, isCorrect:i===currentQ.correct }));
    setShuffled([...opts].sort(() => Math.random() - 0.5));
    setShowHint(false);
  }, [qIdx, currentLevel]);

  const handleAnswer = (opt) => {
    if (feedback) return;
    const ok = opt?.isCorrect || false;
    setFeedback(ok ? 'correct' : 'wrong');
    if (ok) { setScore(s => s+1); if (currentQ.activateLink) setActiveLinks(p => [...p, currentQ.activateLink]); }
    setTimeout(() => {
      setFeedback(null);
      if (qIdx + 1 < questions.length) setQIdx(q => q+1);
      else onFinish(score + (ok?1:0), questions.length);
    }, 2000);
  };

  if (!levelData || !currentQ) return null;

  return (
    <>
      <style>{EXTRA_CSS}</style>
      <div className="qz-screen">
        <div className="qz-hud">
          <button className="qz-back" onClick={onBack}>←</button>
          <div className="qz-title">{levelData.title}</div>
          <div className="qz-score">SCORE: {score} / {questions.length}</div>
        </div>
        <div className="qz-body">
          <div className="qz-topo">
            <div style={{padding:'10px 20px', background:'#0369a1', color:'white', fontWeight:'bold', fontSize:'14px'}}>TOPOLOGIE RÉSEAU</div>
            <TopoSVG levelData={levelData} activeLinks={activeLinks} imgs={{router:routerImg, switch:switchImg, pc:pcImg}} currentLevel={currentLevel} />
          </div>
          <div className="qz-console">
            <div className="qz-console-header">EXAMEN - Question {qIdx + 1} / {questions.length}</div>
            <div className="qz-question">{currentQ.q}</div>
            <div style={{padding:'20px', flex:1, overflowY:'auto'}}>
              {shuffled.map((opt, i) => (
                <button key={i} className={`qz-opt-btn ${feedback && (opt.isCorrect ? 'qz-opt-ok' : (feedback==='wrong' ? 'qz-opt-bad' : ''))}`} onClick={() => handleAnswer(opt)}>
                  <span style={{color:'#0369a1', marginRight:10}}>[{String.fromCharCode(65+i)}]</span> {opt.text}
                </button>
              ))}
              {!feedback && (
                <button className="qz-opt-btn" style={{borderStyle:'dashed', color:'#0369a1'}} onClick={() => setShowHint(true)}>
                  {showHint ? `💡 INDICE : ${currentQ.hint}` : "🔍 Aide technique ?"}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}