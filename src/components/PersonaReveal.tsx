import { useEffect, useState } from 'react';
import { RotateCcw, Zap, Target, TrendingUp, Lock } from 'lucide-react';
import { Persona, CharacterType } from '../types';
import { themes, characterData } from '../data';

interface Props {
  persona: Persona;
  onReset: () => void;
}

const gridPatternMap = {
  creator: 'grid-pattern',
  thinker: 'grid-pattern-blue',
  warrior: 'grid-pattern-magenta',
  explorer: 'grid-pattern-green'
};

export default function PersonaReveal({ persona, onReset }: Props) {
  const [showContent, setShowContent] = useState(false);
  const [energyProgress, setEnergyProgress] = useState(0);
  const theme = themes[persona.type];
  const data = characterData[persona.type];

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (showContent) {
      const duration = 2000;
      const steps = 60;
      const increment = persona.energy / steps;
      let current = 0;

      const interval = setInterval(() => {
        current += increment;
        if (current >= persona.energy) {
          setEnergyProgress(persona.energy);
          clearInterval(interval);
        } else {
          setEnergyProgress(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(interval);
    }
  }, [showContent, persona.energy]);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-8 overflow-hidden relative scan-line-overlay"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='30' height='30' viewBox='0 0 30 30' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h30v30H0z' fill='%23000000'/%3E%3Cpath d='M0 0h30v1H0z' stroke='${encodeURIComponent(theme.primary.slice(1))}' stroke-width='0.5' opacity='0.05'/%3E%3Cpath d='M0 0v30h1V0z' stroke='${encodeURIComponent(theme.primary.slice(1))}' stroke-width='0.5' opacity='0.05'/%3E%3C/svg%3E")`,
        backgroundSize: '30px 30px'
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-black to-gray-950"></div>

      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="absolute top-1/4 -left-48 w-96 h-96 rounded-full filter blur-3xl opacity-20 animate-float"
          style={{ backgroundColor: theme.primary }}
        ></div>
        <div className="absolute -bottom-32 right-1/4 w-96 h-96 rounded-full filter blur-3xl opacity-20 animate-float"
          style={{ backgroundColor: theme.secondary, animationDelay: '2s' }}
        ></div>
      </div>

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-20 h-20 border-2 opacity-30" style={{ borderColor: theme.primary }}>
          <div className="w-2 h-2 border-l-2 border-t-2" style={{ borderColor: theme.primary }}></div>
        </div>
        <div className="absolute bottom-10 right-10 w-20 h-20 border-2 opacity-30" style={{ borderColor: theme.primary }}>
          <div className="absolute bottom-0 right-0 w-2 h-2 border-r-2 border-b-2" style={{ borderColor: theme.primary }}></div>
        </div>
      </div>

      <div className="relative z-10 max-w-5xl w-full">
        <button
          onClick={onReset}
          className="absolute top-0 right-0 p-4 group micro-interaction z-20"
        >
          <div className="relative">
            <RotateCcw className="w-6 h-6 transition-all duration-500 group-hover:text-white"
              style={{ color: theme.primary }}
            />
            <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border opacity-0 group-hover:opacity-100 transition-all duration-300 -m-1"
              style={{ borderColor: theme.primary }}
            ></div>
          </div>
        </button>

        {showContent && (
          <div className="space-y-16">
            <div className="text-center space-y-6 animate-slide-down">
              <div className="inline-block relative">
                <div className="absolute -inset-8 opacity-50 blur-lg animate-pulse-neon"
                  style={{
                    background: `radial-gradient(circle, ${theme.primary}, transparent)`,
                  }}
                ></div>
                <div className="relative text-7xl animate-float" style={{ animationDuration: '4s' }}>
                  {data.icon}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-center gap-3">
                  <div className="h-px w-12 opacity-50" style={{ backgroundColor: theme.primary }}></div>
                  <span className="text-xs uppercase tracking-widest" style={{ color: theme.primary }}>Persona Identified</span>
                  <div className="h-px w-12 opacity-50" style={{ backgroundColor: theme.primary }}></div>
                </div>

                <h1 className="text-8xl font-bold tracking-tighter relative"
                  style={{
                    background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary}, ${theme.accent})`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    textShadow: `0 0 30px ${theme.primary}40`,
                    filter: `drop-shadow(0 0 20px ${theme.primary}60)`
                  }}
                >
                  {persona.codename}
                </h1>

                <p className="text-gray-400 text-lg italic max-w-2xl mx-auto border-l border-r border-opacity-20"
                  style={{ borderColor: theme.primary }}
                >
                  "{data.quote}"
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              {[
                { icon: Zap, label: 'Energy Level', value: `${energyProgress}%`, color: theme.primary },
                { icon: Target, label: 'Type', value: data.title, color: theme.secondary },
                { icon: TrendingUp, label: 'Status', value: 'ACTIVE', color: theme.accent }
              ].map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div key={i} className="group glass rounded-xl p-8 border-2 overflow-hidden micro-interaction hover:scale-105 transform transition-all duration-500"
                    style={{
                      borderColor: stat.color,
                      boxShadow: `0 0 20px ${stat.color}30, inset 0 0 20px ${stat.color}10`
                    }}
                  >
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl pointer-events-none"
                      style={{
                        background: `linear-gradient(135deg, ${stat.color}10 0%, ${stat.color}05 100%)`,
                      }}
                    ></div>

                    <div className="relative space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg flex items-center justify-center border border-opacity-50 group-hover:scale-110 transition-transform duration-300"
                          style={{
                            borderColor: stat.color,
                            background: `linear-gradient(135deg, ${stat.color}20 0%, ${stat.color}05 100%)`,
                            boxShadow: `inset 0 0 10px ${stat.color}20`
                          }}
                        >
                          <Icon className="w-6 h-6" style={{ color: stat.color }} />
                        </div>
                        <span className="text-xs uppercase tracking-widest text-gray-400">{stat.label}</span>
                      </div>

                      {stat.label === 'Energy Level' ? (
                        <div className="space-y-2">
                          <div className="relative h-2 rounded-full overflow-hidden border border-opacity-30"
                            style={{ borderColor: stat.color, backgroundColor: `${stat.color}10` }}
                          >
                            <div className="absolute top-0 left-0 h-full rounded-full transition-all duration-1000"
                              style={{
                                width: `${energyProgress}%`,
                                background: `linear-gradient(90deg, ${stat.color}, ${stat.color}80)`,
                                boxShadow: `0 0 15px ${stat.color}80`,
                                filter: `drop-shadow(0 0 3px ${stat.color}60)`
                              }}
                            ></div>
                          </div>
                          <div className="text-3xl font-bold font-mono" style={{ color: stat.color }}>{energyProgress}%</div>
                        </div>
                      ) : (
                        <div className="text-3xl font-bold uppercase tracking-wide" style={{ color: stat.color }}>{stat.value}</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px flex-1 opacity-30" style={{ backgroundColor: theme.primary }}></div>
                <h2 className="text-2xl font-bold uppercase tracking-widest flex items-center gap-3"
                  style={{ color: theme.primary }}
                >
                  <Lock className="w-5 h-5" />
                  Core Abilities
                </h2>
                <div className="h-px flex-1 opacity-30" style={{ backgroundColor: theme.primary }}></div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {persona.skills.map((skill, index) => (
                  <div
                    key={skill}
                    className="group glass rounded-xl p-6 border-2 overflow-hidden micro-interaction hover:scale-105 transform transition-all duration-500 cursor-pointer"
                    style={{
                      borderColor: theme.primary,
                      boxShadow: `0 0 15px ${theme.primary}20, inset 0 0 15px ${theme.primary}05`,
                      animation: `skill-appear 0.6s ease-out ${0.8 + index * 0.1}s backwards`
                    }}
                  >
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl pointer-events-none"
                      style={{
                        background: `linear-gradient(135deg, ${theme.primary}15 0%, ${theme.primary}05 100%)`,
                      }}
                    ></div>

                    <div className="relative flex items-center justify-between">
                      <span className="text-lg font-semibold uppercase tracking-wide group-hover:translate-x-2 transition-transform duration-300"
                        style={{ color: theme.primary }}
                      >
                        {skill}
                      </span>
                      <div className="flex gap-1">
                        {[...Array(3)].map((_, i) => (
                          <div
                            key={i}
                            className="w-2 h-8 rounded-full transition-all duration-300 group-hover:h-10"
                            style={{
                              backgroundColor: i < 2 ? theme.primary : `${theme.primary}40`,
                              boxShadow: i < 2 ? `0 0 8px ${theme.primary}80` : 'none'
                            }}
                          ></div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center animate-fade-in-up pt-8 border-t border-opacity-20"
              style={{ borderColor: theme.primary }}
            >
              <p className="text-gray-500 text-sm uppercase tracking-widest">
                {persona.description} • System Locked • Neural Integration Complete
              </p>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translateY(-50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes skill-appear {
          from {
            opacity: 0;
            transform: translateX(-20px) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }

        .animate-slide-down {
          animation: slide-down 0.8s ease-out;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out;
          animation-fill-mode: backwards;
        }
      `}</style>
    </div>
  );
}
