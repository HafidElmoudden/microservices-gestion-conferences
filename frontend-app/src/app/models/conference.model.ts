export interface Conference {
  id?: number;
  titre: string;
  type: 'ACADEMIQUE' | 'COMMERCIALE';
  date: string;
  duree: number;
  nombreInscrits: number;
  score: number;
}
