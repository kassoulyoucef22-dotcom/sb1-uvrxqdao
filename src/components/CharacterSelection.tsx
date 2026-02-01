import { Sparkles, Brain, Sword, Compass } from 'lucide-react';
import { CharacterType } from '../types';
import { characterData, themes } from '../data';
import { useState } from 'react';

interface Props {
  onSelect: (type: CharacterType) => void;
}

const iconMap = {
  creator: Sparkles,
  thinker: Brain,
  warrior: Sword,
  explorer: Compass
};

const neonColors = {
  creator: 'neon-cyan',
  thinker: 'neon-blue',
  warrior: 'neon-magenta',
  explorer: 'neon-green'
};

export default function CharacterSelection({ onSelect }: Props) {
  const characters: CharacterType[] = ['creator', 'thinker', 'warrior', 'explorer'];
  const [hoveredCard, setHoveredCard] = useState<CharacterType | null>(null);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-8 overflow-hidden relative scan-line-overlay">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-black to-gray-950"></div>

      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-1 h-32 bg-gradient-to-b from-neon-cyan to-transparent opacity-30 animate-pulse" style={{ animation: 'pulse-neon 3s ease-in-out infinite' }}></div>
        <div className="absolute top-1/2 right-20 w-1 h-24 bg-gradient-to-b from-neon-blue to-transparent opacity-20 animate-pulse" style={{ animation: 'pulse-neon 4s ease-in-out infinite 1s' }}></div>
        <div className="absolute bottom-32 left-1/3 w-1 h-20 bg-gradient-to-b from-neon-magenta to-transparent opacity-20 animate-pulse" style={{ animation: 'pulse-neon 3.5s ease-in-out infinite 0.5s' }}></div>
      </div>

      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-neon-blue rounded-full filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute -bottom-32 right-1/4 w-96 h-96 bg-neon-cyan rounded-full filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 max-w-6xl w-full">
        <div className="text-center mb-20 space-y-4">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-neon-cyan opacity-50"></div>
            <span className="text-xs uppercase tracking-widest text-gray-400">Digital Identity System v2.0</span>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-neon-cyan opacity-50"></div>
          </div>

          <h1 className="text-6xl md:text-7xl font-bold mb-4 tracking-tighter animate-fade-in">
            <span className="text-white">Identify Your</span>
            <br />
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-magenta bg-clip-text text-transparent animate-hologram-shine" style={{ backgroundSize: '200% 100%' }}>
                Digital Essence
              </span>
            </span>
          </h1>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Select your persona to initialize the neural analysis system</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {characters.map((type, index) => {
            const Icon = iconMap[type];
            const data = characterData[type];
            const theme = themes[type];
            const isHovered = hoveredCard === type;

            return (
              <button
                key={type}
                onClick={() => onSelect(type)}
                onMouseEnter={() => setHoveredCard(type)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`group relative glass rounded-2xl p-8 border-2 overflow-hidden micro-interaction
                  ${isHovered ? 'scale-105' : 'scale-100'}
                  transform transition-all duration-500 ease-out`}
                style={{
                  borderColor: isHovered ? theme.primary : `rgba(0, 240, 255, 0.2)`,
                  boxShadow: isHovered ? `0 0 40px ${theme.primary}60, inset 0 0 30px ${theme.primary}20` : `0 0 20px ${theme.primary}30`,
                  animation: `slideUp 0.6s ease-out ${index * 0.1}s backwards`
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-2xl pointer-events-none"
                  style={{
                    background: `linear-gradient(135deg, ${theme.primary}10 0%, ${theme.secondary}10 100%)`
                  }}
                ></div>

                <div className="absolute top-0 left-0 w-full h-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-1 h-full opacity-30"
                      style={{
                        left: `${i * 33}%`,
                        background: `linear-gradient(180deg, transparent, ${theme.primary}, transparent)`,
                        animation: `data-flow ${2 + i * 0.5}s ease-in-out infinite`,
                        animationDelay: `${i * 0.3}s`
                      }}
                    ></div>
                  ))}
                </div>

                <div className="relative space-y-6">
                  <div className="flex justify-center">
                    <div className="relative w-20 h-20 flex items-center justify-center rounded-xl group-hover:scale-125 transition-transform duration-500"
                      style={{
                        border: `2px solid ${theme.primary}40`,
                        background: `linear-gradient(135deg, ${theme.primary}15 0%, ${theme.secondary}15 100%)`,
                        boxShadow: isHovered ? `0 0 30px ${theme.primary}80, inset 0 0 20px ${theme.primary}30` : 'none'
                      }}
                    >
                      <Icon className="w-10 h-10 transition-all duration-500"
                        style={{
                          color: theme.primary,
                          filter: isHovered ? `drop-shadow(0 0 10px ${theme.primary}80)` : 'none'
                        }}
                      />
                      {isHovered && (
                        <div className="absolute inset-0 rounded-xl"
                          style={{
                            border: `2px solid ${theme.primary}`,
                            animation: 'corner-glow 2s ease-in-out infinite'
                          }}
                        ></div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2 text-center">
                    <h3 className="text-2xl font-bold transition-colors duration-300"
                      style={{
                        color: isHovered ? theme.primary : '#ffffff',
                        textShadow: isHovered ? `0 0 10px ${theme.primary}80` : 'none'
                      }}
                    >
                      {data.title}
                    </h3>

                    <p className="text-sm transition-colors duration-300"
                      style={{
                        color: isHovered ? 'rgba(255, 255, 255, 0.9)' : 'rgba(255, 255, 255, 0.6)'
                      }}
                    >
                      {data.description}
                    </p>
                  </div>

                  <div className="pt-2 text-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:translate-y-0 translate-y-2"
                    style={{
                      color: theme.primary
                    }}
                  >
                    <span className="text-sm font-semibold uppercase tracking-wider">Initialize →</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-20 text-center text-xs text-gray-500 uppercase tracking-widest">
          <span className="inline-block animate-pulse">System Ready • Neural Analysis Online</span>
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </div>
  );
}
