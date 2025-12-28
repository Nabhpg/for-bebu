
export enum AppState {
  START = 'START',
  TRANSITION = 'TRANSITION',
  MAIN = 'MAIN'
}

export interface Reason {
  id: number;
  text: string;
}
