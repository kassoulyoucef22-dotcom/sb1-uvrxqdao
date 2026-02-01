export type CharacterType = 'creator' | 'thinker' | 'warrior' | 'explorer';

export interface Theme {
  primary: string;
  secondary: string;
  accent: string;
  gradient: string;
  glow: string;
}

export interface Persona {
  type: CharacterType;
  codename: string;
  energy: number;
  skills: string[];
  description: string;
}
