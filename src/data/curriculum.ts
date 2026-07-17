import { Unit } from '../types';

export const UNITS: Unit[] = [
  {
    id: "unit1",
    number: 1,
    title: "Introduction to C Programming",
    hours: 10,
    description: "Build a strong foundation in computer mechanics, procedural logic, algorithms, and basic C syntax. Learn how computer systems compute, variables are declared, and logic bifurcated.",
    topics: [
      "Components of computer systems & types of computers",
      "Algorithms, pseudocode, and flowchart standards",
      "Overview of C, basic structure of a C program",
      "Constants, variables, and data type declarations",
      "Expressions, operators, and operator precedence",
      "Standard input/output statements (printf, scanf)",
      "Selection statements, compound statements, conditions (if, if-else, switch)",
      "Looping constructs (for, while, do-while), break & continue"
    ]
  },
  {
    id: "unit2",
    number: 2,
    title: "Arrays and Functions",
    hours: 8,
    description: "Learn how to structure contiguous data in memory and break down complex logic into reusable functions. Deep dive into execution flow, argument passing, and recursive call structures.",
    topics: [
      "1D and 2D arrays (declaration, initialization, accessing)",
      "Array manipulation & searching/sorting logic in C",
      "Functions: prototypes, definition, and calls",
      "Parameter passing: Call by Value vs. Call by Reference",
      "Variable scope (local, global, static) & storage classes",
      "Recursion: principles and stack layout",
      "Visualizing recursive call depth and return values"
    ]
  },
  {
    id: "unit3",
    number: 3,
    title: "Pointers and Memory Management in C",
    hours: 9,
    description: "De-mystify the ultimate super-power of the C programming language: direct memory access. Explore pointers, reference resolution, arithmetic boundaries, and heap allocation.",
    topics: [
      "Pointers and physical memory addresses",
      "Dereferencing operations (*) and address-of operations (&)",
      "Pointer arithmetic & scale factors based on type sizes",
      "Relationships between pointers and arrays",
      "Dynamic Memory Allocation on the Heap (malloc, calloc, realloc, free)",
      "Pointers to functions & double pointers (char**)"
    ]
  },
  {
    id: "unit4",
    number: 4,
    title: "Structure and Union",
    hours: 8,
    description: "Design custom data types to group heterogeneous attributes. Master structural memory layouts, padding rules, and the memory sharing capabilities of Unions.",
    topics: [
      "Defining structures & creating user-defined types (struct)",
      "Declaring struct variables, initializing & member access (.)",
      "Nested structures and arrays of structures",
      "Memory alignment & byte padding in structures",
      "Unions: core concept, syntax, and shared memory mapping",
      "Memory efficiency comparison: Struct vs. Union"
    ]
  },
  {
    id: "unit5",
    number: 5,
    title: "Introduction to C++ & OOP",
    hours: 10,
    description: "Bridge the gap from procedural structures to the Object-Oriented paradigm. Model real-world systems using class syntax, encapsulation, and inheritance trees.",
    topics: [
      "Procedural paradigm vs. Object-Oriented Programming (OOP)",
      "Core principles: Encapsulation, Abstraction, Inheritance, Polymorphism",
      "Specifying C++ classes, private/public access specifiers, creating objects",
      "Constructors (default, parameterized, copy) & destructors",
      "Method overloading & operator overloading",
      "Inheritance structures: Single, Multiple, Multilevel, Hierarchical, Hybrid",
      "Method overriding & virtual functions (polymorphism)",
      "Friend functions & static class members"
    ]
  }
];
