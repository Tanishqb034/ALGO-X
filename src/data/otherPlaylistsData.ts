export interface PlaylistVideo {
  index: number;
  title: string;
  duration?: string;
  youtubeUrl: string;
}

export interface PlaylistModule {
  id: string;
  title: string;
  videoCount: number;
  startIndex: number;
  videos: PlaylistVideo[];
}

export interface DsaPlaylistData {
  id: string;
  title: string;
  creator: string;
  description: string;
  playlistUrl: string;
  storageKey: string;
  modules: PlaylistModule[];
}

// 1. Shradha Khapra DSA Playlist
const SHRADHA_PLAYLIST_BASE = 'https://www.youtube.com/watch?v=VTLCoHnyACE&list=PLfqMhTWNBTe137I_EPQd34TsgV6IO55pt';
const makeShradhaUrl = (index: number) => `${SHRADHA_PLAYLIST_BASE}&index=${index}`;

export const SHRADHA_KHAPRA_PLAYLIST: DsaPlaylistData = {
  id: 'shradha-khapra',
  title: 'Shradha Khapra DSA Interview Preparation Playlist',
  creator: 'Shradha Khapra',
  description: 'The Complete C++ DSA Placement Course by Shradha Khapra (Apna College) is a step-by-step roadmap to master DSA for top tech placements. Covers fundamental C++, Flowcharts, Loops, Functions, Arrays, Searching & Sorting, Strings, Bit Manipulation, OOPs, Recursion, Backtracking, Linked Lists, Stacks, Queues, Binary Trees, BSTs, Heaps, Hashing, Tries, Graphs, and Dynamic Programming.',
  playlistUrl: SHRADHA_PLAYLIST_BASE,
  storageKey: 'algox_shradha_khapra_completed',
  modules: [
    {
      id: 'sk-basics',
      title: 'C++ Basics, Flowcharts & Pseudo-code',
      videoCount: 4,
      startIndex: 1,
      videos: [
        { index: 1, title: 'Lecture 1: Introduction to Programming, Flowcharts & Pseudo-code', duration: '45 mins', youtubeUrl: makeShradhaUrl(1) },
        { index: 2, title: 'Lecture 2: Variables, Data Types & Operators in C++', duration: '50 mins', youtubeUrl: makeShradhaUrl(2) },
        { index: 3, title: 'Lecture 3: Conditional Statements (If-Else & Switch)', duration: '48 mins', youtubeUrl: makeShradhaUrl(3) },
        { index: 4, title: 'Lecture 4: Loops in C++ (While, For, Do-While)', duration: '55 mins', youtubeUrl: makeShradhaUrl(4) }
      ]
    },
    {
      id: 'sk-patterns',
      title: 'Patterns & Functions in C++',
      videoCount: 4,
      startIndex: 5,
      videos: [
        { index: 5, title: 'Lecture 5: Pattern Problems in C++ Part 1', duration: '1 hr 02 mins', youtubeUrl: makeShradhaUrl(5) },
        { index: 6, title: 'Lecture 6: Advanced Pattern Problems Part 2 (Butterfly & Diamond)', duration: '58 mins', youtubeUrl: makeShradhaUrl(6) },
        { index: 7, title: 'Lecture 7: Functions & Parameters in C++', duration: '52 mins', youtubeUrl: makeShradhaUrl(7) },
        { index: 8, title: 'Lecture 8: Binary Number System & Bitwise Conversions', duration: '48 mins', youtubeUrl: makeShradhaUrl(8) }
      ]
    },
    {
      id: 'sk-arrays',
      title: 'Arrays & Subarrays',
      videoCount: 5,
      startIndex: 9,
      videos: [
        { index: 9, title: 'Lecture 9: Introduction to Arrays in C++ | Linear Search', duration: '55 mins', youtubeUrl: makeShradhaUrl(9) },
        { index: 10, title: 'Lecture 10: Binary Search Algorithm & Dry Run', duration: '50 mins', youtubeUrl: makeShradhaUrl(10) },
        { index: 11, title: 'Lecture 11: Reverse an Array & Print All Subarrays', duration: '45 mins', youtubeUrl: makeShradhaUrl(11) },
        { index: 12, title: 'Lecture 12: Max Subarray Sum (Brute Force, Prefix Sum, Kadane\'s Algorithm)', duration: '1 hr 12 mins', youtubeUrl: makeShradhaUrl(12) },
        { index: 13, title: 'Lecture 13: Buy and Sell Stocks & Trapping Rainwater (Arrays FAQ)', duration: '1 hr 18 mins', youtubeUrl: makeShradhaUrl(13) }
      ]
    },
    {
      id: 'sk-sorting',
      title: 'Basic & Advanced Sorting Algorithms',
      videoCount: 4,
      startIndex: 14,
      videos: [
        { index: 14, title: 'Lecture 14: Bubble Sort Explained with Code', duration: '42 mins', youtubeUrl: makeShradhaUrl(14) },
        { index: 15, title: 'Lecture 15: Selection Sort with Code & Analysis', duration: '40 mins', youtubeUrl: makeShradhaUrl(15) },
        { index: 16, title: 'Lecture 16: Insertion Sort with Code & Dry Run', duration: '45 mins', youtubeUrl: makeShradhaUrl(16) },
        { index: 17, title: 'Lecture 17: Counting Sort & Inbuilt Sort Function', duration: '38 mins', youtubeUrl: makeShradhaUrl(17) }
      ]
    },
    {
      id: 'sk-2d-arrays',
      title: '2D Arrays & Matrices',
      videoCount: 3,
      startIndex: 18,
      videos: [
        { index: 18, title: 'Lecture 18: 2D Arrays Introduction & Spiral Matrix Traversal', duration: '1 hr 05 mins', youtubeUrl: makeShradhaUrl(18) },
        { index: 19, title: 'Lecture 19: Diagonal Sum & Search in Sorted 2D Matrix (Staircase Search)', duration: '55 mins', youtubeUrl: makeShradhaUrl(19) },
        { index: 20, title: 'Lecture 20: 2D Arrays LeetCode Practice Questions', duration: '50 mins', youtubeUrl: makeShradhaUrl(20) }
      ]
    },
    {
      id: 'sk-strings',
      title: 'Strings & Character Arrays',
      videoCount: 3,
      startIndex: 21,
      videos: [
        { index: 21, title: 'Lecture 21: Strings, Character Arrays & Palindrome Check', duration: '58 mins', youtubeUrl: makeShradhaUrl(21) },
        { index: 22, title: 'Lecture 22: Shortest Path, Substrings & String Compression', duration: '52 mins', youtubeUrl: makeShradhaUrl(22) },
        { index: 23, title: 'Lecture 23: Valid Anagrams & Inbuilt String Functions', duration: '48 mins', youtubeUrl: makeShradhaUrl(23) }
      ]
    },
    {
      id: 'sk-bitmask',
      title: 'Bit Manipulation',
      videoCount: 3,
      startIndex: 24,
      videos: [
        { index: 24, title: 'Lecture 24: Bitwise Operators (AND, OR, XOR, NOT, Shift Operators)', duration: '50 mins', youtubeUrl: makeShradhaUrl(24) },
        { index: 25, title: 'Lecture 25: Get, Set, Clear, Update Ith Bit & Power of 2 Check', duration: '55 mins', youtubeUrl: makeShradhaUrl(25) },
        { index: 26, title: 'Lecture 26: Count Set Bits & Fast Exponentiation using Bit Manipulation', duration: '45 mins', youtubeUrl: makeShradhaUrl(26) }
      ]
    },
    {
      id: 'sk-oops',
      title: 'Object-Oriented Programming (OOPs)',
      videoCount: 3,
      startIndex: 27,
      videos: [
        { index: 27, title: 'Lecture 27: OOPs in C++ (Classes, Objects, Access Specifiers, Constructors)', duration: '1 hr 15 mins', youtubeUrl: makeShradhaUrl(27) },
        { index: 28, title: 'Lecture 28: Encapsulation, Inheritance, Polymorphism & Abstraction', duration: '1 hr 20 mins', youtubeUrl: makeShradhaUrl(28) },
        { index: 29, title: 'Lecture 29: Static Keyword, Destructors & Shallow vs Deep Copy', duration: '52 mins', youtubeUrl: makeShradhaUrl(29) }
      ]
    },
    {
      id: 'sk-recursion',
      title: 'Recursion & Divide and Conquer',
      videoCount: 5,
      startIndex: 30,
      videos: [
        { index: 30, title: 'Lecture 30: Introduction to Recursion (Base Case, Call Stack, Factorial, Fibonacci)', duration: '1 hr 08 mins', youtubeUrl: makeShradhaUrl(30) },
        { index: 31, title: 'Lecture 31: Recursion Practice (First & Last Occurrence, Print Dec/Inc, X^N)', duration: '55 mins', youtubeUrl: makeShradhaUrl(31) },
        { index: 32, title: 'Lecture 32: Tiling Problem, Remove Duplicates in String, Friends Pairing', duration: '50 mins', youtubeUrl: makeShradhaUrl(32) },
        { index: 33, title: 'Lecture 33: Divide & Conquer (Merge Sort Implementation & Complexity)', duration: '1 hr 12 mins', youtubeUrl: makeShradhaUrl(33) },
        { index: 34, title: 'Lecture 34: Quick Sort Algorithm & Search in Rotated Sorted Array', duration: '1 hr 05 mins', youtubeUrl: makeShradhaUrl(34) }
      ]
    },
    {
      id: 'sk-backtracking',
      title: 'Backtracking',
      videoCount: 3,
      startIndex: 35,
      videos: [
        { index: 35, title: 'Lecture 35: Backtracking on Arrays & Find Subsets / Permutations', duration: '1 hr 10 mins', youtubeUrl: makeShradhaUrl(35) },
        { index: 36, title: 'Lecture 36: N-Queens Problem with Complete Visual Dry Run', duration: '1 hr 15 mins', youtubeUrl: makeShradhaUrl(36) },
        { index: 37, title: 'Lecture 37: Grid Ways & Sudoku Solver Problem in C++', duration: '1 hr 20 mins', youtubeUrl: makeShradhaUrl(37) }
      ]
    },
    {
      id: 'sk-linkedlist',
      title: 'Linked Lists',
      videoCount: 5,
      startIndex: 38,
      videos: [
        { index: 38, title: 'Lecture 38: Singly Linked List (Node, Add First/Last, Print, Remove First/Last)', duration: '1 hr 25 mins', youtubeUrl: makeShradhaUrl(38) },
        { index: 39, title: 'Lecture 39: Iterative & Recursive Search, Reverse Linked List, Remove Nth Node', duration: '1 hr 10 mins', youtubeUrl: makeShradhaUrl(39) },
        { index: 40, title: 'Lecture 40: Check Palindrome, Detect Cycle, Remove Cycle in Linked List', duration: '1 hr 15 mins', youtubeUrl: makeShradhaUrl(40) },
        { index: 41, title: 'Lecture 41: Merge Sort on Linked List & Zig-Zag Linked List', duration: '1 hr 05 mins', youtubeUrl: makeShradhaUrl(41) },
        { index: 42, title: 'Lecture 42: Doubly Linked List & Circular Linked List Implementation', duration: '55 mins', youtubeUrl: makeShradhaUrl(42) }
      ]
    },
    {
      id: 'sk-stack-queue',
      title: 'Stacks & Queues',
      videoCount: 5,
      startIndex: 43,
      videos: [
        { index: 43, title: 'Lecture 43: Stack Implementation (Array & Linked List, Push, Pop, Peek)', duration: '58 mins', youtubeUrl: makeShradhaUrl(43) },
        { index: 44, title: 'Lecture 44: Push at Bottom, Reverse String & Reverse Stack using Recursion', duration: '50 mins', youtubeUrl: makeShradhaUrl(44) },
        { index: 45, title: 'Lecture 45: Stock Span Problem, Next Greater Element, Valid Parentheses', duration: '1 hr 20 mins', youtubeUrl: makeShradhaUrl(45) },
        { index: 46, title: 'Lecture 46: Max Area in Histogram & Duplicate Parentheses Check', duration: '1 hr 10 mins', youtubeUrl: makeShradhaUrl(46) },
        { index: 47, title: 'Lecture 47: Queue Implementation (Circular Queue, Queue using 2 Stacks, Deque)', duration: '1 hr 15 mins', youtubeUrl: makeShradhaUrl(47) }
      ]
    },
    {
      id: 'sk-trees',
      title: 'Binary Trees & Binary Search Trees (BST)',
      videoCount: 6,
      startIndex: 48,
      videos: [
        { index: 48, title: 'Lecture 48: Binary Tree Build & Preorder, Inorder, Postorder, Level Order Traversals', duration: '1 hr 22 mins', youtubeUrl: makeShradhaUrl(48) },
        { index: 49, title: 'Lecture 49: Height of Tree, Count Nodes, Sum of Nodes, Diameter of Tree', duration: '1 hr 15 mins', youtubeUrl: makeShradhaUrl(49) },
        { index: 50, title: 'Lecture 50: Subtree of Another Tree, Top View of Tree, Kth Level of Tree', duration: '1 hr 10 mins', youtubeUrl: makeShradhaUrl(50) },
        { index: 51, title: 'Lecture 51: Lowest Common Ancestor (LCA), Min Distance Between Nodes, Kth Ancestor', duration: '1 hr 12 mins', youtubeUrl: makeShradhaUrl(51) },
        { index: 52, title: 'Lecture 52: Binary Search Tree (Build BST, Search, Delete Node, Print in Range)', duration: '1 hr 25 mins', youtubeUrl: makeShradhaUrl(52) },
        { index: 53, title: 'Lecture 53: Validate BST, Mirror BST, Sorted Array to Balanced BST, Size of Largest BST', duration: '1 hr 18 mins', youtubeUrl: makeShradhaUrl(53) }
      ]
    },
    {
      id: 'sk-heaps-tries',
      title: 'Heaps, Hashmaps & Tries',
      videoCount: 5,
      startIndex: 54,
      videos: [
        { index: 54, title: 'Lecture 54: Priority Queue & Heaps (Insert, Remove, Heapify, Heap Sort)', duration: '1 hr 20 mins', youtubeUrl: makeShradhaUrl(54) },
        { index: 55, title: 'Lecture 55: Connect N Ropes, Weakest Soldier, Sliding Window Maximum using Heap', duration: '1 hr 10 mins', youtubeUrl: makeShradhaUrl(55) },
        { index: 56, title: 'Lecture 56: Hashing & Hashmaps (Internal Working, Hash Functions, Collision Resolution)', duration: '1 hr 15 mins', youtubeUrl: makeShradhaUrl(56) },
        { index: 57, title: 'Lecture 57: Majority Element, Valid Anagram, Subarray Sum Equal to K using Map', duration: '1 hr 05 mins', youtubeUrl: makeShradhaUrl(57) },
        { index: 58, title: 'Lecture 58: Trie (Prefix Tree) Implementation, Insert, Search, StartsWith & Word Break', duration: '1 hr 12 mins', youtubeUrl: makeShradhaUrl(58) }
      ]
    },
    {
      id: 'sk-graphs-dp',
      title: 'Graphs & Dynamic Programming',
      videoCount: 6,
      startIndex: 59,
      videos: [
        { index: 59, title: 'Lecture 59: Graphs Introduction, Adjacency List, BFS & DFS Traversals', duration: '1 hr 28 mins', youtubeUrl: makeShradhaUrl(59) },
        { index: 60, title: 'Lecture 60: Cycle Detection in Undirected & Directed Graphs (BFS & DFS)', duration: '1 hr 15 mins', youtubeUrl: makeShradhaUrl(60) },
        { index: 61, title: 'Lecture 61: Topological Sorting, Dijkstra\'s Algorithm & Bellman Ford Algorithm', duration: '1 hr 30 mins', youtubeUrl: makeShradhaUrl(61) },
        { index: 62, title: 'Lecture 62: Prim\'s MST Algorithm, Kruskal\'s Algorithm & Disjoint Set Union (DSU)', duration: '1 hr 22 mins', youtubeUrl: makeShradhaUrl(62) },
        { index: 63, title: 'Lecture 63: Dynamic Programming Introduction, Fibonacci, Climbing Stairs & 0/1 Knapsack', duration: '1 hr 35 mins', youtubeUrl: makeShradhaUrl(63) },
        { index: 64, title: 'Lecture 64: Target Sum Subset, Unbounded Knapsack, Longest Common Subsequence (LCS)', duration: '1 hr 40 mins', youtubeUrl: makeShradhaUrl(64) }
      ]
    }
  ]
};

// 2. Rohit Negi DSA Playlist (180 Days of Code / Coder Army)
const ROHIT_PLAYLIST_BASE = 'https://www.youtube.com/watch?v=y3OOaXrFy-Q&list=PLQEaRBV9gAFu4ovJ41PywklqI7IyXwr01';
const makeRohitUrl = (index: number) => `${ROHIT_PLAYLIST_BASE}&index=${index}`;

export const ROHIT_NEGI_PLAYLIST: DsaPlaylistData = {
  id: 'rohit-negi',
  title: 'Rohit Negi DSA Interview Preparation Playlist',
  creator: 'Rohit Negi',
  description: 'The 180 Days of Code C++ DSA Course by Rohit Negi (Coder Army) is an intensive, placement-oriented DSA mastery curriculum. Engineered with deep computer architecture foundations, memory visualization, arrays, pointers, dynamic memory, recursion, back-tracking, sorting, linked lists, stacks, queues, trees, heaps, graphs, dynamic programming, and competitive problem solving.',
  playlistUrl: ROHIT_PLAYLIST_BASE,
  storageKey: 'algox_rohit_negi_completed',
  modules: [
    {
      id: 'rn-basics',
      title: 'Introduction to C++, Variables & Flow of Program',
      videoCount: 10,
      startIndex: 1,
      videos: [
        { index: 1, title: 'Day 1: Introduction to Programming & How Code Executes in Memory', duration: '52 mins', youtubeUrl: makeRohitUrl(1) },
        { index: 2, title: 'Day 2: Variables, Data Types & Data Storage in RAM', duration: '48 mins', youtubeUrl: makeRohitUrl(2) },
        { index: 3, title: 'Day 3: If-Else Statements & Logical Operators in C++', duration: '55 mins', youtubeUrl: makeRohitUrl(3) },
        { index: 4, title: 'Day 4: Loops in C++ (For Loop, While Loop, Loop Scoping)', duration: '50 mins', youtubeUrl: makeRohitUrl(4) },
        { index: 5, title: 'Day 5: Pattern Printing in C++ (Part 1 - Star & Numeric Grids)', duration: '1 hr 05 mins', youtubeUrl: makeRohitUrl(5) },
        { index: 6, title: 'Day 6: Advanced Pattern Problems (Part 2 - Pyramids & Hollow Figures)', duration: '1 hr 10 mins', youtubeUrl: makeRohitUrl(6) },
        { index: 7, title: 'Day 7: Operators, Operator Precedence & Bitwise Shift Operations', duration: '48 mins', youtubeUrl: makeRohitUrl(7) },
        { index: 8, title: 'Day 8: Decimal to Binary & Binary to Decimal Number Conversion', duration: '55 mins', youtubeUrl: makeRohitUrl(8) },
        { index: 9, title: 'Day 9: Functions in C++ | Pass by Value vs Pass by Reference', duration: '1 hr 02 mins', youtubeUrl: makeRohitUrl(9) },
        { index: 10, title: 'Day 10: LeetCode Math Problems (Reverse Integer, Power of Two, Palindrome)', duration: '1 hr 15 mins', youtubeUrl: makeRohitUrl(10) }
      ]
    },
    {
      id: 'rn-arrays',
      title: 'Arrays & Master Linear / Binary Search',
      videoCount: 12,
      startIndex: 11,
      videos: [
        { index: 11, title: 'Day 11: Introduction to Arrays | Memory Contiguity & Indexing', duration: '50 mins', youtubeUrl: makeRohitUrl(11) },
        { index: 12, title: 'Day 12: Search Element in Array | Linear Search & Min/Max Element', duration: '45 mins', youtubeUrl: makeRohitUrl(12) },
        { index: 13, title: 'Day 13: Reverse an Array, Swap Alternates & Second Largest Element', duration: '58 mins', youtubeUrl: makeRohitUrl(13) },
        { index: 14, title: 'Day 14: Time & Space Complexity Big-O, Theta, Omega Notations', duration: '1 hr 05 mins', youtubeUrl: makeRohitUrl(14) },
        { index: 15, title: 'Day 15: Binary Search Algorithm Theory & Code Implementation', duration: '52 mins', youtubeUrl: makeRohitUrl(15) },
        { index: 16, title: 'Day 16: Binary Search Problems (First and Last Position, Total Count)', duration: '1 hr 08 mins', youtubeUrl: makeRohitUrl(16) },
        { index: 17, title: 'Day 17: Search in Rotated Sorted Array & Peak Index in Mountain Array', duration: '1 hr 12 mins', youtubeUrl: makeRohitUrl(17) },
        { index: 18, title: 'Day 18: Square Root of a Number & Kth Missing Positive Number', duration: '55 mins', youtubeUrl: makeRohitUrl(18) },
        { index: 19, title: 'Day 19: Book Allocation Problem (Advanced Binary Search on Answer)', duration: '1 hr 25 mins', youtubeUrl: makeRohitUrl(19) },
        { index: 20, title: 'Day 20: Painter Partition Problem & Aggressive Cows Problem', duration: '1 hr 18 mins', youtubeUrl: makeRohitUrl(20) },
        { index: 21, title: 'Day 21: Koko Eating Bananas & Ship Packages within D Days', duration: '1 hr 15 mins', youtubeUrl: makeRohitUrl(21) },
        { index: 22, title: 'Day 22: Median of Two Sorted Arrays using Binary Search (Hard)', duration: '1 hr 30 mins', youtubeUrl: makeRohitUrl(22) }
      ]
    },
    {
      id: 'rn-sorting-stl',
      title: 'Sorting Algorithms & C++ STL Masterclass',
      videoCount: 8,
      startIndex: 23,
      videos: [
        { index: 23, title: 'Day 23: Selection Sort with Code & Analysis', duration: '40 mins', youtubeUrl: makeRohitUrl(23) },
        { index: 24, title: 'Day 24: Bubble Sort with Optimized Early Break', duration: '42 mins', youtubeUrl: makeRohitUrl(24) },
        { index: 25, title: 'Day 25: Insertion Sort with Code & Step-by-Step Visualization', duration: '45 mins', youtubeUrl: makeRohitUrl(25) },
        { index: 26, title: 'Day 26: Complete C++ STL Tutorial in One Video (Vector, Set, Map, Pair)', duration: '1 hr 50 mins', youtubeUrl: makeRohitUrl(26) },
        { index: 27, title: 'Day 27: Two Pointers Technique (Two Sum II, Move Zeroes, Sort 0s 1s 2s)', duration: '1 hr 08 mins', youtubeUrl: makeRohitUrl(27) },
        { index: 28, title: 'Day 28: Prefix Sum & Suffix Sum Arrays with Applications', duration: '55 mins', youtubeUrl: makeRohitUrl(28) },
        { index: 29, title: 'Day 29: Kadane\'s Algorithm for Maximum Subarray Sum & Variations', duration: '1 hr 02 mins', youtubeUrl: makeRohitUrl(29) },
        { index: 30, title: 'Day 30: Trapping Rain Water & Container With Most Water', duration: '1 hr 15 mins', youtubeUrl: makeRohitUrl(30) }
      ]
    },
    {
      id: 'rn-2d-strings',
      title: '2D Arrays, Matrices & String Manipulation',
      videoCount: 8,
      startIndex: 31,
      videos: [
        { index: 31, title: 'Day 31: 2D Arrays Representation in Memory (Row Major vs Column Major)', duration: '52 mins', youtubeUrl: makeRohitUrl(31) },
        { index: 32, title: 'Day 32: Wave Print & Spiral Matrix Traversal with Code', duration: '1 hr 05 mins', youtubeUrl: makeRohitUrl(32) },
        { index: 33, title: 'Day 33: Rotate Image by 90 Degrees & Transpose Matrix in Place', duration: '58 mins', youtubeUrl: makeRohitUrl(33) },
        { index: 34, title: 'Day 34: Search in 2D Matrix (Binary Search on Matrix Rows & Columns)', duration: '50 mins', youtubeUrl: makeRohitUrl(34) },
        { index: 35, title: 'Day 35: Strings in C++ (String vs Char Array, Storage & Inbuilt Methods)', duration: '55 mins', youtubeUrl: makeRohitUrl(35) },
        { index: 36, title: 'Day 36: Palindrome Check, Reverse Words in a String & Valid Anagram', duration: '1 hr 02 mins', youtubeUrl: makeRohitUrl(36) },
        { index: 37, title: 'Day 37: Longest Substring Without Repeating Characters (Sliding Window)', duration: '1 hr 12 mins', youtubeUrl: makeRohitUrl(37) },
        { index: 38, title: 'Day 38: KMP Algorithm (Knuth-Morris-Pratt Pattern Matching in Strings)', duration: '1 hr 20 mins', youtubeUrl: makeRohitUrl(38) }
      ]
    },
    {
      id: 'rn-pointers',
      title: 'Pointers, Dynamic Memory & Memory Allocation',
      videoCount: 6,
      startIndex: 39,
      videos: [
        { index: 39, title: 'Day 39: Pointers in C++ (Address-Of, Dereferencing, Memory Representation)', duration: '55 mins', youtubeUrl: makeRohitUrl(39) },
        { index: 40, title: 'Day 40: Pointers with Arrays, Pointer Arithmetic & Char Pointers', duration: '58 mins', youtubeUrl: makeRohitUrl(40) },
        { index: 41, title: 'Day 41: Pointers with Functions & Pass by Pointer', duration: '48 mins', youtubeUrl: makeRohitUrl(41) },
        { index: 42, title: 'Day 42: Double Pointers, Multi-Level Pointers & Tricky Questions', duration: '1 hr 02 mins', youtubeUrl: makeRohitUrl(42) },
        { index: 43, title: 'Day 43: Memory Management: Stack vs Heap & Dynamic Memory (new / delete)', duration: '50 mins', youtubeUrl: makeRohitUrl(43) },
        { index: 44, title: 'Day 44: Dynamic 2D Arrays Allocation & Memory Deallocation', duration: '45 mins', youtubeUrl: makeRohitUrl(44) }
      ]
    },
    {
      id: 'rn-recursion',
      title: 'Recursion & Backtracking Deep Dive',
      videoCount: 10,
      startIndex: 45,
      videos: [
        { index: 45, title: 'Day 45: Introduction to Recursion (Base Case, Recursive Tree & Call Stack)', duration: '1 hr 05 mins', youtubeUrl: makeRohitUrl(45) },
        { index: 46, title: 'Day 46: Factorial, Power of 2, Fibonacci & Sum of N Natural Numbers', duration: '52 mins', youtubeUrl: makeRohitUrl(46) },
        { index: 47, title: 'Day 47: Check if Array is Sorted, Linear & Binary Search using Recursion', duration: '50 mins', youtubeUrl: makeRohitUrl(47) },
        { index: 48, title: 'Day 48: Subsequences of a String & Power Set using Recursion', duration: '1 hr 02 mins', youtubeUrl: makeRohitUrl(48) },
        { index: 49, title: 'Day 49: Merge Sort Implementation with Space-Time Analysis', duration: '1 hr 15 mins', youtubeUrl: makeRohitUrl(49) },
        { index: 50, title: 'Day 50: Quick Sort Implementation & Partitioning Mechanics', duration: '1 hr 10 mins', youtubeUrl: makeRohitUrl(50) },
        { index: 51, title: 'Day 51: Permutations of String / Array using Recursion & Backtracking', duration: '58 mins', youtubeUrl: makeRohitUrl(51) },
        { index: 52, title: 'Day 52: Subsets II (Unique Subsets with Duplicates)', duration: '55 mins', youtubeUrl: makeRohitUrl(52) },
        { index: 53, title: 'Day 53: Combination Sum I & II using Backtracking', duration: '1 hr 12 mins', youtubeUrl: makeRohitUrl(53) },
        { index: 54, title: 'Day 54: N-Queens Problem & Sudoku Solver Complete Code', duration: '1 hr 30 mins', youtubeUrl: makeRohitUrl(54) }
      ]
    },
    {
      id: 'rn-linkedlist',
      title: 'Linked List Complete Series',
      videoCount: 10,
      startIndex: 55,
      videos: [
        { index: 55, title: 'Day 55: Singly Linked List Creation, Insertion at Head, Tail & Position', duration: '1 hr 15 mins', youtubeUrl: makeRohitUrl(55) },
        { index: 56, title: 'Day 56: Deletion in Singly Linked List & Memory Deallocation', duration: '50 mins', youtubeUrl: makeRohitUrl(56) },
        { index: 57, title: 'Day 57: Doubly Linked List & Circular Linked List Implementation', duration: '1 hr 08 mins', youtubeUrl: makeRohitUrl(57) },
        { index: 58, title: 'Day 58: Reverse a Linked List (Iterative & Recursive Approaches)', duration: '52 mins', youtubeUrl: makeRohitUrl(58) },
        { index: 59, title: 'Day 59: Middle of Linked List (Slow & Fast Pointer / Tortoise-Hare)', duration: '48 mins', youtubeUrl: makeRohitUrl(59) },
        { index: 60, title: 'Day 60: Detect Cycle, Find Loop Start Node & Remove Loop in Linked List', duration: '1 hr 18 mins', youtubeUrl: makeRohitUrl(60) },
        { index: 61, title: 'Day 61: Palindrome Linked List Check in O(1) Auxiliary Space', duration: '55 mins', youtubeUrl: makeRohitUrl(61) },
        { index: 62, title: 'Day 62: Reverse Linked List in K-Groups & Remove Duplicates', duration: '1 hr 12 mins', youtubeUrl: makeRohitUrl(62) },
        { index: 63, title: 'Day 63: Merge Two Sorted Linked Lists & Merge Sort on Linked List', duration: '1 hr 10 mins', youtubeUrl: makeRohitUrl(63) },
        { index: 64, title: 'Day 64: Clone a Linked List with Random Pointers in O(1) Space', duration: '1 hr 15 mins', youtubeUrl: makeRohitUrl(64) }
      ]
    },
    {
      id: 'rn-stacks-queues',
      title: 'Stacks & Queues',
      videoCount: 8,
      startIndex: 65,
      videos: [
        { index: 65, title: 'Day 65: Stack Implementation using Array & Linked List', duration: '55 mins', youtubeUrl: makeRohitUrl(65) },
        { index: 66, title: 'Day 66: Valid Parentheses, Reverse String & Delete Middle of Stack', duration: '52 mins', youtubeUrl: makeRohitUrl(66) },
        { index: 67, title: 'Day 67: Next Greater Element & Next Smaller Element using Monotonic Stack', duration: '1 hr 15 mins', youtubeUrl: makeRohitUrl(67) },
        { index: 68, title: 'Day 68: Largest Rectangle in Histogram & Maximal Rectangle in Binary Matrix', duration: '1 hr 22 mins', youtubeUrl: makeRohitUrl(68) },
        { index: 69, title: 'Day 69: Celebrity Problem & Min Stack with O(1) Space', duration: '1 hr 05 mins', youtubeUrl: makeRohitUrl(69) },
        { index: 70, title: 'Day 70: Queue Implementation using Array & Circular Queue', duration: '50 mins', youtubeUrl: makeRohitUrl(70) },
        { index: 71, title: 'Day 71: Queue using Stacks, First Non-Repeating Character in Stream', duration: '1 hr 08 mins', youtubeUrl: makeRohitUrl(71) },
        { index: 72, title: 'Day 72: Sliding Window Maximum using Deque & Gas Station Problem', duration: '1 hr 18 mins', youtubeUrl: makeRohitUrl(72) }
      ]
    },
    {
      id: 'rn-trees',
      title: 'Binary Trees & Binary Search Trees (BST)',
      videoCount: 12,
      startIndex: 73,
      videos: [
        { index: 73, title: 'Day 73: Binary Tree Fundamentals & Recursive Traversals', duration: '1 hr 10 mins', youtubeUrl: makeRohitUrl(73) },
        { index: 74, title: 'Day 74: Level Order Traversal (BFS) of Binary Tree', duration: '50 mins', youtubeUrl: makeRohitUrl(74) },
        { index: 75, title: 'Day 75: Height, Diameter & Check Balanced Binary Tree in O(N)', duration: '1 hr 05 mins', youtubeUrl: makeRohitUrl(75) },
        { index: 76, title: 'Day 76: Boundary Traversal & Zig-Zag Level Order Traversal', duration: '1 hr 12 mins', youtubeUrl: makeRohitUrl(76) },
        { index: 77, title: 'Day 77: Top View & Bottom View of Binary Tree using Coordinate Mapping', duration: '1 hr 08 mins', youtubeUrl: makeRohitUrl(77) },
        { index: 78, title: 'Day 78: Lowest Common Ancestor (LCA) in Binary Tree', duration: '55 mins', youtubeUrl: makeRohitUrl(78) },
        { index: 79, title: 'Day 79: Construct Binary Tree from Inorder & Preorder Traversals', duration: '1 hr 15 mins', youtubeUrl: makeRohitUrl(79) },
        { index: 80, title: 'Day 80: Morris Inorder & Preorder Traversal with O(1) Space', duration: '1 hr 02 mins', youtubeUrl: makeRohitUrl(80) },
        { index: 81, title: 'Day 81: Binary Search Tree (BST) Concept, Search, Insert & Delete Node', duration: '1 hr 20 mins', youtubeUrl: makeRohitUrl(81) },
        { index: 82, title: 'Day 82: Validate BST, Kth Smallest Element & Predecessor/Successor in BST', duration: '1 hr 10 mins', youtubeUrl: makeRohitUrl(82) },
        { index: 83, title: 'Day 83: Convert Sorted Array to Balanced BST & Two Sum in BST', duration: '55 mins', youtubeUrl: makeRohitUrl(83) },
        { index: 84, title: 'Day 84: Largest BST in Binary Tree with O(N) Postorder Traversal', duration: '1 hr 15 mins', youtubeUrl: makeRohitUrl(84) }
      ]
    },
    {
      id: 'rn-heaps-graphs-dp',
      title: 'Heaps, Graphs & Dynamic Programming Mastery',
      videoCount: 15,
      startIndex: 85,
      videos: [
        { index: 85, title: 'Day 85: Heaps Introduction, Build Heap, Heapify & Heap Sort', duration: '1 hr 25 mins', youtubeUrl: makeRohitUrl(85) },
        { index: 86, title: 'Day 86: Top K Elements, Kth Largest Element & Merge K Sorted Lists', duration: '1 hr 12 mins', youtubeUrl: makeRohitUrl(86) },
        { index: 87, title: 'Day 87: Median from Data Stream using Two Heaps', duration: '1 hr 08 mins', youtubeUrl: makeRohitUrl(87) },
        { index: 88, title: 'Day 88: Graphs Representation (Adjacency Matrix & Adjacency List)', duration: '58 mins', youtubeUrl: makeRohitUrl(88) },
        { index: 89, title: 'Day 89: BFS & DFS Traversals in Graphs with Code', duration: '1 hr 05 mins', youtubeUrl: makeRohitUrl(89) },
        { index: 90, title: 'Day 90: Cycle Detection in Undirected & Directed Graphs', duration: '1 hr 12 mins', youtubeUrl: makeRohitUrl(90) },
        { index: 91, title: 'Day 91: Topological Sort (DFS & Kahn\'s Algorithm BFS)', duration: '58 mins', youtubeUrl: makeRohitUrl(91) },
        { index: 92, title: 'Day 92: Dijkstra\'s Shortest Path Algorithm using Priority Queue', duration: '1 hr 15 mins', youtubeUrl: makeRohitUrl(92) },
        { index: 93, title: 'Day 93: Bellman-Ford & Floyd-Warshall Algorithms for Negative Cycles', duration: '1 hr 10 mins', youtubeUrl: makeRohitUrl(93) },
        { index: 94, title: 'Day 94: Disjoint Set Union (DSU) by Rank & Path Compression with Kruskal\'s MST', duration: '1 hr 25 mins', youtubeUrl: makeRohitUrl(94) },
        { index: 95, title: 'Day 95: Introduction to Dynamic Programming (1D DP, Memoization vs Tabulation)', duration: '1 hr 10 mins', youtubeUrl: makeRohitUrl(95) },
        { index: 96, title: 'Day 96: Frog Jump, Climbing Stairs & House Robber (1D DP)', duration: '1 hr 05 mins', youtubeUrl: makeRohitUrl(96) },
        { index: 97, title: 'Day 97: 0/1 Knapsack Problem (2D DP, Tabulation & Space Optimization)', duration: '1 hr 20 mins', youtubeUrl: makeRohitUrl(97) },
        { index: 98, title: 'Day 98: Longest Common Subsequence (LCS) & Edit Distance (DP on Strings)', duration: '1 hr 30 mins', youtubeUrl: makeRohitUrl(98) },
        { index: 99, title: 'Day 99: Longest Increasing Subsequence (LIS) & Placement Interview Master Strategy', duration: '1 hr 35 mins', youtubeUrl: makeRohitUrl(99) }
      ]
    }
  ]
};
