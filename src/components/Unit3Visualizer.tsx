import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, RefreshCw, ArrowRight, Eye, Code, Disc, Cpu, Trash2, ArrowUp, ArrowDown, ChevronRight, Activity } from 'lucide-react';

interface VariableCell {
  address: number;
  hexAddress: string;
  name: string;
  value: number;
  type: string;
}

export default function Unit3Visualizer() {
  const [activeTab, setActiveTab] = useState<'basics' | 'heap'>('basics');

  // --- POINTER BASICS DATA ---
  const [pointerType, setPointerType] = useState<'char' | 'int' | 'double'>('int');
  const [pointerAddress, setPointerAddress] = useState(0x2000); // Dec 8192
  const [originalVariables, setOriginalVariables] = useState<VariableCell[]>([
    { address: 0x2000, hexAddress: '0x2000', name: 'a', value: 42, type: 'int' },
    { address: 0x2004, hexAddress: '0x2004', name: 'b', value: 99, type: 'int' },
    { address: 0x2008, hexAddress: '0x2008', name: 'c', value: 15, type: 'int' },
    { address: 0x200C, hexAddress: '0x200C', name: 'd', value: 88, type: 'int' },
    { address: 0x2010, hexAddress: '0x2010', name: 'e', value: 7, type: 'int' },
    { address: 0x2014, hexAddress: '0x2014', name: 'f', value: 50, type: 'int' },
    { address: 0x2018, hexAddress: '0x2018', name: 'g', value: 121, type: 'int' },
    { address: 0x201C, hexAddress: '0x201C', name: 'h', value: 3, type: 'int' }
  ]);

  const [newValueInput, setNewValueInput] = useState('77');
  const [pointerLogs, setPointerLogs] = useState<string[]>([
    "Pointer ptr initialized. Points to address 0x2000 (variable 'a')."
  ]);

  // Size factors
  const typeSizes = {
    char: 1,
    int: 4,
    double: 8
  };

  const getPointingTarget = () => {
    return originalVariables.find(v => v.address === pointerAddress);
  };

  const logMessage = (msg: string) => {
    setPointerLogs(prev => [msg, ...prev.slice(0, 7)]);
  };

  const handleIncrement = () => {
    const size = typeSizes[pointerType];
    const newAddr = pointerAddress + size;
    // Bound checking
    if (newAddr <= 0x201C) {
      setPointerAddress(newAddr);
      const target = originalVariables.find(v => v.address === newAddr);
      logMessage(`ptr++: Shifted forward by ${size} bytes (${pointerType} size). New address: 0x${newAddr.toString(16).toUpperCase()} (${target ? `variable '${target.name}'` : 'unnamed memory cell'}).`);
    } else {
      logMessage(`ptr++: Out of memory boundaries! Blocked to avoid segmentation fault.`);
    }
  };

  const handleDecrement = () => {
    const size = typeSizes[pointerType];
    const newAddr = pointerAddress - size;
    if (newAddr >= 0x2000) {
      setPointerAddress(newAddr);
      const target = originalVariables.find(v => v.address === newAddr);
      logMessage(`ptr--: Shifted backward by ${size} bytes. New address: 0x${newAddr.toString(16).toUpperCase()} (${target ? `variable '${target.name}'` : 'unnamed memory cell'}).`);
    } else {
      logMessage(`ptr--: Underflow! Cannot decrement past lower memory bound 0x2000.`);
    }
  };

  const handleDereferenceRead = () => {
    const target = getPointingTarget();
    if (target) {
      logMessage(`*ptr evaluation: Read value ${target.value} from address ${target.hexAddress} (variable '${target.name}').`);
    } else {
      logMessage(`*ptr evaluation: Attempting to read from intermediate unaligned cell! Returning garbage data.`);
    }
  };

  const handleDereferenceWrite = () => {
    const parsed = parseInt(newValueInput);
    if (isNaN(parsed)) return;

    const target = getPointingTarget();
    if (target) {
      setOriginalVariables(prev =>
        prev.map(v => v.address === pointerAddress ? { ...v, value: parsed } : v)
      );
      logMessage(`*ptr = ${parsed}: Modified value inside address ${target.hexAddress}. Variable '${target.name}' is now ${parsed}!`);
    } else {
      logMessage(`*ptr = ${parsed}: Error! Attempting to write to unaligned cell memory. Blocked writing.`);
    }
  };

  // --- TAB 2: HEAP DYNAMIC ALLOCATION DATA ---
  const [heapBlocks, setHeapBlocks] = useState<Array<{ id: number, value: string | number, status: 'free' | 'malloc' | 'calloc' }>>(
    Array.from({ length: 8 }, (_, idx) => ({ id: idx, value: '?', status: 'free' }))
  );
  const [allocatedSize, setAllocatedSize] = useState<number>(0);

  const handleMalloc = (blocksToAlloc: number) => {
    // Find contiguous free blocks
    let startIdx = -1;
    for (let i = 0; i <= heapBlocks.length - blocksToAlloc; i++) {
      let isContiguous = true;
      for (let j = 0; j < blocksToAlloc; j++) {
        if (heapBlocks[i + j].status !== 'free') {
          isContiguous = false;
          break;
        }
      }
      if (isContiguous) {
        startIdx = i;
        break;
      }
    }

    if (startIdx === -1) {
      alert("No contiguous Heap blocks available! Free some memory first.");
      return;
    }

    setHeapBlocks(prev => {
      const updated = [...prev];
      for (let i = 0; i < blocksToAlloc; i++) {
        // malloc does not initialize values, leaves garbage / wild junk values
        const randomGarbage = Math.floor(Math.random() * 4000) - 2000;
        updated[startIdx + i] = { id: startIdx + i, value: randomGarbage, status: 'malloc' };
      }
      return updated;
    });
    setAllocatedSize(prev => prev + blocksToAlloc);
  };

  const handleCalloc = (blocksToAlloc: number) => {
    let startIdx = -1;
    for (let i = 0; i <= heapBlocks.length - blocksToAlloc; i++) {
      let isContiguous = true;
      for (let j = 0; j < blocksToAlloc; j++) {
        if (heapBlocks[i + j].status !== 'free') {
          isContiguous = false;
          break;
        }
      }
      if (isContiguous) {
        startIdx = i;
        break;
      }
    }

    if (startIdx === -1) {
      alert("No contiguous Heap blocks available! Free some memory first.");
      return;
    }

    setHeapBlocks(prev => {
      const updated = [...prev];
      for (let i = 0; i < blocksToAlloc; i++) {
        // calloc clears memory automatically to 0
        updated[startIdx + i] = { id: startIdx + i, value: 0, status: 'calloc' };
      }
      return updated;
    });
    setAllocatedSize(prev => prev + blocksToAlloc);
  };

  const handleFreeHeap = () => {
    setHeapBlocks(Array.from({ length: 8 }, (_, idx) => ({ id: idx, value: '?', status: 'free' })));
    setAllocatedSize(0);
  };

  return (
    <div id="unit-3-root" className="space-y-6">
      
      {/* Description Panel */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-oat-border">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h3 className="font-display text-2xl font-bold text-charcoal-dark flex items-center gap-2">
              <Activity className="text-sage w-6 h-6 animate-pulse" />
              Unit 3 Interactive Visualizer: Pointers, Memory Arithmetic & Heap Allocations
            </h3>
            <p className="text-charcoal/90 mt-2 max-w-3xl text-sm leading-relaxed">
              Pointers do not store standard letters or numbers—they store raw <strong>physical memory addresses</strong>. 
              Visualize pointer offsets, scale factors, dereferencing behaviors, and heap managers below.
            </p>
          </div>
          <span className="bg-clay/10 text-clay text-xs font-bold px-3 py-1.5 rounded-full border border-clay/25 whitespace-nowrap">
            ★ Core Visual Requirement
          </span>
        </div>

        {/* Tab Selector */}
        <div className="flex gap-2 mt-6 p-1 bg-oat rounded-xl max-w-md">
          <button
            id="tab-basics"
            onClick={() => setActiveTab('basics')}
            className={`flex-1 text-center py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'basics' ? 'bg-white text-charcoal-dark shadow-sm' : 'text-charcoal/70 hover:text-charcoal-dark'
            }`}
          >
            Pointer Offsets & dereferencing
          </button>
          <button
            id="tab-heap"
            onClick={() => setActiveTab('heap')}
            className={`flex-1 text-center py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'heap' ? 'bg-white text-charcoal-dark shadow-sm' : 'text-charcoal/70 hover:text-charcoal-dark'
            }`}
          >
            Dynamic Heap Allocation (malloc)
          </button>
        </div>
      </div>

      {activeTab === 'basics' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          
          {/* Left Panel: Pointers arithmetic control */}
          <div className="xl:col-span-5 space-y-4">
            
            <div className="bg-white p-5 rounded-3xl shadow-sm border border-oat-border space-y-4">
              <h4 className="font-display text-base font-bold text-charcoal-dark flex items-center gap-2">
                <Cpu className="text-sage w-4 h-4" />
                Pointer Configurations
              </h4>

              {/* Step 1: Select Type */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-charcoal/50 block uppercase">
                  1. Choose Pointer Data Type
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['char', 'int', 'double'] as const).map(type => (
                    <button
                      key={type}
                      id={`type-${type}`}
                      onClick={() => {
                        setPointerType(type);
                        setPointerAddress(0x2000); // Reset pointer
                        logMessage(`Changed pointer type to ${type}*. Pointer scale factor is now ${typeSizes[type]} byte(s).`);
                      }}
                      className={`text-xs py-2 border rounded-lg font-mono font-semibold transition-all ${
                        pointerType === type
                          ? 'bg-sage/15 border-sage/40 text-sage-dark font-bold shadow-sm'
                          : 'bg-oat border-oat-border text-charcoal/80 hover:bg-oat-border'
                      }`}
                    >
                      {type}* ({typeSizes[type]}B)
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-charcoal/65 leading-normal mt-1">
                  In C, adding 1 to a pointer increments its address by <code>sizeof(dataType)</code> bytes, not 1!
                </p>
              </div>

              {/* Step 2: Increment decrement arithmetic */}
              <div className="space-y-2 pt-2 border-t border-oat-border">
                <label className="text-xs font-bold text-charcoal/50 block uppercase">
                  2. Pointer Arithmetic (Scale Jumps)
                </label>
                <div className="flex gap-2">
                  <button
                    id="btn-ptr-dec"
                    onClick={handleDecrement}
                    className="flex-1 py-2 bg-oat hover:bg-oat-border text-charcoal font-semibold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all border border-oat-border"
                  >
                    <ArrowDown className="w-3.5 h-3.5" /> ptr--
                  </button>
                  <button
                    id="btn-ptr-inc"
                    onClick={handleIncrement}
                    className="flex-1 py-2 bg-sage hover:bg-sage-dark text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-sm shadow-sage/10"
                  >
                    ptr++ <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Step 3: Dereferencing operations */}
              <div className="space-y-3 pt-4 border-t border-oat-border">
                <label className="text-xs font-bold text-charcoal/50 block uppercase">
                  3. Dereferencing Operations
                </label>
                
                <div className="flex gap-2">
                  <button
                    id="btn-deref-read"
                    onClick={handleDereferenceRead}
                    className="flex-1 py-2 bg-oat hover:bg-oat-border text-charcoal font-mono text-xs rounded-xl flex items-center justify-center gap-1.5 border border-oat-border transition-all"
                  >
                    <Eye className="w-3.5 h-3.5" /> *ptr (Read)
                  </button>
                </div>

                <div className="flex gap-2">
                  <input
                    id="input-deref-val"
                    type="number"
                    value={newValueInput}
                    onChange={e => setNewValueInput(e.target.value)}
                    className="w-20 px-3 py-1.5 border border-oat-border bg-cream rounded-xl text-xs font-mono text-center text-charcoal-dark"
                    placeholder="77"
                  />
                  <button
                    id="btn-deref-write"
                    onClick={handleDereferenceWrite}
                    className="flex-1 py-2 bg-[#2D2A26] hover:bg-[#252321] text-white font-mono text-xs rounded-xl transition-all"
                  >
                    *ptr = {newValueInput || '?'}; (Write)
                  </button>
                </div>
              </div>

            </div>

            {/* Micro C Sandbox Code */}
            <div className="bg-[#252321] p-5 rounded-3xl shadow-md border border-oat-border/10 font-mono text-[11px] text-[#E6DED5]/80">
              <div className="flex justify-between items-center text-[10px] text-charcoal/40 pb-2 border-b border-oat-border/10 mb-3">
                <span>SIMULATED C SYNTAX</span>
                <span className="text-sage font-bold">Stack allocation</span>
              </div>
              <pre className="space-y-1.5 leading-relaxed">
                <div><span className="text-clay">int</span> a = {originalVariables[0].value}, b = {originalVariables[1].value}, c = {originalVariables[2].value};</div>
                <div><span className="text-clay">{pointerType}</span>* ptr = (<span className="text-clay">{pointerType}</span>*)&a;</div>
                <div className="text-charcoal/50">// ptr currently holds 0x{pointerAddress.toString(16).toUpperCase()}</div>
                <div>printf(<span className="text-[#D4A373]">"Value: %d\\n"</span>, *ptr);</div>
              </pre>
            </div>
          </div>

          {/* Right Column: Physical Side-by-side Memory Table */}
          <div className="xl:col-span-7 bg-white p-6 rounded-3xl shadow-sm border border-oat-border flex flex-col justify-between min-h-[460px]">
            <div>
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h4 className="font-display text-sm font-bold text-charcoal-dark">
                    Side-by-Side Pointer Memory Mapper
                  </h4>
                  <span className="text-[11px] text-charcoal/50">Observe pointer addresses resolving to active variables.</span>
                </div>
                
                {/* Pointer Display */}
                <div className="bg-[#2D2A26] text-white p-2.5 rounded-2xl border border-oat-border/10 font-mono text-xs shadow-sm">
                  <div className="text-[10px] text-[#E6DED5]/55 font-sans font-semibold">Pointer variable (<code>ptr</code>)</div>
                  <div className="mt-1 flex items-center gap-1.5">
                    <span className="text-clay">0x{pointerAddress.toString(16).toUpperCase()}</span>
                    <span className="text-charcoal/40">→</span>
                    <span className="text-sage font-bold">
                      {getPointingTarget() ? `variable '${getPointingTarget()?.name}'` : 'garbage offset'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Stack variables memory list */}
              <div className="space-y-2">
                <div className="grid grid-cols-12 gap-2 px-3 text-[10px] uppercase font-bold text-charcoal/40 font-mono pb-1.5 border-b border-oat-border">
                  <div className="col-span-3">Hex Address</div>
                  <div className="col-span-3">C Identifier</div>
                  <div className="col-span-4">Stored Byte Value</div>
                  <div className="col-span-2 text-right">Alignment</div>
                </div>

                <div className="space-y-1.5 max-h-[280px] overflow-y-auto pr-1">
                  {originalVariables.map(variable => {
                    const isDirectlyPointed = pointerAddress === variable.address;
                    
                    // Char checks for byte alignment offsets
                    const isWithinScale = pointerAddress <= variable.address && variable.address < pointerAddress + typeSizes[pointerType];

                    let highlightClass = "border-oat-border bg-white hover:bg-oat/15 text-charcoal-dark";
                    if (isDirectlyPointed) {
                      highlightClass = "border-sage bg-sage/10 text-sage-dark font-semibold ring-2 ring-sage/10";
                    } else if (isWithinScale) {
                      highlightClass = "border-[#D4A373]/50 bg-[#F2EBE3]/45 text-charcoal-dark";
                    }

                    return (
                      <motion.div
                        layoutId={`mem-${variable.address}`}
                        key={variable.address}
                        className={`grid grid-cols-12 gap-2 p-3 rounded-2xl border text-xs font-mono transition-all duration-200 items-center ${highlightClass}`}
                      >
                        <div className="col-span-3 font-semibold text-charcoal/50">
                          {variable.hexAddress}
                        </div>
                        <div className="col-span-3">
                          {variable.name ? (
                            <span className="bg-oat text-charcoal-dark px-1.5 py-0.5 rounded text-[10px] font-bold">
                              {variable.name} (int)
                            </span>
                          ) : (
                            <span className="text-charcoal/30 italic">padding</span>
                          )}
                        </div>
                        <div className="col-span-4 flex items-center gap-2">
                          <span className="text-charcoal-dark font-black">{variable.value}</span>
                          {isDirectlyPointed && (
                            <span className="text-[9px] bg-sage text-white font-bold px-1.5 py-0.5 rounded-full uppercase scale-90 shadow-sm">
                              ◄ Pointer Target
                            </span>
                          )}
                        </div>
                        <div className="col-span-2 text-right text-[10px] text-charcoal/50">
                          {variable.address % 4 === 0 ? '4-byte' : '1-byte'}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Interactive Memory Console logs */}
            <div className="mt-6 pt-4 border-t border-oat-border">
              <h5 className="text-[10px] uppercase font-bold tracking-wider text-charcoal/50 mb-2 font-mono flex items-center gap-1.5">
                <span>Memory Bus System Console Logs</span>
              </h5>
              <div className="bg-[#F2EBE3]/20 border border-oat-border rounded-2xl p-3 h-28 overflow-y-auto font-mono text-[10px] text-charcoal-dark space-y-1">
                {pointerLogs.map((log, idx) => (
                  <div key={idx} className={idx === 0 ? "text-sage-dark font-bold" : "text-charcoal/45"}>
                    &gt; {log}
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}

      {activeTab === 'heap' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Controls box */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white p-5 rounded-3xl shadow-sm border border-oat-border space-y-4">
              <h4 className="font-display text-base font-bold text-charcoal-dark">Dynamic Heap Management</h4>
              <p className="text-charcoal/90 text-xs leading-relaxed">
                Stack variables are allocated automatically on execution. 
                But variables on the **Heap** are requested manually by the programmer, returned as raw memory pointers, and MUST be manually released with <code>free()</code> to prevent fatal <strong>Memory Leaks</strong>.
              </p>

              <div className="space-y-2 pt-2">
                <label className="text-xs font-bold text-charcoal/50 block uppercase">
                  Call Allocation Function:
                </label>
                
                <div className="space-y-2">
                  <button
                    id="btn-malloc-3"
                    onClick={() => handleMalloc(3)}
                    className="w-full text-left p-3 rounded-2xl border border-oat-border hover:border-sage hover:bg-oat/20 transition-all font-mono text-xs flex justify-between items-center text-charcoal-dark"
                  >
                    <div>
                      <span className="font-bold text-sage">malloc(3 * sizeof(int))</span>
                      <p className="font-sans text-[10px] text-charcoal/50 mt-0.5">Reserves blocks, leaves memory uninitialized (garbage values).</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-charcoal/40" />
                  </button>

                  <button
                    id="btn-calloc-3"
                    onClick={() => handleCalloc(3)}
                    className="w-full text-left p-3 rounded-2xl border border-oat-border hover:border-sage hover:bg-oat/20 transition-all font-mono text-xs flex justify-between items-center text-charcoal-dark"
                  >
                    <div>
                      <span className="font-bold text-clay">calloc(3, sizeof(int))</span>
                      <p className="font-sans text-[10px] text-charcoal/50 mt-0.5">Reserves blocks, auto-clears all memory values to 0.</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-charcoal/40" />
                  </button>
                </div>
              </div>

              {/* Free memory */}
              <div className="pt-4 border-t border-oat-border">
                <button
                  id="btn-heap-free"
                  onClick={handleFreeHeap}
                  className="w-full py-2.5 bg-clay/10 hover:bg-clay/20 text-clay font-semibold text-xs rounded-xl flex items-center justify-center gap-1.5 border border-clay/30 transition-all"
                >
                  <Trash2 className="w-4 h-4" /> free(ptr); // Release Heap Memory
                </button>
              </div>
            </div>

            {/* Warning block */}
            <div className="bg-clay/5 border border-clay/25 p-5 rounded-3xl">
              <h5 className="text-xs font-bold uppercase tracking-wider text-clay">Dangling Pointers Warning</h5>
              <p className="text-charcoal/90 text-xs mt-1 leading-relaxed">
                If you execute <code>free(ptr)</code>, the address in <code>ptr</code> still points to the same location! 
                But the operating system is free to reuse it. Accessing or writing to it now results in a severe crash or security flaw!
              </p>
            </div>
          </div>

          {/* Right Column: Heap memory grid map */}
          <div className="lg:col-span-7 bg-white p-6 rounded-3xl shadow-sm border border-oat-border flex flex-col justify-between min-h-[350px]">
            <div>
              <div className="flex justify-between items-center mb-6">
                <h4 className="font-display text-sm font-bold text-charcoal-dark">Dynamic Heap Memory Blocks (8 Cells Pool)</h4>
                <span className="text-[10px] bg-oat px-2 py-0.5 rounded text-charcoal/60 font-mono">Heap Pool Map</span>
              </div>

              <div className="grid grid-cols-4 gap-4 py-4">
                {heapBlocks.map((block) => {
                  let cellStyle = "border-oat-border bg-oat/20 text-charcoal/50 rounded-2xl";
                  let statusLabel = "Free";

                  if (block.status === 'malloc') {
                    cellStyle = "border-sage bg-sage/10 text-sage-dark font-bold scale-102 shadow-sm rounded-2xl";
                    statusLabel = "MALLOC (Rubbish)";
                  } else if (block.status === 'calloc') {
                    cellStyle = "border-sage bg-sage/15 text-sage-dark font-bold scale-102 shadow-sm rounded-2xl";
                    statusLabel = "CALLOC (0)";
                  }

                  return (
                    <div key={block.id} className="flex flex-col items-center">
                      <span className="text-[9px] font-mono text-charcoal/40 mb-1">Block #{block.id}</span>
                      
                      <div className={`w-full aspect-square rounded-2xl border-2 flex flex-col items-center justify-center p-2 transition-all ${cellStyle}`}>
                        <span className="text-lg font-mono">{block.value}</span>
                        <span className="text-[8px] font-sans font-bold uppercase tracking-wider mt-1 opacity-70">
                          {statusLabel}
                        </span>
                      </div>
                      <span className="text-[9px] font-mono text-charcoal/40 mt-1.5">
                        0x400{block.id * 4}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-[#F2EBE3]/30 p-4 rounded-2xl border border-oat-border mt-6 grid grid-cols-2 gap-4">
              <div>
                <span className="text-[10px] font-mono text-charcoal/50 block uppercase">Allocated Cells:</span>
                <span className="text-sm font-mono font-bold text-charcoal-dark">{allocatedSize} / 8</span>
              </div>
              <div>
                <span className="text-[10px] font-mono text-charcoal/50 block uppercase">Heap Memory Leak Risk:</span>
                <span className={`text-sm font-bold ${allocatedSize > 0 ? 'text-clay font-mono animate-pulse' : 'text-sage font-mono'}`}>
                  {allocatedSize > 0 ? "HIGH (free() needed)" : "0% (Clean)"}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
