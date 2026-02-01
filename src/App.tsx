import { useState } from 'react';
import CharacterSelection from './components/CharacterSelection';
import PersonaReveal from './components/PersonaReveal';
import { CharacterType, Persona } from './types';
import { generatePersona } from './utils/personaGenerator';

function App() {
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterType | null>(null);
  const [persona, setPersona] = useState<Persona | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleCharacterSelect = (type: CharacterType) => {
    setIsTransitioning(true);
    setSelectedCharacter(type);

    setTimeout(() => {
      const newPersona = generatePersona(type);
      setPersona(newPersona);
      setIsTransitioning(false);
    }, 800);
  };

  const handleReset = () => {
    setIsTransitioning(true);

    setTimeout(() => {
      setSelectedCharacter(null);
      setPersona(null);
      setIsTransitioning(false);
    }, 500);
  };

  if (isTransitioning) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center overflow-hidden relative scan-line-overlay">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-black to-gray-950"></div>

        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <div className="absolute top-1/4 -left-48 w-96 h-96 bg-neon-blue rounded-full filter blur-3xl opacity-20 animate-float"></div>
          <div className="absolute -bottom-32 right-1/4 w-96 h-96 bg-neon-cyan rounded-full filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="relative z-10 space-y-12 text-center">
          <div className="relative w-32 h-32 mx-auto">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-32 h-32 border-3 border-neon-cyan/30 border-t-neon-cyan rounded-full animate-spin"></div>
            </div>

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 border-3 border-neon-blue/30 border-t-neon-blue rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1s' }}></div>
            </div>

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 border-2 border-neon-magenta/50 border-t-neon-magenta rounded-full animate-spin" style={{ animationDuration: '1.5s' }}></div>
            </div>

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 bg-gradient-to-br from-neon-cyan to-neon-blue rounded-full animate-pulse-neon"></div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="h-8 flex items-center justify-center">
              <div className="text-xl font-bold neon-border-cyan px-6 py-2 glass rounded-lg">
                <span className="glow-text-cyan">SCANNING</span>
              </div>
            </div>

            <div className="flex gap-2 justify-center">
              <div className="w-2 h-2 bg-neon-cyan rounded-full animate-pulse-neon"></div>
              <div className="w-2 h-2 bg-neon-blue rounded-full animate-pulse-neon" style={{ animationDelay: '0.3s' }}></div>
              <div className="w-2 h-2 bg-neon-magenta rounded-full animate-pulse-neon" style={{ animationDelay: '0.6s' }}></div>
            </div>

            <p className="text-gray-400 text-sm uppercase tracking-widest">Initializing Neural Analysis</p>
          </div>

          <div className="space-y-3 text-xs text-gray-500 font-mono">
            <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <span className="text-neon-cyan">→</span> System initialization...
            </div>
            <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <span className="text-neon-blue">→</span> Quantum processors online
            </div>
            <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <span className="text-neon-magenta">→</span> Neural network activated
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (persona && selectedCharacter) {
    return <PersonaReveal persona={persona} onReset={handleReset} />;
  }

  return <CharacterSelection onSelect={handleCharacterSelect} />;
}

export default App;
