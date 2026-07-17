import React, { useState } from 'react';
import { UNITS } from './data/curriculum';
import Sidebar from './components/Sidebar';
import Unit1Visualizer from './components/Unit1Visualizer';
import Unit2Visualizer from './components/Unit2Visualizer';
import Unit3Visualizer from './components/Unit3Visualizer';
import Unit4Visualizer from './components/Unit4Visualizer';
import Unit5Visualizer from './components/Unit5Visualizer';
import { BookOpen, GraduationCap, Clock, CheckCircle2, ChevronRight, HelpCircle, Code, Award, Sparkles } from 'lucide-react';

export default function App() {
  const [activeUnitId, setActiveUnitId] = useState<string | null>(null);
  
  // Progress tracker
  const [completedUnits, setCompletedUnits] = useState<string[]>(["unit1"]); // Start with unit1 checked by default

  const handleToggleComplete = (unitId: string) => {
    setCompletedUnits(prev =>
      prev.includes(unitId) ? prev.filter(id => id !== unitId) : [...prev, unitId]
    );
  };

  const getActiveUnit = () => {
    return UNITS.find(u => u.id === activeUnitId) || null;
  };

  const activeUnit = getActiveUnit();

  // Calculate stats
  const totalHours = UNITS.reduce((acc, u) => acc + u.hours, 0);
  const completedHours = UNITS
    .filter(u => completedUnits.includes(u.id))
    .reduce((acc, u) => acc + u.hours, 0);

  const percentComplete = Math.round((completedHours / totalHours) * 100);

  return (
    <div className="min-h-screen bg-cream flex flex-col lg:flex-row font-sans">
      
      {/* Sidebar navigation */}
      <Sidebar
        units={UNITS}
        activeUnitId={activeUnitId}
        onSelectUnit={setActiveUnitId}
        completedUnits={completedUnits}
      />

      {/* Main content container */}
      <main className="flex-1 overflow-y-auto px-4 py-8 md:px-8 lg:px-12 max-w-7xl mx-auto w-full text-charcoal">
        
        {activeUnitId === null ? (
          /* DASHBOARD VIEW */
          <div id="dashboard-root" className="space-y-8 animate-fade-in">
            
            {/* Greeting Hero Header */}
            <div className="bg-gradient-to-r from-sage-dark to-sage text-white rounded-3xl p-8 relative overflow-hidden shadow-md border border-sage/20">
              <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl -mr-20 -mt-20"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-clay/5 rounded-full blur-2xl -ml-20 -mb-20"></div>

              <div className="relative z-10 max-w-3xl">
                <span className="bg-white/10 text-oat text-[10px] font-mono font-bold tracking-widest px-3 py-1.5 rounded-full uppercase border border-white/20">
                  Interactive C & C++ Syllabus & Memory Visualizer
                </span>
                
                <h2 className="font-display text-3xl md:text-4xl font-bold text-white mt-4 tracking-tight leading-tight">
                  Visualize execution, master memory.
                </h2>
                
                <p className="text-oat/90 text-sm md:text-base leading-relaxed mt-3 max-w-2xl font-sans">
                  An advanced web-based tutorial system mapping the complete college syllabus for C and C++ programming. 
                  Say goodbye to abstract assumptions—watch pointers shift address boxes, trace stack activation frames, 
                  and align structs in real-time.
                </p>

                {/* Progress banner */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-6 border-t border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-white/15 rounded-xl text-oat">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] text-oat/70 font-mono block uppercase">Total Curriculum</span>
                      <span className="text-sm font-bold text-white font-mono">{totalHours} Contact Hours</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-white/15 rounded-xl text-oat">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] text-oat/70 font-mono block uppercase">Your Progress</span>
                      <span className="text-sm font-bold text-white font-mono">{completedHours} Hours Completed</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-full bg-white/10 h-2.5 rounded-full overflow-hidden self-center border border-white/5">
                      <div
                        className="bg-clay h-full transition-all duration-500"
                        style={{ width: `${percentComplete}%` }}
                      ></div>
                    </div>
                    <span className="text-xs font-mono font-bold text-oat self-center">{percentComplete}%</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Curriculum syllabus blocks */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <h3 className="font-display text-2xl font-bold text-charcoal-dark">
                  Curriculum Syllabus Overview (5 modules)
                </h3>
                <span className="text-xs text-charcoal/60">Select any module in the navigation sidebar or click below</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {UNITS.map(unit => {
                  const isDone = completedUnits.includes(unit.id);
                  return (
                    <div
                      key={unit.id}
                      onClick={() => setActiveUnitId(unit.id)}
                      className="bg-white p-5 rounded-3xl shadow-sm border border-oat-border hover:border-sage hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-mono font-bold text-sage uppercase">Unit {unit.number}</span>
                          <span className="text-[10px] font-mono font-semibold bg-oat text-sage-dark px-2 py-0.5 rounded-lg">
                            {unit.hours} Hours
                          </span>
                        </div>

                        <h4 className="font-display font-bold text-charcoal-dark text-base mt-2 line-clamp-1">
                          {unit.title}
                        </h4>
                        
                        <p className="text-[11px] text-charcoal/85 mt-1 line-clamp-3 leading-relaxed">
                          {unit.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-oat-border flex justify-between items-center">
                        <button
                          id={`complete-toggle-${unit.id}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleComplete(unit.id);
                          }}
                          className={`text-[10px] font-mono font-bold flex items-center gap-1 px-2.5 py-1 rounded-lg transition-all ${
                            isDone 
                              ? 'bg-sage/10 text-sage hover:bg-rose-50 hover:text-rose-700' 
                              : 'bg-oat text-charcoal/70 hover:bg-oat-border'
                          }`}
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          <span>{isDone ? 'Completed' : 'Mark Complete'}</span>
                        </button>

                        <span className="text-sage font-bold text-[10px] flex items-center gap-0.5">
                          Open Lab <ChevronRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick C/C++ Concepts Cheat Sheet */}
            <div className="bg-oat/30 p-6 rounded-3xl border border-oat-border">
              <h3 className="font-display text-lg font-bold text-sage-dark mb-4 flex items-center gap-1.5">
                <HelpCircle className="text-sage w-5 h-5" />
                C/C++ Essential Conceptual Guidelines
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-charcoal leading-relaxed">
                <div className="space-y-2">
                  <h4 className="font-bold text-charcoal-dark">What is a Segmentation Fault (SegFault)?</h4>
                  <p>
                    A SegFault occurs when your code attempts to access memory addresses it has no privilege to touch. 
                    Examples include dereferencing a <strong className="text-sage-dark font-semibold">NULL pointer</strong>, accessing indices outside array boundaries, or reading a variable after it has been <strong className="text-sage-dark font-semibold">free()'d</strong>.
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-charcoal-dark">Why are pointers crucial in C?</h4>
                  <p>
                    By default, C is pass-by-value, creating expensive copies of structures when sending data to functions. 
                    Pointers let functions read or write to original variables directly using their memory address, maximizing CPU speed.
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-charcoal-dark">Struct vs. Class inside C++</h4>
                  <p>
                    In C++, both structs and classes are user-defined data structures. The only structural difference is that 
                    members of a <strong className="text-sage-dark font-semibold">struct are public by default</strong>, whereas class members default to <strong className="text-sage-dark font-semibold">private access specifiers</strong>.
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-charcoal-dark">The Power of virtual functions</h4>
                  <p>
                    When a base pointer holds a derived class object, virtual functions tell the compiler to dynamically bind 
                    functions at runtime. This provides core Polymorphic behaviors like method overriding.
                  </p>
                </div>
              </div>
            </div>

          </div>
        ) : (
          /* LAB VISUALIZER VIEW */
          <div className="space-y-6">
            
            {/* Top Back navigation bar */}
            <div className="flex justify-between items-center">
              <button
                id="btn-back-dashboard"
                onClick={() => setActiveUnitId(null)}
                className="text-xs font-semibold text-charcoal/80 hover:text-sage-dark flex items-center gap-1 transition-all"
              >
                ← Back to Syllabus Dashboard
              </button>

              <button
                id="btn-mark-unit-done"
                onClick={() => handleToggleComplete(activeUnitId)}
                className={`text-xs font-semibold py-1.5 px-3.5 rounded-xl border transition-all flex items-center gap-1.5 ${
                  completedUnits.includes(activeUnitId)
                    ? 'bg-sage border-sage text-white font-bold shadow-md shadow-sage/10'
                    : 'bg-white border-oat-border text-charcoal hover:bg-oat shadow-sm'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{completedUnits.includes(activeUnitId) ? 'Unit Completed' : 'Mark Unit Complete'}</span>
              </button>
            </div>

            {/* Embedded Active Visualizer */}
            <div className="animate-fade-in">
              {activeUnitId === 'unit1' && <Unit1Visualizer />}
              {activeUnitId === 'unit2' && <Unit2Visualizer />}
              {activeUnitId === 'unit3' && <Unit3Visualizer />}
              {activeUnitId === 'unit4' && <Unit4Visualizer />}
              {activeUnitId === 'unit5' && <Unit5Visualizer />}
            </div>

          </div>
        )}

      </main>
    </div>
  );
}
