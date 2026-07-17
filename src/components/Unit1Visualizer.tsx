import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, SkipForward, RotateCcw, ArrowRight, HelpCircle, CheckCircle2, Cpu } from 'lucide-react';

interface VariableState {
  [key: string]: number | string;
}

interface Step {
  codeLine: number;
  flowNodeId: string;
  variables: VariableState;
  terminal: string[];
  explanation: string;
}

export default function Unit1Visualizer() {
  const [activeTab, setActiveTab] = useState<'ifelse' | 'loop'>('ifelse');
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  // IF-ELSE DATA
  const ifelseCode = [
    "#include <stdio.h>",
    "int main() {",
    "    int a = 15;",
    "    int b = 24;",
    "    int max;",
    "    if (a > b) {",
    "        max = a;",
    "    } else {",
    "        max = b;",
    "    }",
    "    printf(\"Max is %d\\n\", max);",
    "    return 0;",
    "}"
  ];

  const ifelseNodes = [
    { id: 'start', type: 'terminal', label: 'Start', text: 'int main()' },
    { id: 'init', type: 'process', label: 'Initialize Variables', text: 'a = 15, b = 24' },
    { id: 'decision', type: 'decision', label: 'Condition: Is a > b?', text: '15 > 24 ?' },
    { id: 'ifbranch', type: 'process', label: 'True Branch', text: 'max = a (15)' },
    { id: 'elsebranch', type: 'process', label: 'False Branch', text: 'max = b (24)' },
    { id: 'output', type: 'io', label: 'Print Output', text: 'Print "Max is 24"' },
    { id: 'end', type: 'terminal', label: 'End', text: 'return 0' }
  ];

  const ifelseSteps: Step[] = [
    {
      codeLine: 1,
      flowNodeId: 'start',
      variables: {},
      terminal: [],
      explanation: "Execution starts in the main() function. The CPU initializes the program stack frame."
    },
    {
      codeLine: 2,
      flowNodeId: 'init',
      variables: { a: 15 },
      terminal: [],
      explanation: "Allocating space for variable 'a' and assigning the constant value 15."
    },
    {
      codeLine: 3,
      flowNodeId: 'init',
      variables: { a: 15, b: 24 },
      terminal: [],
      explanation: "Allocating space for variable 'b' and assigning the value 24."
    },
    {
      codeLine: 4,
      flowNodeId: 'init',
      variables: { a: 15, b: 24, max: '?' },
      terminal: [],
      explanation: "Variable 'max' is declared but currently contains a garbage value."
    },
    {
      codeLine: 5,
      flowNodeId: 'decision',
      variables: { a: 15, b: 24, max: '?' },
      terminal: [],
      explanation: "Evaluating condition (a > b) which translates to (15 > 24). This is FALSE."
    },
    {
      codeLine: 7,
      flowNodeId: 'elsebranch',
      variables: { a: 15, b: 24, max: '?' },
      terminal: [],
      explanation: "Because the condition is FALSE, execution branches into the 'else' block."
    },
    {
      codeLine: 8,
      flowNodeId: 'elsebranch',
      variables: { a: 15, b: 24, max: 24 },
      terminal: [],
      explanation: "Assigning the value of 'b' (24) to 'max'."
    },
    {
      codeLine: 10,
      flowNodeId: 'output',
      variables: { a: 15, b: 24, max: 24 },
      terminal: ["Max is 24"],
      explanation: "Calling printf() to send 'Max is 24' to stdout (standard terminal output)."
    },
    {
      codeLine: 11,
      flowNodeId: 'end',
      variables: { a: 15, b: 24, max: 24 },
      terminal: ["Max is 24", "[Process completed with exit code 0]"],
      explanation: "Returning 0 from main(). The program terminates successfully and cleans up memory."
    }
  ];

  // LOOP DATA
  const loopCode = [
    "#include <stdio.h>",
    "int main() {",
    "    int sum = 0;",
    "    for (int i = 1; i <= 3; i++) {",
    "        sum += i;",
    "    }",
    "    printf(\"Sum: %d\\n\", sum);",
    "    return 0;",
    "}"
  ];

  const loopNodes = [
    { id: 'start', type: 'terminal', label: 'Start', text: 'int main()' },
    { id: 'init', type: 'process', label: 'Init Loop State', text: 'sum = 0, i = 1' },
    { id: 'decision', type: 'decision', label: 'Loop Check: i <= 3?', text: 'i <= 3' },
    { id: 'body', type: 'process', label: 'Add to Sum', text: 'sum += i' },
    { id: 'increment', type: 'process', label: 'Increment Counter', text: 'i++' },
    { id: 'output', type: 'io', label: 'Print Total', text: 'Print Sum' },
    { id: 'end', type: 'terminal', label: 'End', text: 'return 0' }
  ];

  const loopSteps: Step[] = [
    {
      codeLine: 1,
      flowNodeId: 'start',
      variables: {},
      terminal: [],
      explanation: "Starting main() function execution."
    },
    {
      codeLine: 2,
      flowNodeId: 'init',
      variables: { sum: 0 },
      explanation: "Initializing 'sum' to accumulator starting value 0.",
      terminal: []
    },
    {
      codeLine: 3,
      flowNodeId: 'init',
      variables: { sum: 0, i: 1 },
      explanation: "For loop initialization: declaring 'i' and setting it to 1.",
      terminal: []
    },
    {
      codeLine: 3,
      flowNodeId: 'decision',
      variables: { sum: 0, i: 1 },
      explanation: "Condition Check: (i <= 3) -> (1 <= 3). It is TRUE, entering loop body.",
      terminal: []
    },
    {
      codeLine: 4,
      flowNodeId: 'body',
      variables: { sum: 1, i: 1 },
      explanation: "Adding i (1) to sum. New sum = 0 + 1 = 1.",
      terminal: []
    },
    {
      codeLine: 3,
      flowNodeId: 'increment',
      variables: { sum: 1, i: 2 },
      explanation: "Increment phase: i++ increases counter from 1 to 2.",
      terminal: []
    },
    {
      codeLine: 3,
      flowNodeId: 'decision',
      variables: { sum: 1, i: 2 },
      explanation: "Condition Check: (2 <= 3). It is TRUE, entering loop body for iteration 2.",
      terminal: []
    },
    {
      codeLine: 4,
      flowNodeId: 'body',
      variables: { sum: 3, i: 2 },
      explanation: "Adding i (2) to sum. New sum = 1 + 2 = 3.",
      terminal: []
    },
    {
      codeLine: 3,
      flowNodeId: 'increment',
      variables: { sum: 3, i: 3 },
      explanation: "Increment phase: i++ increases counter from 2 to 3.",
      terminal: []
    },
    {
      codeLine: 3,
      flowNodeId: 'decision',
      variables: { sum: 3, i: 3 },
      explanation: "Condition Check: (3 <= 3). It is TRUE, entering loop body for iteration 3.",
      terminal: []
    },
    {
      codeLine: 4,
      flowNodeId: 'body',
      variables: { sum: 6, i: 3 },
      explanation: "Adding i (3) to sum. New sum = 3 + 3 = 6.",
      terminal: []
    },
    {
      codeLine: 3,
      flowNodeId: 'increment',
      variables: { sum: 6, i: 4 },
      explanation: "Increment phase: i++ increases counter from 3 to 4.",
      terminal: []
    },
    {
      codeLine: 3,
      flowNodeId: 'decision',
      variables: { sum: 6, i: 4 },
      explanation: "Condition Check: (4 <= 3). This is FALSE. The loop terminates.",
      terminal: []
    },
    {
      codeLine: 6,
      flowNodeId: 'output',
      variables: { sum: 6, i: 4 },
      explanation: "Exited loop. Printf displays the cumulative sum output of 6.",
      terminal: ["Sum: 6"]
    },
    {
      codeLine: 7,
      flowNodeId: 'end',
      variables: { sum: 6, i: 4 },
      explanation: "Main terminates. Clean termination code sent back.",
      terminal: ["Sum: 6", "[Process completed with exit code 0]"]
    }
  ];

  const currentSteps = activeTab === 'ifelse' ? ifelseSteps : loopSteps;
  const currentCode = activeTab === 'ifelse' ? ifelseCode : loopCode;
  const currentNodes = activeTab === 'ifelse' ? ifelseNodes : loopNodes;
  const currentStep = currentSteps[currentStepIndex];

  const handleNext = () => {
    if (currentStepIndex < currentSteps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
    }
  };

  const handleReset = () => {
    setCurrentStepIndex(0);
  };

  const switchTab = (tab: 'ifelse' | 'loop') => {
    setActiveTab(tab);
    setCurrentStepIndex(0);
  };

  return (
    <div id="unit-1-root" className="space-y-6">
      {/* Header Info */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-oat-border">
        <h3 className="font-display text-2xl font-bold text-charcoal-dark flex items-center gap-2">
          <Cpu className="text-sage w-6 h-6 animate-pulse" />
          Unit 1 Interactive Visualizer: Flow & Control Structures
        </h3>
        <p className="text-charcoal/90 mt-2 max-w-3xl text-sm leading-relaxed">
          Procedural programming relies on stepping line-by-line, evaluating constraints, and branching logic.
          Select an algorithm below to see exactly how variables change in CPU registers and flowcharts update.
        </p>

        {/* Tab Selection */}
        <div className="flex gap-2 mt-4 p-1 bg-oat rounded-xl max-w-md">
          <button
            id="tab-ifelse"
            onClick={() => switchTab('ifelse')}
            className={`flex-1 text-center py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'ifelse'
                ? 'bg-white text-charcoal-dark shadow-sm'
                : 'text-charcoal/70 hover:text-charcoal-dark'
            }`}
          >
            Branching (if-else)
          </button>
          <button
            id="tab-loop"
            onClick={() => switchTab('loop')}
            className={`flex-1 text-center py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'loop'
                ? 'bg-white text-charcoal-dark shadow-sm'
                : 'text-charcoal/70 hover:text-charcoal-dark'
            }`}
          >
            Looping (for-loop)
          </button>
        </div>
      </div>

      {/* Simulator Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Code Editor & Watch variables */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Code Viewer */}
          <div className="bg-[#2D2A26] rounded-3xl p-5 shadow-md border border-oat-border/10 overflow-hidden">
            <div className="flex justify-between items-center pb-3 border-b border-oat-border/10 mb-4">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-400 block"></span>
                <span className="w-3 h-3 rounded-full bg-clay block"></span>
                <span className="w-3 h-3 rounded-full bg-sage block"></span>
              </div>
              <span className="text-[11px] font-mono text-charcoal/40">main.c</span>
            </div>

            <div className="font-mono text-xs overflow-x-auto space-y-1 text-[#E6DED5]/80 leading-relaxed">
              {currentCode.map((line, idx) => {
                const isActive = idx === currentStep.codeLine;
                return (
                  <div
                    key={idx}
                    className={`flex items-center w-full px-2 py-0.5 rounded transition-all ${
                      isActive ? 'bg-sage/20 text-white border-l-2 border-sage font-bold' : ''
                    }`}
                  >
                    <span className="w-6 text-charcoal/50 text-right mr-4 select-none">{idx + 1}</span>
                    <pre className="whitespace-pre">{line}</pre>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Watch Variables State */}
          <div className="bg-white rounded-3xl p-5 shadow-sm border border-oat-border">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal/50 mb-3">
              CPU Stack Frame Watch List
            </h4>
            {Object.keys(currentStep.variables).length === 0 ? (
              <p className="text-charcoal/60 text-xs italic">No variables allocated yet. Step forward to declare.</p>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {Object.entries(currentStep.variables).map(([name, val]) => (
                  <div
                    key={name}
                    className="p-3 bg-cream rounded-xl border border-oat-border flex justify-between items-center"
                  >
                    <div>
                      <span className="text-[10px] font-mono text-charcoal/50 block">Variable</span>
                      <span className="font-mono text-sm font-semibold text-charcoal-dark">{name}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-mono text-charcoal/50 block">Value</span>
                      <span className={`font-mono text-sm font-bold ${val === '?' ? 'text-clay animate-pulse' : 'text-charcoal-dark'}`}>
                        {val}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Flowchart & Explanation */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          
          {/* Controls Bar */}
          <div className="bg-white p-4 rounded-3xl shadow-sm border border-oat-border flex justify-between items-center">
            <div className="flex gap-2">
              <button
                id="btn-prev"
                onClick={handlePrev}
                disabled={currentStepIndex === 0}
                className="p-2 bg-oat hover:bg-oat-border disabled:opacity-50 text-charcoal rounded-xl transition-all"
                title="Previous step"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                id="btn-next"
                onClick={handleNext}
                disabled={currentStepIndex === currentSteps.length - 1}
                className="px-4 py-2 bg-sage hover:bg-sage-dark disabled:opacity-50 text-white font-semibold text-xs rounded-xl flex items-center gap-1.5 transition-all shadow-sm shadow-sage/10"
              >
                Next Instruction <SkipForward className="w-3.5 h-3.5" />
              </button>
              <button
                id="btn-reset"
                onClick={handleReset}
                className="p-2 text-xs font-semibold text-charcoal/80 hover:text-sage-dark"
              >
                Reset Flow
              </button>
            </div>
            <span className="text-xs font-mono text-charcoal/50">
              Step {currentStepIndex + 1} of {currentSteps.length}
            </span>
          </div>

          {/* Interactive Flowchart Diagram */}
          <div className="bg-oat/20 border border-oat-border rounded-3xl p-6 min-h-[340px] flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute top-3 left-3 bg-white px-2 py-1 rounded-lg border border-oat-border text-[10px] font-mono text-charcoal/50">
              Interactive Execution Tree
            </div>

            <div className="flex flex-col items-center gap-4 w-full max-w-md py-4">
              {currentNodes.map((node, index) => {
                const isActive = currentStep.flowNodeId === node.id;
                
                // Styling based on node type
                let nodeStyles = "";
                if (node.type === 'terminal') {
                  nodeStyles = "rounded-full px-5 py-1.5 text-xs font-semibold border-2";
                } else if (node.type === 'decision') {
                  nodeStyles = "rotate-45 w-24 h-24 flex items-center justify-center border-2 p-1 text-center";
                } else if (node.type === 'io') {
                  nodeStyles = "skew-x-12 px-6 py-2 border-2 rounded-xl";
                } else {
                  nodeStyles = "rounded-xl px-6 py-2.5 border-2 text-center";
                }

                // Color overrides
                const activeColor = isActive
                  ? 'bg-sage text-white border-sage-dark shadow-md shadow-sage/20 scale-105'
                  : 'bg-white text-charcoal border-oat-border shadow-sm hover:border-sage';

                return (
                  <React.Fragment key={node.id}>
                    {index > 0 && (
                      <div className="flex flex-col items-center">
                        <ArrowRight className="rotate-90 text-oat-border w-4 h-4" />
                      </div>
                    )}

                    <motion.div
                      layout
                      className={`transition-all duration-300 ${nodeStyles} ${activeColor} flex flex-col justify-center items-center`}
                    >
                      {node.type === 'decision' ? (
                        <div className="-rotate-45 flex flex-col items-center text-[10px] font-sans font-medium">
                          <span className={`font-bold text-[9px] uppercase tracking-wider block opacity-70 ${isActive ? 'text-white' : 'text-sage-dark'}`}>If Branch</span>
                          <span className="leading-tight">{node.text}</span>
                        </div>
                      ) : (
                        <>
                          <span className={`font-bold text-[9px] uppercase tracking-wider block opacity-60 font-mono ${isActive ? 'text-white/80' : 'text-charcoal/60'}`}>
                            {node.label}
                          </span>
                          <span className="font-mono text-xs font-semibold">{node.text}</span>
                        </>
                      )}
                    </motion.div>
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Current Explanation Block */}
          <div className="bg-sage/10 border border-oat-border/70 rounded-3xl p-5 flex gap-4">
            <div className="bg-sage text-white w-9 h-9 rounded-full flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-xs font-bold uppercase tracking-wider text-sage-dark">Step Explanation</h5>
              <p className="text-charcoal-dark text-sm leading-relaxed mt-1">{currentStep.explanation}</p>
            </div>
          </div>

          {/* Terminal Console */}
          <div className="bg-[#252321] rounded-3xl p-4 font-mono text-xs text-[#E6DED5]/80 shadow-inner border border-oat-border/10">
            <div className="flex items-center gap-1.5 pb-2 text-charcoal/40 border-b border-oat-border/10 mb-2">
              <span className="w-2 h-2 rounded-full bg-charcoal/25"></span>
              <span>Virtual Standard Output (stdout)</span>
            </div>
            <div className="space-y-1 h-20 overflow-y-auto">
              {currentStep.terminal.length === 0 ? (
                <span className="text-charcoal/50 italic">No output received yet. Program running...</span>
              ) : (
                currentStep.terminal.map((out, idx) => (
                  <div key={idx} className={out.startsWith('[') ? 'text-charcoal/40' : 'text-sage font-bold'}>
                    {out.startsWith('[') ? '' : '$ '}
                    {out}
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
