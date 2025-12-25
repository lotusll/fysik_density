
export enum MatterState {
  SOLID = 'SOLID',
  LIQUID = 'LIQUID',
  GAS = 'GAS'
}

export interface Molecule {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseX: number;
  baseY: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
