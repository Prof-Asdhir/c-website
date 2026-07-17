/**
 * Types and Interfaces for C & C++ Programming Tutor
 */

export interface Unit {
  id: string;
  number: number;
  title: string;
  hours: number;
  description: string;
  topics: string[];
}

export interface MemoryCell {
  address: number; // Decimal address
  hexAddress: string; // Hex format e.g. "0x7ffee3"
  name: string; // Variable name (or empty if unused/padding)
  type: string; // Data type e.g. "int", "char", "int*"
  value: string | number; // Current stored value
  sizeInBytes: number;
  isPointer: boolean;
  pointsTo?: number; // Address this pointer points to, if any
  isHighlighted?: boolean;
  isActive?: boolean;
}

export interface StackFrame {
  id: string;
  functionName: string;
  parameters: { name: string; type: string; value: string | number }[];
  localVariables: { name: string; type: string; value: string | number }[];
  returnValue?: string | number;
  depth: number;
  isActive: boolean;
}

export interface FlowchartBlock {
  id: string;
  type: 'start' | 'process' | 'decision' | 'input-output' | 'end';
  text: string;
  highlighted: boolean;
  nextId?: string;
  yesId?: string;
  noId?: string;
}

export interface InheritNode {
  name: string;
  type: string; // "Base", "Derived", "Multiple Base", etc.
  properties: string[];
  methods: string[];
  children?: InheritNode[];
}
