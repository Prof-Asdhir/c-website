import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layers, RefreshCw, ChevronRight, HelpCircle, Code, Play, Check, ToggleLeft } from 'lucide-react';

export default function Unit2Visualizer() {
  const [activeTab, setActiveTab] = useState<'array' | 'recursion' | 'passing'>('array');

  // --- TAB 1: DYNAMIC ARRAY ARTIFACTS ---
  const [arrayAlgo, setArrayAlgo] = useState<'max' | 'double'>('max');
  const [arrayStep, setArrayStep] = useState(0);
  const initialArray = [14, 38, 8, 92, 53];
  
  // Array Loop step data for Max Element search
  const maxAlgoSteps = [
    { index: -1, code: "int max = arr[0];", max: 14, explanation: "We initialize our maximum marker 'max' to the value of the first element at index 0 (14)." },
    { index: 1, code: "for (int i = 1; i < 5; i++) { if (arr[i] > max) max = arr[i]; }", max: 38, explanation: "i = 1. Checking if arr[1] (38) > max (14). Yes! We update max = 38." },
    { index: 2, code: "for (int i = 1; i < 5; i++) { if (arr[i] > max) max = arr[i]; }", max: 38, explanation: "i = 2. Checking if arr[2] (8) > max (38). No, so max remains 38." },
    { index: 3, code: "for (int i = 1; i < 5; i++) { if (arr[i] > max) max = arr[i]; }", max: 92, explanation: "i = 3. Checking if arr[3] (92) > max (38). Yes! We update max = 92." },
    { index: 4, code: "for (int i = 1; i < 5; i++) { if (arr[i] > max) max = arr[i]; }", max: 92, explanation: "i = 4. Checking if arr[4] (53) > max (92). No, so max remains 92." },
    { index: 5, code: "return max;", max: 92, explanation: "Loop finished. The maximum element in the contiguous array is verified to be 92." }
  ];

  // Array Loop step data for doubling each element
  const doubleAlgoSteps = [
    { index: -1, code: "int i = 0;", array: [14, 38, 8, 92, 53], explanation: "Starting array traversal from index 0. All values are in their initial state." },
    { index: 0, code: "arr[0] = arr[0] * 2;", array: [28, 38, 8, 92, 53], explanation: "i = 0. Multiplying element at index 0 (14) by 2. New value is 28." },
    { index: 1, code: "arr[1] = arr[1] * 2;", array: [28, 76, 8, 92, 53], explanation: "i = 1. Multiplying element at index 1 (38) by 2. New value is 76." },
    { index: 2, code: "arr[2] = arr[2] * 2;", array: [28, 76, 16, 92, 53], explanation: "i = 2. Multiplying element at index 2 (8) by 2. New value is 16." },
    { index: 3, code: "arr[3] = arr[3] * 2;", array: [28, 76, 16, 184, 53], explanation: "i = 3. Multiplying element at index 3 (92) by 2. New value is 184." },
    { index: 4, code: "arr[4] = arr[4] * 2;", array: [28, 76, 16, 184, 106], explanation: "i = 4. Multiplying element at index 4 (53) by 2. New value is 106." },
    { index: 5, code: "// Done!", array: [28, 76, 16, 184, 106], explanation: "Traversal completed! All elements in contiguous memory have been doubled in-place." }
  ];

  const currentArraySteps = arrayAlgo === 'max' ? maxAlgoSteps : doubleAlgoSteps;
  const currentArrayStepData = currentArraySteps[arrayStep];

  // --- TAB 2: RECURSIVE CALL STACK ARTIFACTS ---
  const [recursionStep, setRecursionStep] = useState(0);
  const recursionSteps = [
    {
      activeCall: "fact(3)",
      stack: [
        { name: "factorial(3)", param: "n = 3", val: "?", state: "waiting" }
      ],
      explanation: "Main calls factorial(3). Since n (3) is not <= 1, it must compute: 3 * factorial(2). It pauses to wait for the result."
    },
    {
      activeCall: "fact(2)",
      stack: [
        { name: "factorial(3)", param: "n = 3", val: "?", state: "paused" },
        { name: "factorial(2)", param: "n = 2", val: "?", state: "waiting" }
      ],
      explanation: "factorial(3) invokes factorial(2). A new stack frame is pushed. Since n (2) > 1, it must compute: 2 * factorial(1)."
    },
    {
      activeCall: "fact(1)",
      stack: [
        { name: "factorial(3)", param: "n = 3", val: "?", state: "paused" },
        { name: "factorial(2)", param: "n = 2", val: "?", state: "paused" },
        { name: "factorial(1)", param: "n = 1", val: "?", state: "active" }
      ],
      explanation: "factorial(2) invokes factorial(1). A new stack frame is pushed. This is the BASE CASE! n <= 1, so it returns 1 immediately."
    },
    {
      activeCall: "fact(1) returns",
      stack: [
        { name: "factorial(3)", param: "n = 3", val: "?", state: "paused" },
        { name: "factorial(2)", param: "n = 2", val: "?", state: "active" }
      ],
      explanation: "factorial(1) frame pops off the stack, returning value 1 to its caller, factorial(2)."
    },
    {
      activeCall: "fact(2) returns",
      stack: [
        { name: "factorial(3)", param: "n = 3", val: "?", state: "active" }
      ],
      explanation: "factorial(2) computes 2 * 1 = 2, pops its frame, and returns 2 to its caller, factorial(3)."
    },
    {
      activeCall: "fact(3) returns",
      stack: [],
      explanation: "factorial(3) computes 3 * 2 = 6. All recursive call frames are resolved and popped. Result '6' is returned to main()."
    }
  ];

  // --- TAB 3: PASS BY VALUE VS REFERENCE ---
  const [passingMode, setPassingMode] = useState<'value' | 'reference'>('value');

  return (
    <div id="unit-2-root" className="space-y-6">
      
      {/* Description Header */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-oat-border">
        <h3 className="font-display text-2xl font-bold text-charcoal-dark flex items-center gap-2">
          <Layers className="text-sage w-6 h-6 animate-pulse" />
          Unit 2 Interactive Visualizer: Contiguous Arrays & Stack Dynamics
        </h3>
        <p className="text-charcoal/90 mt-2 max-w-3xl text-sm leading-relaxed">
          Unlock how data resides sequentially in physical memory arrays, and learn how function calls create temporary
          records called "activation frames" directly inside the stack segment of memory.
        </p>

        {/* Tab Selection */}
        <div className="flex gap-2 mt-4 p-1 bg-oat rounded-xl max-w-lg">
          <button
            id="tab-array"
            onClick={() => setActiveTab('array')}
            className={`flex-1 text-center py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'array' ? 'bg-white text-charcoal-dark shadow-sm' : 'text-charcoal/70 hover:text-charcoal-dark'
            }`}
          >
            Array Contiguous Loops
          </button>
          <button
            id="tab-recursion"
            onClick={() => setActiveTab('recursion')}
            className={`flex-1 text-center py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'recursion' ? 'bg-white text-charcoal-dark shadow-sm' : 'text-charcoal/70 hover:text-charcoal-dark'
            }`}
          >
            Recursive Call Stack
          </button>
          <button
            id="tab-passing"
            onClick={() => setActiveTab('passing')}
            className={`flex-1 text-center py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'passing' ? 'bg-white text-charcoal-dark shadow-sm' : 'text-charcoal/70 hover:text-charcoal-dark'
            }`}
          >
            Value vs. Reference
          </button>
        </div>
      </div>

      {/* RENDER ACTIVE TAB */}
      {activeTab === 'array' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Controls and Code block */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white p-5 rounded-3xl shadow-sm border border-oat-border space-y-4">
              <h4 className="font-display text-base font-bold text-charcoal-dark">Array Operation</h4>
              
              <div className="flex gap-2">
                <button
                  id="arr-max"
                  onClick={() => { setArrayAlgo('max'); setArrayStep(0); }}
                  className={`flex-1 text-xs py-2 px-3 rounded-lg border text-center font-medium transition-all ${
                    arrayAlgo === 'max' ? 'bg-sage/15 border-sage/35 text-sage-dark font-semibold' : 'bg-oat border-oat-border text-charcoal/80 hover:bg-oat-border'
                  }`}
                >
                  Find Max Value
                </button>
                <button
                  id="arr-double"
                  onClick={() => { setArrayAlgo('double'); setArrayStep(0); }}
                  className={`flex-1 text-xs py-2 px-3 rounded-lg border text-center font-medium transition-all ${
                    arrayAlgo === 'double' ? 'bg-sage/15 border-sage/35 text-sage-dark font-semibold' : 'bg-oat border-oat-border text-charcoal/80 hover:bg-oat-border'
                  }`}
                >
                  Double elements (* 2)
                </button>
              </div>

              {/* Code Preview */}
              <div className="bg-[#2D2A26] p-4 rounded-2xl font-mono text-xs text-charcoal/30">
                <span className="text-charcoal/40 font-semibold">// Execution block</span>
                <pre className="mt-1 font-bold text-[#D4A373] overflow-x-auto whitespace-pre-wrap">{currentArrayStepData.code}</pre>
              </div>

              {/* Step Navigation */}
              <div className="flex justify-between items-center pt-2">
                <button
                  id="btn-arr-prev"
                  disabled={arrayStep === 0}
                  onClick={() => setArrayStep(arrayStep - 1)}
                  className="px-3 py-1.5 bg-oat hover:bg-oat-border text-charcoal text-xs rounded-xl disabled:opacity-50"
                >
                  Back
                </button>
                <span className="text-xs font-mono text-charcoal/50">Step {arrayStep + 1} of {currentArraySteps.length}</span>
                <button
                  id="btn-arr-next"
                  disabled={arrayStep === currentArraySteps.length - 1}
                  onClick={() => setArrayStep(arrayStep + 1)}
                  className="px-3 py-1.5 bg-sage hover:bg-sage-dark text-white text-xs font-semibold rounded-xl disabled:opacity-50 flex items-center gap-1 shadow-sm shadow-sage/10"
                >
                  Next Step <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Explanation box */}
            <div className="bg-sage/10 p-5 rounded-3xl border border-oat-border/70">
              <h5 className="text-xs font-bold uppercase tracking-wider text-sage-dark">Contiguous Step Trace</h5>
              <p className="text-charcoal-dark text-xs mt-1 leading-relaxed">{currentArrayStepData.explanation}</p>
            </div>
          </div>

          {/* Right Column: Interactive Grid representation */}
          <div className="lg:col-span-7 bg-white p-6 rounded-3xl shadow-sm border border-oat-border flex flex-col justify-between min-h-[300px]">
            <div>
              <div className="flex justify-between items-center mb-6">
                <h4 className="font-display text-sm font-bold text-charcoal-dark">Physical Memory Layout of <code>int arr[5]</code></h4>
                <span className="text-[10px] bg-oat px-2.5 py-1 rounded-full text-sage-dark font-mono font-semibold">1 Integer = 4 Bytes</span>
              </div>

              <div className="grid grid-cols-5 gap-3">
                {initialArray.map((val, idx) => {
                  const isCurrentPointer = idx === currentArrayStepData.index;
                  const itemValue = arrayAlgo === 'double' && 'array' in currentArrayStepData 
                    ? (currentArrayStepData as any).array[idx]
                    : val;

                  // Address jumps by 4 bytes (e.g. 0x2000, 0x2004, 0x2008...)
                  const hexAddress = `0x3FF00${idx * 4}`;

                  return (
                    <div key={idx} className="flex flex-col items-center">
                      {/* Array Index label */}
                      <span className="text-[11px] font-mono text-charcoal/50 mb-1">arr[{idx}]</span>
                      
                      {/* Value Box */}
                      <motion.div
                        animate={{
                          scale: isCurrentPointer ? 1.05 : 1,
                          borderColor: isCurrentPointer ? '#8E9775' : '#E6DED5',
                          backgroundColor: isCurrentPointer ? '#F2EBE3' : '#ffffff'
                        }}
                        className={`w-full aspect-square border-2 rounded-2xl flex items-center justify-center font-mono text-lg font-bold shadow-sm relative`}
                      >
                        {isCurrentPointer && (
                          <span className="absolute -top-2.5 bg-sage text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase shadow-sm">
                            Pointer i
                          </span>
                        )}
                        <span className={isCurrentPointer ? 'text-sage-dark font-black' : 'text-charcoal-dark'}>
                          {itemValue}
                        </span>
                      </motion.div>

                      {/* Memory address pointer */}
                      <span className="text-[9px] font-mono text-charcoal/60 mt-2 bg-cream px-1.5 py-0.5 rounded-lg border border-oat-border">
                        {hexAddress}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Loop state metrics */}
            <div className="bg-[#F2EBE3]/30 p-4 rounded-2xl border border-oat-border mt-6 grid grid-cols-2 gap-4">
              <div>
                <span className="text-[10px] font-mono text-charcoal/50 block uppercase">Current Loop Index i:</span>
                <span className="text-sm font-mono font-bold text-charcoal-dark">
                  {currentArrayStepData.index === -1 ? 'None (Pre-loop)' : currentArrayStepData.index === 5 ? 'None (Completed)' : currentArrayStepData.index}
                </span>
              </div>
              <div>
                <span className="text-[10px] font-mono text-charcoal/50 block uppercase">
                  {arrayAlgo === 'max' ? 'Identified Max Value:' : 'Array Traversal Status:'}
                </span>
                <span className="text-sm font-mono font-bold text-charcoal-dark">
                  {arrayAlgo === 'max' ? (currentArrayStepData as any).max : arrayStep === 6 ? 'Completed' : 'Modifying...'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'recursion' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Controls Pane */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white p-5 rounded-3xl shadow-sm border border-oat-border space-y-4">
              <h4 className="font-display text-base font-bold text-charcoal-dark">Recursion call: <code>factorial(3)</code></h4>
              
              <div className="bg-[#2D2A26] p-4 rounded-2xl font-mono text-xs text-charcoal/30">
                <span className="text-charcoal/40 font-semibold">// C Recursive Function</span>
                <pre className="mt-1 text-[#E6DED5]/80">
{`int factorial(int n) {
    if (n <= 1) return 1; // Base case
    return n * factorial(n - 1);
}`}
                </pre>
              </div>

              {/* Step navigators */}
              <div className="flex justify-between items-center pt-2">
                <button
                  id="btn-rec-prev"
                  disabled={recursionStep === 0}
                  onClick={() => setRecursionStep(recursionStep - 1)}
                  className="px-3 py-1.5 bg-oat hover:bg-oat-border text-charcoal text-xs rounded-xl disabled:opacity-50"
                >
                  Back
                </button>
                <span className="text-xs font-mono text-charcoal/50">Step {recursionStep + 1} of {recursionSteps.length}</span>
                <button
                  id="btn-rec-next"
                  disabled={recursionStep === recursionSteps.length - 1}
                  onClick={() => setRecursionStep(recursionStep + 1)}
                  className="px-3 py-1.5 bg-sage hover:bg-sage-dark text-white text-xs font-semibold rounded-xl disabled:opacity-50 flex items-center gap-1 shadow-sm shadow-sage/10"
                >
                  Next Frame <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="bg-sage/10 p-5 rounded-3xl border border-oat-border/70">
              <h5 className="text-xs font-bold uppercase tracking-wider text-sage-dark">Stack Explanation</h5>
              <p className="text-charcoal-dark text-xs mt-1 leading-relaxed">{recursionSteps[recursionStep].explanation}</p>
            </div>
          </div>

          {/* Right Column: Stack Visualizer (LIFO) */}
          <div className="lg:col-span-7 bg-white p-6 rounded-3xl shadow-sm border border-oat-border flex flex-col justify-between min-h-[350px]">
            <div>
              <div className="flex justify-between items-center mb-6">
                <h4 className="font-display text-sm font-bold text-charcoal-dark">CPU Thread Execution Stack (Memory Segment)</h4>
                <span className="text-[10px] bg-clay/10 text-clay border border-clay/25 px-2.5 py-1 rounded-full font-mono font-bold">Last In, First Out (LIFO)</span>
              </div>

              {/* Stack container with bounds */}
              <div className="border-4 border-dashed border-oat-border/60 bg-oat/20 rounded-3xl p-6 flex flex-col-reverse justify-start items-center gap-3 min-h-[220px]">
                {recursionSteps[recursionStep].stack.length === 0 ? (
                  <div className="text-charcoal/60 text-xs italic py-10 text-center">
                    Stack Frame Empty (All frames popped back to main)<br/>
                    <strong className="text-sage text-sm mt-2 block">Final returned value: 6</strong>
                  </div>
                ) : (
                  recursionSteps[recursionStep].stack.map((frame, index) => {
                    const isFocus = frame.state === 'active' || frame.state === 'waiting';
                    return (
                      <motion.div
                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        key={frame.name}
                        className={`w-full max-w-sm p-3.5 rounded-2xl border-2 flex justify-between items-center shadow-sm ${
                          isFocus
                            ? 'bg-sage/10 border-sage text-sage-dark'
                            : 'bg-white border-oat-border text-charcoal/65'
                        }`}
                      >
                        <div>
                          <span className="text-[10px] font-mono block opacity-60">Activation Frame</span>
                          <span className={`font-mono text-sm font-semibold ${isFocus ? 'text-sage-dark' : 'text-charcoal-dark'}`}>{frame.name}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] font-mono block opacity-60">Parameters</span>
                          <span className="font-mono text-xs font-bold">{frame.param}</span>
                        </div>
                        <div className={`pl-3 border-l ${isFocus ? 'border-sage/30' : 'border-oat-border'}`}>
                          <span className="text-[9px] font-mono block opacity-60">State</span>
                          <span className={`text-[10px] font-bold ${frame.state === 'active' ? 'text-clay font-black' : 'text-charcoal/50'}`}>
                            {frame.state.toUpperCase()}
                          </span>
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </div>
            </div>

            <div className="text-center text-[10px] text-charcoal/50 italic mt-4">
              Stack memory grows downwards towards the Heap. High frames remain paused until sub-calls pop.
            </div>
          </div>
        </div>
      )}

      {activeTab === 'passing' && (
        <div className="space-y-6">
          {/* Top selection bar */}
          <div className="flex gap-2 max-w-sm mx-auto p-1 bg-oat rounded-xl">
            <button
              id="pass-val"
              onClick={() => setPassingMode('value')}
              className={`flex-1 text-center py-1.5 text-xs font-semibold rounded-lg transition-all ${
                passingMode === 'value' ? 'bg-white text-charcoal-dark shadow-sm' : 'text-charcoal/70 hover:text-charcoal-dark'
              }`}
            >
              Call by Value (Copy)
            </button>
            <button
              id="pass-ref"
              onClick={() => setPassingMode('reference')}
              className={`flex-1 text-center py-1.5 text-xs font-semibold rounded-lg transition-all ${
                passingMode === 'reference' ? 'bg-white text-charcoal-dark shadow-sm' : 'text-charcoal/70 hover:text-charcoal-dark'
              }`}
            >
              Call by Reference (Pointer)
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Visual simulation box */}
            <div className="bg-white p-6 rounded-3xl border border-oat-border flex flex-col justify-between">
              <div>
                <h4 className="font-display text-sm font-bold text-charcoal-dark mb-4">
                  Visual Execution Map
                </h4>

                {passingMode === 'value' ? (
                  <div className="space-y-6 py-4">
                    {/* Variable original in main */}
                    <div className="flex items-center justify-between p-4 bg-oat/35 rounded-2xl border border-oat-border/75">
                      <div>
                        <span className="text-[10px] font-mono block text-charcoal/50">Main Stack Variable</span>
                        <span className="font-mono text-sm font-bold text-charcoal-dark">int x = 10;</span>
                      </div>
                      <div className="w-12 h-12 bg-oat text-charcoal-dark font-mono font-bold rounded-xl flex items-center justify-center shadow-inner border border-oat-border">
                        10
                      </div>
                    </div>

                    <div className="flex justify-center text-oat-border">
                      <ChevronRight className="rotate-90 w-5 h-5" />
                    </div>

                    {/* Function call clone */}
                    <div className="p-4 bg-clay/10 rounded-2xl border border-clay/40 flex justify-between items-center relative">
                      <span className="absolute -top-2.5 right-4 bg-clay text-white text-[9px] px-1.5 py-0.5 rounded-full uppercase shadow-sm font-bold">
                        Duplicate Copy Created
                      </span>
                      <div>
                        <span className="text-[10px] font-mono block text-clay">Inside modifyVal(int val)</span>
                        <span className="font-mono text-sm font-bold text-charcoal-dark">val = 20;</span>
                      </div>
                      <div className="flex gap-2 items-center">
                        <span className="text-[10px] font-mono text-charcoal/40 line-through">10</span>
                        <ChevronRight className="w-3.5 h-3.5 text-charcoal/40" />
                        <div className="w-12 h-12 bg-clay text-white font-mono font-bold rounded-xl flex items-center justify-center shadow-md">
                          20
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-rose-50/55 border border-rose-100 text-rose-800 rounded-2xl text-xs flex gap-2">
                      <HelpCircle className="w-4 h-4 shrink-0" />
                      <span><strong>Outcome:</strong> When the function returns, the temporary copy <code>val</code> is destroyed. The original variable <code>x</code> inside the main frame is <strong>unmodified (remains 10)</strong>.</span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6 py-4">
                    {/* Variable original in main */}
                    <div className="flex items-center justify-between p-4 bg-oat/35 rounded-2xl border border-oat-border relative">
                      <div>
                        <span className="text-[10px] font-mono block text-charcoal/50">Main Stack Variable</span>
                        <span className="font-mono text-sm font-bold text-charcoal-dark">int x = 10;</span>
                        <span className="text-[9px] font-mono block text-charcoal/50">Address: 0x7FFE04</span>
                      </div>
                      {/* Arrow / Connection */}
                      <div className="flex gap-3 items-center">
                        <div className="w-12 h-12 bg-sage text-white font-mono font-bold rounded-xl flex items-center justify-center shadow-md">
                          20
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-center text-oat-border">
                      <ChevronRight className="rotate-90 w-5 h-5" />
                    </div>

                    {/* Function call clone */}
                    <div className="p-4 bg-sage/15 rounded-2xl border border-sage/40 flex justify-between items-center relative">
                      <span className="absolute -top-2.5 right-4 bg-sage text-white text-[9px] px-1.5 py-0.5 rounded-full uppercase shadow-sm font-bold">
                        Pointer Points to Original
                      </span>
                      <div>
                        <span className="text-[10px] font-mono block text-sage-dark">Inside modifyRef(int* ptr)</span>
                        <span className="font-mono text-sm font-bold text-charcoal-dark">*ptr = 20;</span>
                      </div>
                      <div className="w-24 h-12 bg-oat text-charcoal-dark border border-oat-border rounded-xl flex flex-col items-center justify-center text-[10px] font-mono font-semibold">
                        <span className="font-bold text-sage">ptr variable</span>
                        <span>Holds: 0x7FFE04</span>
                      </div>
                    </div>

                    <div className="p-3 bg-sage/10 border border-sage/20 text-sage-dark rounded-2xl text-xs flex gap-2">
                      <Check className="w-4 h-4 shrink-0" />
                      <span><strong>Outcome:</strong> Instead of duplicating the integer, we pass the <strong>memory address</strong> of <code>x</code>. Edits made inside the function dereference the pointer and alter the original memory block directly. Original variable <code>x</code> <strong>becomes 20</strong>!</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Code snippets */}
            <div className="bg-[#2D2A26] p-6 rounded-3xl shadow-md border border-oat-border/25 font-mono text-xs text-charcoal/30">
              <div className="pb-3 border-b border-oat-border/15 mb-4 flex justify-between items-center">
                <span className="text-[#E6DED5]/80">Syntax Comparison</span>
                <span className="text-[10px] bg-charcoal/20 text-[#D4A373] px-2 py-0.5 rounded">Pointer vs. Copy</span>
              </div>
              
              {passingMode === 'value' ? (
                <pre className="space-y-2 overflow-x-auto text-[#E6DED5]/80">
{`void modifyVal(int val) {
    val = 20; // Only changes local copy!
}

int main() {
    int x = 10;
    modifyVal(x);
    printf("%d", x); // Prints 10
    return 0;
}`}
                </pre>
              ) : (
                <pre className="space-y-2 overflow-x-auto text-[#E6DED5]/80">
{`void modifyRef(int* ptr) {
    *ptr = 20; // Modifies value at address!
}

int main() {
    int x = 10;
    modifyRef(&x); // Pass address using &
    printf("%d", x); // Prints 20
    return 0;
}`}
                </pre>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
