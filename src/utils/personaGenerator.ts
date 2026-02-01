import { CharacterType, Persona } from '../types';
import { characterData } from '../data';

export function generatePersona(type: CharacterType): Persona {
  const data = characterData[type];
  const randomCodename = data.codenames[Math.floor(Math.random() * data.codenames.length)];
  const energy = Math.floor(Math.random() * 20) + 80;

  return {
    type,
    codename: randomCodename,
    energy,
    skills: data.skills,
    description: data.description
  };
}
