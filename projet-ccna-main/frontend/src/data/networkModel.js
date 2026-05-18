export const ALL_NODES = {
  R1:  { x: 500, y: 50,  type: 'router', label: 'R1 (Core)' },
  FAI: { x: 800, y: 50,  type: 'router', label: 'FAI' },
  R2:  { x: 250, y: 150, type: 'router', label: 'R2' },
  R3:  { x: 750, y: 150, type: 'router', label: 'R3' },
  S1:  { x: 250, y: 300, type: 'switch', label: 'S1' },
  S6:  { x: 800, y: 280, type: 'switch', label: 'S6' },
  S7:  { x: 650, y: 350, type: 'switch', label: 'S7' },
  PC1: { x: 100, y: 500, type: 'pc',     label: 'PC 1' },
  PC15:{ x: 900, y: 400, type: 'pc',     label: 'PC 15' },
  PC17:{ x: 750, y: 450, type: 'pc',     label: 'PC 17' }
};

export const ALL_LINKS = [
  { id: "L1", from: "R1", to: "FAI", pA: "Se0/1/0", pB: "Se0/1/1", type: "serial" },
  { id: "L2", from: "R1", to: "R2", pA: "Se0/0/0", pB: "Se0/0/1", type: "serial" },
  { id: "L3", from: "R3", to: "S6", pA: "Gi0/1",   pB: "Gi0/1",   type: "straight" },
  { id: "L4", from: "S6", to: "PC15", pA: "Fa0/16", pB: "Fa0",     type: "straight" },
  { id: "L5", from: "R3", to: "S7", pA: "Gi0/1",   pB: "Gi0/1",   type: "straight" },
  { id: "L6", from: "S7", to: "PC17", pA: "Fa0/18", pB: "Fa0",     type: "straight" }
];