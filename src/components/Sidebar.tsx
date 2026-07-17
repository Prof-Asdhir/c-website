import React from 'react';
import { BookOpen, CheckCircle, Clock, GraduationCap, Code, ArrowRight, Shield } from 'lucide-react';
import { Unit } from '../types';

interface SidebarProps {
  units: Unit[];
  activeUnitId: string | null;
  onSelectUnit: (id: string | null) => void;
  completedUnits: string[];
}

export default function Sidebar({ units, activeUnitId, onSelectUnit, completedUnits }: SidebarProps) {
  return (
    <aside className="w-full lg:w-80 bg-oat text-charcoal flex flex-col justify-between shrink-0 border-r border-oat-border">
      
      {/* Top Brand / Logo Header */}
      <div>
        <div className="p-6 border-b border-oat-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-sage rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-sm">
              C
            </div>
            <div>
              <h1 className="font-display text-lg font-bold text-sage-dark tracking-tight leading-tight">
                C & C++ Academy
              </h1>
              <span className="text-[10px] font-mono font-semibold tracking-wider text-charcoal/60 block uppercase mt-0.5">
                Visual Lab Platform
              </span>
            </div>
          </div>
        </div>

        {/* Home / Overview link */}
        <div className="px-4 py-4">
          <button
            id="nav-dashboard"
            onClick={() => onSelectUnit(null)}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-tight transition-all text-left ${
              activeUnitId === null
                ? 'bg-sage text-white shadow-md shadow-sage/20 font-bold'
                : 'text-charcoal/80 hover:text-charcoal-dark hover:bg-white/50'
            }`}
          >
            <BookOpen className={`w-4 h-4 ${activeUnitId === null ? 'text-white' : 'text-sage'}`} />
            <span>Syllabus Dashboard</span>
          </button>
        </div>

        {/* Units Navigation List */}
        <div className="px-4 pb-4">
          <span className="text-[10px] font-mono font-bold text-sage-dark/80 tracking-widest uppercase block mb-3 px-4">
            Curriculum Modules
          </span>

          <nav className="space-y-1.5 max-h-[380px] overflow-y-auto pr-1">
            {units.map((unit) => {
              const isActive = activeUnitId === unit.id;
              const isCompleted = completedUnits.includes(unit.id);

              return (
                <button
                  key={unit.id}
                  id={`nav-${unit.id}`}
                  onClick={() => onSelectUnit(unit.id)}
                  className={`w-full text-left p-3.5 rounded-xl transition-all border flex flex-col gap-1.5 ${
                    isActive
                      ? 'bg-sage border-sage text-white font-semibold shadow-md shadow-sage/20'
                      : 'bg-transparent border-transparent text-charcoal/85 hover:bg-white/50 hover:text-charcoal-dark'
                  }`}
                >
                  <div className="flex justify-between items-start w-full">
                    <span className={`text-[9px] font-mono font-bold tracking-wider uppercase ${isActive ? 'text-white/70' : 'text-charcoal/50'}`}>
                      Unit {unit.number}
                    </span>
                    
                    {/* Completion indicators */}
                    {isCompleted ? (
                      <CheckCircle className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-sage'}`} />
                    ) : (
                      <div className={`flex items-center gap-0.5 text-[9px] font-mono ${isActive ? 'text-white/70' : 'text-charcoal/50'}`}>
                        <Clock className="w-3 h-3" />
                        <span>{unit.hours}h</span>
                      </div>
                    )}
                  </div>

                  <h3 className={`text-xs font-semibold tracking-tight leading-tight ${isActive ? 'text-white' : 'text-charcoal-dark'}`}>
                    {unit.title}
                  </h3>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Footer Credentials */}
      <div className="p-4 border-t border-oat-border bg-white/40">
        <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/50 border border-oat-border/60">
          <Shield className="w-4 h-4 text-sage shrink-0" />
          <div className="text-[10px] font-mono text-charcoal/80 leading-tight">
            <span>Secure Static Sandbox</span>
            <span className="block text-[8px] text-charcoal/60 mt-0.5">No backend compiler required</span>
          </div>
        </div>
      </div>

    </aside>
  );
}
