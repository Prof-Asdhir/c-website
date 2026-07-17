import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Info, HelpCircle, Layers, Clipboard, Shuffle, Check } from 'lucide-react';

export default function Unit4Visualizer() {
  const [activeType, setActiveType] = useState<'struct' | 'union'>('struct');
  
  // Member edit inputs
  const [charInput, setCharInput] = useState('A');
  const [intInput, setIntInput] = useState('42');
  const [doubleInput, setDoubleInput] = useState('3.14');

  // Memory values based on state
  // In a union, setting one overrides the entire 8 bytes (largest size)
  // Let's mock the "shared memory effect"
  const [unionActiveMember, setUnionActiveMember] = useState<'char' | 'int' | 'double'>('int');

  const getStructValues = () => {
    return {
      charVal: charInput,
      intVal: intInput,
      doubleVal: doubleInput
    };
  };

  const getUnionValues = () => {
    if (unionActiveMember === 'char') {
      return {
        charVal: charInput,
        intVal: charInput.charCodeAt(0) || 0, // Mock binary collision
        doubleVal: (charInput.charCodeAt(0) * 0.05).toFixed(2)
      };
    } else if (unionActiveMember === 'int') {
      const parsed = parseInt(intInput) || 0;
      return {
        charVal: String.fromCharCode(parsed % 128) || '?',
        intVal: parsed,
        doubleVal: (parsed * 1.5).toFixed(2)
      };
    } else {
      const parsed = parseFloat(doubleInput) || 0.0;
      return {
        charVal: String.fromCharCode(Math.floor(parsed) % 128) || '?',
        intVal: Math.floor(parsed),
        doubleVal: parsed.toFixed(2)
      };
    }
  };

  const structValues = getStructValues();
  const unionValues = getUnionValues();

  return (
    <div id="unit-4-root" className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-oat-border">
        <h3 className="font-display text-2xl font-bold text-charcoal-dark flex items-center gap-2">
          <Layers className="text-sage w-6 h-6" />
          Unit 4 Interactive Visualizer: Structures vs. Unions Memory Offsets
        </h3>
        <p className="text-charcoal/90 mt-2 max-w-3xl text-sm leading-relaxed">
          While structures (<code>struct</code>) assign unique, isolated addresses to all variables, unions (<code>union</code>) 
          force variables to share a single overlapping memory segment. Observe how this affects byte size and data integrity.
        </p>

        {/* Tab Selection */}
        <div className="flex gap-2 mt-4 p-1 bg-oat rounded-xl max-w-md">
          <button
            id="tab-struct"
            onClick={() => setActiveType('struct')}
            className={`flex-1 text-center py-2 text-xs font-semibold rounded-lg transition-all ${
              activeType === 'struct' ? 'bg-white text-charcoal-dark shadow-sm' : 'text-charcoal/70 hover:text-charcoal-dark'
            }`}
          >
            Structure (struct Data)
          </button>
          <button
            id="tab-union"
            onClick={() => setActiveType('union')}
            className={`flex-1 text-center py-2 text-xs font-semibold rounded-lg transition-all ${
              activeType === 'union' ? 'bg-white text-charcoal-dark shadow-sm' : 'text-charcoal/70 hover:text-charcoal-dark'
            }`}
          >
            Union (union Data)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: C Definitions & Live Edits */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* C Code Box */}
          <div className="bg-[#252321] rounded-3xl p-5 shadow-md border border-oat-border/10 font-mono text-xs text-[#E6DED5]/80">
            <div className="flex justify-between items-center pb-2 border-b border-oat-border/10 mb-3 text-[11px] text-charcoal/40">
              <span>C DECLARATION SPECIFIER</span>
              <span className="text-clay font-bold">{activeType.toUpperCase()}</span>
            </div>
            
            {activeType === 'struct' ? (
              <pre className="space-y-1">
{`struct MyData {
    char val_char;    // Offset: +0B (1 Byte)
    // [3 Bytes compiler padding alignment]
    int val_int;      // Offset: +4B (4 Bytes)
    double val_double;// Offset: +8B (8 Bytes)
}; // Total physical size: 16 Bytes`}
              </pre>
            ) : (
              <pre className="space-y-1">
{`union MyData {
    char val_char;    // Offset: +0B (1 Byte)
    int val_int;      // Offset: +0B (4 Bytes)
    double val_double;// Offset: +0B (8 Bytes)
}; // Total physical size: 8 Bytes (Largest member)`}
              </pre>
            )}
          </div>

          {/* Value Inputs Card */}
          <div className="bg-white p-5 rounded-3xl shadow-sm border border-oat-border space-y-4">
            <h4 className="font-display text-sm font-bold text-charcoal-dark">
              {activeType === 'struct' ? "Write Isolated Struct Values" : "Simulate Shared Union Values"}
            </h4>

            <div className="space-y-3">
              {/* CHAR MEMBER */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-charcoal/50 block font-mono">
                  val_char (1 Byte)
                </label>
                <div className="flex gap-2">
                  <input
                    id="input-struct-char"
                    type="text"
                    maxLength={1}
                    value={charInput}
                    onChange={e => {
                      setCharInput(e.target.value || 'A');
                      setUnionActiveMember('char');
                    }}
                    className="w-full px-3 py-1.5 border border-oat-border bg-cream rounded-xl text-xs font-mono text-charcoal-dark"
                    placeholder="e.g. A"
                  />
                  {activeType === 'union' && unionActiveMember === 'char' && (
                    <span className="bg-sage/15 text-sage-dark text-[10px] font-bold px-2 py-1 rounded-xl flex items-center gap-1 shrink-0 font-mono">
                      Active <Check className="w-3 h-3" />
                    </span>
                  )}
                </div>
              </div>

              {/* INT MEMBER */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-charcoal/50 block font-mono">
                  val_int (4 Bytes)
                </label>
                <div className="flex gap-2">
                  <input
                    id="input-struct-int"
                    type="number"
                    value={intInput}
                    onChange={e => {
                      setIntInput(e.target.value);
                      setUnionActiveMember('int');
                    }}
                    className="w-full px-3 py-1.5 border border-oat-border bg-cream rounded-xl text-xs font-mono text-charcoal-dark"
                    placeholder="e.g. 42"
                  />
                  {activeType === 'union' && unionActiveMember === 'int' && (
                    <span className="bg-sage/15 text-sage-dark text-[10px] font-bold px-2 py-1 rounded-xl flex items-center gap-1 shrink-0 font-mono">
                      Active <Check className="w-3 h-3" />
                    </span>
                  )}
                </div>
              </div>

              {/* DOUBLE MEMBER */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-charcoal/50 block font-mono">
                  val_double (8 Bytes)
                </label>
                <div className="flex gap-2">
                  <input
                    id="input-struct-double"
                    type="number"
                    step="0.01"
                    value={doubleInput}
                    onChange={e => {
                      setDoubleInput(e.target.value);
                      setUnionActiveMember('double');
                    }}
                    className="w-full px-3 py-1.5 border border-oat-border bg-cream rounded-xl text-xs font-mono text-charcoal-dark"
                    placeholder="e.g. 3.14"
                  />
                  {activeType === 'union' && unionActiveMember === 'double' && (
                    <span className="bg-sage/15 text-sage-dark text-[10px] font-bold px-2 py-1 rounded-xl flex items-center gap-1 shrink-0 font-mono">
                      Active <Check className="w-3 h-3" />
                    </span>
                  )}
                </div>
              </div>
            </div>

            {activeType === 'union' && (
              <p className="text-[10px] text-clay bg-clay/5 p-2.5 rounded-2xl border border-clay/20 leading-normal">
                ⚠️ <strong>Union Collision Effect:</strong> Modifying one union member alters the shared byte mapping. 
                Values in the other fields are calculated mathematically from the same raw binary state.
              </p>
            )}
          </div>

        </div>

        {/* Right Column: Physical Memory Block Diagram */}
        <div className="lg:col-span-7 bg-white p-6 rounded-3xl shadow-sm border border-oat-border flex flex-col justify-between min-h-[400px]">
          <div>
            <div className="flex justify-between items-center mb-6">
              <h4 className="font-display text-sm font-bold text-charcoal-dark">
                {activeType === 'struct' ? "16-Byte Structure Sequential Mapping" : "8-Byte Union Shared Address Mapping"}
              </h4>
              <span className="text-[10px] font-mono bg-oat px-2 py-1 rounded text-charcoal/60">
                {activeType === 'struct' ? "Size: 16 Bytes" : "Size: 8 Bytes"}
              </span>
            </div>

            {activeType === 'struct' ? (
              <div className="space-y-4">
                {/* Visual Bytes alignment */}
                <div className="grid grid-cols-16 gap-1 h-12 bg-oat p-1.5 rounded-2xl border border-oat-border">
                  {/* Render 16 boxes */}
                  {Array.from({ length: 16 }).map((_, idx) => {
                    let color = "bg-slate-300";
                    let label = "";
                    if (idx === 0) { color = "bg-clay"; label = "C"; }
                    else if (idx >= 1 && idx <= 3) { color = "bg-[#F2EBE3]/50 text-charcoal/40 border border-oat-border/40"; label = "P"; }
                    else if (idx >= 4 && idx <= 7) { color = "bg-sage"; label = "I"; }
                    else if (idx >= 8 && idx <= 15) { color = "bg-[#D4A373]"; label = "D"; }

                    return (
                      <div
                        key={idx}
                        className={`h-full rounded text-[8px] font-bold font-mono text-white flex items-center justify-center ${color}`}
                        title={`Byte Offset +${idx}`}
                      >
                        {label}
                      </div>
                    );
                  })}
                </div>

                <div className="flex justify-between items-center text-[10px] text-charcoal/40 font-mono px-1">
                  <span>Offset +0B</span>
                  <span>Offset +4B</span>
                  <span>Offset +8B</span>
                  <span>Offset +15B</span>
                </div>

                {/* Structure details list */}
                <div className="space-y-2 mt-4 pt-2">
                  <div className="flex justify-between items-center p-3 bg-clay/10 rounded-2xl border border-clay/25">
                    <div>
                      <span className="font-mono text-xs font-bold text-clay">val_char (char)</span>
                      <p className="text-[10px] text-charcoal/50">Occupies 1 byte starting at offset 0x0.</p>
                    </div>
                    <span className="font-mono text-sm font-bold text-clay">'{structValues.charVal}'</span>
                  </div>

                  <div className="flex justify-between items-center p-3 bg-[#F2EBE3]/45 rounded-2xl border border-oat-border/60 italic text-[11px] text-charcoal/55">
                    <span>3-Bytes Alignment Padding (Auto-inserted for efficient 32-bit boundary alignment)</span>
                    <span className="font-mono text-[10px]">[0x00, 0x00, 0x00]</span>
                  </div>

                  <div className="flex justify-between items-center p-3 bg-sage/10 rounded-2xl border border-sage/25">
                    <div>
                      <span className="font-mono text-xs font-bold text-sage-dark">val_int (int)</span>
                      <p className="text-[10px] text-charcoal/50">Occupies 4 bytes starting at offset 0x4.</p>
                    </div>
                    <span className="font-mono text-sm font-bold text-sage-dark">{structValues.intVal}</span>
                  </div>

                  <div className="flex justify-between items-center p-3 bg-[#E8D8C8] rounded-2xl border border-[#D4A373]/30">
                    <div>
                      <span className="font-mono text-xs font-bold text-[#4A3E3D]">val_double (double)</span>
                      <p className="text-[10px] text-charcoal/50">Occupies 8 bytes starting at offset 0x8.</p>
                    </div>
                    <span className="font-mono text-sm font-bold text-[#4A3E3D]">{structValues.doubleVal}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Union Byte view */}
                <div className="grid grid-cols-8 gap-1.5 h-14 bg-oat p-2 rounded-2xl border border-oat-border">
                  {Array.from({ length: 8 }).map((_, idx) => {
                    // All variables reside starting at offset 0.
                    let bg = "bg-slate-300";
                    let label = "";
                    if (idx === 0) {
                      bg = "bg-gradient-to-r from-clay via-sage to-[#D4A373]";
                      label = "C/I/D";
                    } else if (idx >= 1 && idx <= 3) {
                      bg = "bg-gradient-to-r from-sage to-[#D4A373]";
                      label = "I/D";
                    } else if (idx >= 4 && idx <= 7) {
                      bg = "bg-[#D4A373]";
                      label = "D";
                    }

                    return (
                      <div
                        key={idx}
                        className={`h-full rounded text-[9px] font-extrabold font-mono text-white flex items-center justify-center ${bg}`}
                        title={`Shared Byte Offset +${idx}`}
                      >
                        {label}
                      </div>
                    );
                  })}
                </div>

                <div className="flex justify-between items-center text-[10px] text-charcoal/40 font-mono px-1">
                  <span>Shared Offset +0B</span>
                  <span>Overlap Int Offset +3B</span>
                  <span>Shared Double Offset +7B</span>
                </div>

                {/* Union variables overlapping list */}
                <div className="space-y-2 mt-4 pt-2">
                  <div className="p-3 bg-clay/10 rounded-2xl border border-clay/25 flex justify-between items-center">
                    <div>
                      <span className="font-mono text-xs font-bold text-clay">val_char (char)</span>
                      <p className="text-[10px] text-charcoal/50">Reads 1st byte starting at shared offset +0B.</p>
                    </div>
                    <span className="font-mono text-sm font-bold text-clay">'{unionValues.charVal}'</span>
                  </div>

                  <div className="p-3 bg-sage/10 rounded-2xl border border-sage/25 flex justify-between items-center">
                    <div>
                      <span className="font-mono text-xs font-bold text-sage-dark">val_int (int)</span>
                      <p className="text-[10px] text-charcoal/50">Reads 4 bytes starting at shared offset +0B.</p>
                    </div>
                    <span className="font-mono text-sm font-bold text-sage-dark">{unionValues.intVal}</span>
                  </div>

                  <div className="p-3 bg-[#E8D8C8] rounded-2xl border border-[#D4A373]/30 flex justify-between items-center">
                    <div>
                      <span className="font-mono text-xs font-bold text-[#4A3E3D]">val_double (double)</span>
                      <p className="text-[10px] text-charcoal/50">Reads entire 8 bytes starting at shared offset +0B.</p>
                    </div>
                    <span className="font-mono text-sm font-bold text-[#4A3E3D]">{unionValues.doubleVal}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="text-center text-[10px] text-charcoal/50 italic">
            {activeType === 'struct'
              ? "Notice: Members reside next to each other. Modifying 'val_char' has 0 impact on 'val_int'."
              : "Notice: All members compete for byte addresses. Modifying 'val_double' overwrites 'val_char' and 'val_int'!"}
          </div>
        </div>
      </div>
    </div>
  );
}
