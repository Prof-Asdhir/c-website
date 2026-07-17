import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Network, RefreshCw, HelpCircle, Code, ShieldCheck, Box, ChevronRight, Share2, Sparkles } from 'lucide-react';

export default function Unit5Visualizer() {
  const [activeTab, setActiveTab] = useState<'paradigm' | 'inheritance'>('paradigm');
  
  // Inheritance Selector
  const [inheritanceType, setInheritanceType] = useState<'single' | 'multiple' | 'multilevel'>('single');

  return (
    <div id="unit-5-root" className="space-y-6">
      
      {/* Header Panel */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-oat-border">
        <h3 className="font-display text-2xl font-bold text-charcoal-dark flex items-center gap-2">
          <Network className="text-sage w-6 h-6" />
          Unit 5 Interactive Visualizer: Paradigm Shift to OOP & Inheritance Trees
        </h3>
        <p className="text-charcoal/90 mt-2 max-w-3xl text-sm leading-relaxed">
          Embark on the structural evolution from procedural sequences to Object-Oriented Programming (OOP) paradigms in C++. 
          Explore abstract capsules, constructors, and cascading inheritance structures.
        </p>

        {/* Tab Selector */}
        <div className="flex gap-2 mt-4 p-1 bg-oat rounded-xl max-w-md">
          <button
            id="tab-paradigm"
            onClick={() => setActiveTab('paradigm')}
            className={`flex-1 text-center py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'paradigm' ? 'bg-white text-charcoal-dark shadow-sm' : 'text-charcoal/70 hover:text-charcoal-dark'
            }`}
          >
            Procedural vs. OOP Paradigm
          </button>
          <button
            id="tab-inheritance"
            onClick={() => setActiveTab('inheritance')}
            className={`flex-1 text-center py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'inheritance' ? 'bg-white text-charcoal-dark shadow-sm' : 'text-charcoal/70 hover:text-charcoal-dark'
            }`}
          >
            Inheritance Trees visualizer
          </button>
        </div>
      </div>

      {activeTab === 'paradigm' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Card 1: Procedural C style */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-oat-border flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] uppercase font-bold text-charcoal/40 font-mono tracking-wider">C Paradigm</span>
                <span className="bg-clay/10 text-clay text-[10px] font-bold px-2.5 py-1 rounded">Procedural (Separated)</span>
              </div>
              
              <h4 className="font-display text-base font-bold text-charcoal-dark">Procedural Architecture</h4>
              <p className="text-charcoal/80 text-xs mt-1 leading-relaxed">
                Functions act on separate, global or pass-by-pointer structural variables. Data floats naked without boundaries, 
                and can be mutated by any function across the program, violating safety logic.
              </p>

              {/* Graphical Procedural Flows */}
              <div className="border border-dashed border-oat-border rounded-2xl p-4 bg-cream my-6 space-y-4">
                
                {/* Naked Struct */}
                <div className="p-3 bg-[#252321] border border-oat-border/10 rounded-xl shadow-sm">
                  <span className="text-[10px] font-mono font-bold text-[#E6DED5]/40 block">Naked Structure Block</span>
                  <div className="font-mono text-xs font-bold text-[#E6DED5] mt-1">struct BankAccount &#123;</div>
                  <div className="font-mono text-xs text-[#E6DED5]/75 pl-4">double balance = 500.00;</div>
                  <div className="font-mono text-xs text-[#E6DED5]">&#125;;</div>
                </div>

                <div className="flex justify-center text-clay">
                  <span className="text-[10px] font-mono tracking-wider uppercase font-semibold">Passed into loose function:</span>
                </div>

                {/* Loose Function */}
                <div className="p-3 bg-clay/5 border border-clay/20 rounded-xl">
                  <span className="text-[10px] font-mono font-bold text-clay block">External Standalone function</span>
                  <div className="font-mono text-xs text-clay font-bold mt-1">void withdraw(struct BankAccount* acc, double amt)</div>
                  <div className="font-mono text-xs text-charcoal/85 pl-4 mt-0.5">acc-&gt;balance -= amt;</div>
                </div>

              </div>
            </div>

            <div className="p-3 bg-clay/10 text-clay font-medium rounded-2xl border border-clay/20 text-xs flex gap-2">
              <HelpCircle className="w-4 h-4 shrink-0 mt-0.5 text-clay" />
              <span><strong>Design Risk:</strong> There is no security. Any function in the codebase can access <code>acc-&gt;balance</code> directly and change it without checking limits!</span>
            </div>
          </div>

          {/* Card 2: OOP C++ Encapsulated block */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-oat-border flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] uppercase font-bold text-charcoal/40 font-mono tracking-wider">C++ Paradigm</span>
                <span className="bg-sage/15 text-sage-dark text-[10px] font-bold px-2.5 py-1 rounded">OOP (Encapsulated Capsule)</span>
              </div>
              
              <h4 className="font-display text-base font-bold text-charcoal-dark flex items-center gap-1.5">
                Encapsulated Object Container
              </h4>
              <p className="text-charcoal/80 text-xs mt-1 leading-relaxed">
                Data (attributes) and Functions (methods) are bound together inside a single cohesive structure called a **Class**. 
                Access specifiers guarantee strict data hiding.
              </p>

              {/* Graphical OOP Capsule */}
              <div className="border border-dashed border-sage/20 rounded-2xl p-4 bg-sage/5 my-6 space-y-4 relative">
                <span className="absolute -top-2.5 right-4 bg-sage text-white text-[9px] px-1.5 py-0.5 rounded-full uppercase font-mono font-bold shadow-sm">
                  Class Capsule Boundary
                </span>

                {/* Class capsule wrapper */}
                <div className="p-3.5 bg-white border-2 border-sage rounded-2xl shadow-md">
                  <span className="font-mono text-xs font-bold text-charcoal-dark">class BankAccount &#123;</span>
                  
                  {/* Private Scope */}
                  <div className="mt-2 pl-3 border-l-2 border-clay">
                    <span className="text-[9px] font-mono uppercase font-bold text-clay block">private: (Data Hiding)</span>
                    <div className="font-mono text-xs text-charcoal-dark font-bold">double balance; <span className="text-[10px] text-charcoal/40 font-normal">// Protected!</span></div>
                  </div>

                  {/* Public Scope */}
                  <div className="mt-3 pl-3 border-l-2 border-sage">
                    <span className="text-[9px] font-mono uppercase font-bold text-sage block">public: (Methods Interface)</span>
                    <div className="font-mono text-xs text-charcoal-dark">void withdraw(double amt) &#123;</div>
                    <div className="font-mono text-[11px] text-charcoal/65 pl-4">if (amt &lt;= balance) balance -= amt;</div>
                    <div className="font-mono text-xs text-charcoal-dark">&#125;</div>
                  </div>

                  <div className="font-mono text-xs font-bold text-charcoal-dark mt-2">&#125;;</div>
                </div>

              </div>
            </div>

            <div className="p-3 bg-sage/10 text-sage-dark rounded-2xl border border-sage/20 text-xs flex gap-2">
              <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-sage" />
              <span><strong>Design Advantage:</strong> Direct external alterations of <code>balance</code> are blocked. Balance is ONLY adjusted via the authorized public method <code>withdraw()</code>.</span>
            </div>
          </div>

        </div>
      )}

      {activeTab === 'inheritance' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Controls selector */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white p-5 rounded-3xl shadow-sm border border-oat-border space-y-4">
              <h4 className="font-display text-base font-bold text-charcoal-dark">Types of Inheritance</h4>
              <p className="text-[#4A3E3D]/80 text-xs leading-relaxed">
                Inheritance lets classes acquire properties (data) and behaviors (methods) from pre-existing base classes, 
                eliminating redundant code.
              </p>

              <div className="space-y-2">
                <button
                  id="btn-inh-single"
                  onClick={() => setInheritanceType('single')}
                  className={`w-full text-left p-3 rounded-xl border text-xs font-semibold font-mono flex justify-between items-center transition-all ${
                    inheritanceType === 'single' ? 'bg-sage/15 border-sage/30 text-sage-dark font-black' : 'bg-oat border-oat-border text-charcoal/80 hover:bg-oat-border'
                  }`}
                >
                  <span>Single Inheritance</span>
                  <ChevronRight className="w-4 h-4 text-charcoal/40" />
                </button>

                <button
                  id="btn-inh-multilevel"
                  onClick={() => setInheritanceType('multilevel')}
                  className={`w-full text-left p-3 rounded-xl border text-xs font-semibold font-mono flex justify-between items-center transition-all ${
                    inheritanceType === 'multilevel' ? 'bg-sage/15 border-sage/30 text-sage-dark font-black' : 'bg-oat border-oat-border text-charcoal/80 hover:bg-oat-border'
                  }`}
                >
                  <span>Multilevel Inheritance</span>
                  <ChevronRight className="w-4 h-4 text-charcoal/40" />
                </button>

                <button
                  id="btn-inh-multiple"
                  onClick={() => setInheritanceType('multiple')}
                  className={`w-full text-left p-3 rounded-xl border text-xs font-semibold font-mono flex justify-between items-center transition-all ${
                    inheritanceType === 'multiple' ? 'bg-sage/15 border-sage/30 text-sage-dark font-black' : 'bg-oat border-oat-border text-charcoal/80 hover:bg-oat-border'
                  }`}
                >
                  <span>Multiple Inheritance</span>
                  <ChevronRight className="w-4 h-4 text-charcoal/40" />
                </button>
              </div>
            </div>

            {/* Micro C++ Info box */}
            <div className="bg-[#252321] text-[#E6DED5]/80 p-5 rounded-3xl font-mono text-[11px] leading-relaxed border border-oat-border/10">
              <span className="text-charcoal/40 block mb-1">// C++ Syntax Preview</span>
              {inheritanceType === 'single' && (
                <code>{`class Car : public Vehicle {
    // Car inherits all Vehicle elements
};`}</code>
              )}
              {inheritanceType === 'multilevel' && (
                <code>{`class SmartPhone : public Phone {
    // Phone inherits Device elements
    // SmartPhone inherits both!
};`}</code>
              )}
              {inheritanceType === 'multiple' && (
                <code>{`class Tesla : public Electric, public Machine {
    // Multiple base classes csv list
};`}</code>
              )}
            </div>
          </div>

          {/* Graphical Hierarchy Tree */}
          <div className="lg:col-span-8 bg-white p-6 rounded-3xl shadow-sm border border-oat-border flex flex-col justify-between min-h-[380px]">
            <div>
              <div className="flex justify-between items-center mb-6">
                <h4 className="font-display text-sm font-bold text-charcoal-dark">Cascading Inheritance Node Layout</h4>
                <span className="text-[10px] bg-oat px-2 py-0.5 rounded text-charcoal/60 font-mono">Visual Tree Map</span>
              </div>

              {/* SINGLE INHERITANCE VIEW */}
              {inheritanceType === 'single' && (
                <div className="flex flex-col items-center py-6">
                  {/* Parent */}
                  <div className="w-full max-w-xs bg-oat border-2 border-oat-border rounded-2xl p-3 text-center">
                    <span className="text-[9px] font-mono uppercase bg-cream text-charcoal/70 px-2 py-0.5 rounded font-bold border border-oat-border">Base Class (Vehicle)</span>
                    <h5 className="font-bold text-sm text-charcoal-dark mt-1">Properties: <code>speed, fuel</code></h5>
                  </div>
                  
                  {/* Cascading arrow */}
                  <div className="h-8 w-0.5 bg-sage my-2 relative">
                    <div className="absolute bottom-0 -left-1 border-t-4 border-t-sage border-x-4 border-x-transparent"></div>
                  </div>

                  {/* Derived */}
                  <div className="w-full max-w-xs bg-sage/10 border-2 border-sage rounded-2xl p-3 text-center shadow-sm">
                    <span className="text-[9px] font-mono uppercase bg-sage/25 text-sage-dark px-2 py-0.5 rounded font-bold">Derived Class (Car)</span>
                    <h5 className="font-bold text-sm text-charcoal-dark mt-1">Acquires: <code>speed, fuel</code></h5>
                    <span className="text-[10px] text-sage-dark font-semibold block mt-1">+ Custom field: <code>doorsCount</code></span>
                  </div>
                </div>
              )}

              {/* MULTILEVEL INHERITANCE VIEW */}
              {inheritanceType === 'multilevel' && (
                <div className="flex flex-col items-center py-2">
                  {/* Grandparent */}
                  <div className="w-full max-w-xs bg-cream border-2 border-oat-border rounded-2xl p-3 text-center scale-95 opacity-80">
                    <span className="text-[9px] font-mono uppercase bg-oat text-charcoal/65 px-2 py-0.5 rounded font-bold">Grandparent Base (Device)</span>
                    <h5 className="font-semibold text-xs text-charcoal-dark mt-1">Properties: <code>powerState</code></h5>
                  </div>

                  {/* arrow 1 */}
                  <div className="h-6 w-0.5 bg-oat-border my-1"></div>

                  {/* Parent */}
                  <div className="w-full max-w-xs bg-oat border-2 border-oat-border rounded-2xl p-3 text-center">
                    <span className="text-[9px] font-mono uppercase bg-cream text-charcoal/70 px-2 py-0.5 rounded font-bold border border-oat-border">Parent Base (Phone)</span>
                    <h5 className="font-semibold text-xs text-charcoal-dark mt-1">Acquires: <code>powerState</code></h5>
                    <span className="text-[9px] text-[#4A3E3D]/70 block">+ Custom field: <code>phoneNumber</code></span>
                  </div>

                  {/* arrow 2 */}
                  <div className="h-6 w-0.5 bg-sage my-1 relative">
                    <div className="absolute bottom-0 -left-1 border-t-4 border-t-sage border-x-4 border-x-transparent"></div>
                  </div>

                  {/* Child */}
                  <div className="w-full max-w-xs bg-sage/10 border-2 border-sage rounded-2xl p-3 text-center shadow-sm">
                    <span className="text-[9px] font-mono uppercase bg-sage/25 text-sage-dark px-2 py-0.5 rounded font-bold">Derived Class (SmartPhone)</span>
                    <h5 className="font-bold text-sm text-charcoal-dark mt-1">Acquires: <code>powerState, phoneNumber</code></h5>
                    <span className="text-[10px] text-sage-dark font-semibold block mt-1">+ Custom fields: <code>cameraMegaPixels, OS</code></span>
                  </div>
                </div>
              )}

              {/* MULTIPLE INHERITANCE VIEW */}
              {inheritanceType === 'multiple' && (
                <div className="flex flex-col items-center py-4">
                  
                  {/* Two base blocks on top */}
                  <div className="grid grid-cols-2 gap-4 w-full">
                    <div className="bg-oat border-2 border-oat-border rounded-2xl p-3 text-center">
                      <span className="text-[9px] font-mono uppercase bg-cream text-charcoal/70 px-2 py-0.5 rounded font-bold border border-oat-border">Base 1 (Electric)</span>
                      <h5 className="font-semibold text-xs text-charcoal-dark mt-1">Properties: <code>batteryCapacity</code></h5>
                    </div>
                    <div className="bg-oat border-2 border-oat-border rounded-2xl p-3 text-center">
                      <span className="text-[9px] font-mono uppercase bg-cream text-charcoal/70 px-2 py-0.5 rounded font-bold border border-oat-border">Base 2 (Machine)</span>
                      <h5 className="font-semibold text-xs text-charcoal-dark mt-1">Properties: <code>horsepower</code></h5>
                    </div>
                  </div>

                  {/* Diagonal joining arrows */}
                  <div className="flex justify-between w-1/2 h-8 my-2 relative">
                    <div className="w-0.5 bg-sage/50 rotate-12 h-full"></div>
                    <div className="w-0.5 bg-sage/50 -rotate-12 h-full"></div>
                  </div>

                  {/* Single derived on bottom */}
                  <div className="w-full max-w-xs bg-sage/10 border-2 border-sage rounded-2xl p-3 text-center shadow-sm mt-1">
                    <span className="text-[9px] font-mono uppercase bg-sage/25 text-sage-dark px-2 py-0.5 rounded font-bold">Derived Class (Tesla)</span>
                    <h5 className="font-bold text-sm text-charcoal-dark mt-1">Acquires: <code>batteryCapacity, horsepower</code></h5>
                    <span className="text-[10px] text-sage-dark font-semibold block mt-1">+ Custom field: <code>autoPilotModel</code></span>
                  </div>
                </div>
              )}
            </div>

            <p className="text-[10px] text-charcoal/50 italic text-center mt-4">
              C++ supports Multiple Inheritance natively, whereas languages like Java or C# do not allow it due to potential duplicate-naming collisions (the Diamond Problem).
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
