import { CharacterType, Theme } from './types';

export const themes: Record<CharacterType, Theme> = {
  creator: {
    primary: '#FF6B6B',
    secondary: '#FF8E53',
    accent: '#FFA94D',
    gradient: 'from-red-500 via-orange-500 to-amber-500',
    glow: 'shadow-red-500/50'
  },
  thinker: {
    primary: '#4ECDC4',
    secondary: '#45B7D1',
    accent: '#96CEB4',
    gradient: 'from-cyan-500 via-blue-500 to-teal-500',
    glow: 'shadow-cyan-500/50'
  },
  warrior: {
    primary: '#DC2626',
    secondary: '#EF4444',
    accent: '#F87171',
    gradient: 'from-red-600 via-rose-600 to-red-500',
    glow: 'shadow-red-600/50'
  },
  explorer: {
    primary: '#10B981',
    secondary: '#14B8A6',
    accent: '#22D3EE',
    gradient: 'from-emerald-500 via-teal-500 to-cyan-500',
    glow: 'shadow-emerald-500/50'
  }
};

export const characterData = {
  creator: {
    title: 'Creator',
    icon: '🎨',
    description: 'Visionaries who build and innovate',
    codenames: ['Artisan', 'Architect', 'Catalyst', 'Forge', 'Genesis', 'Nova'],
    skills: ['Innovation', 'Design Thinking', 'Synthesis', 'Originality'],
    quote: 'You shape reality through imagination'
  },
  thinker: {
    title: 'Thinker',
    icon: '🧠',
    description: 'Strategists who analyze and solve',
    codenames: ['Cipher', 'Logic', 'Oracle', 'Matrix', 'Nexus', 'Quantum'],
    skills: ['Analysis', 'Pattern Recognition', 'Logic', 'Deep Focus'],
    quote: 'You decode complexity into clarity'
  },
  warrior: {
    title: 'Warrior',
    icon: '⚔️',
    description: 'Champions who lead and conquer',
    codenames: ['Titan', 'Vanguard', 'Apex', 'Phoenix', 'Sentinel', 'Blaze'],
    skills: ['Determination', 'Leadership', 'Courage', 'Resilience'],
    quote: 'You face challenges with unwavering strength'
  },
  explorer: {
    title: 'Explorer',
    icon: '🌍',
    description: 'Adventurers who discover and venture',
    codenames: ['Voyager', 'Atlas', 'Pioneer', 'Ranger', 'Nomad', 'Pathfinder'],
    skills: ['Curiosity', 'Adaptability', 'Discovery', 'Resourcefulness'],
    quote: 'You chart unknown territories'
  }
};
