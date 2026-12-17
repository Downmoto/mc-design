import type { Print } from './landscape.js';

export interface Job {
  id: number;
  print: Print;
  copies: number;
  paper: string;
  notes: string;
  done: boolean;
}
