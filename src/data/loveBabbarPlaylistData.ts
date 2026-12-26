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

const PLAYLIST_BASE = 'https://www.youtube.com/watch?v=WQoB2z67hvY&list=PLDzeHZWIZsTryvtXdMr6rPh4IDexB5NIA';

const makeVideoUrl = (index: number) => `${PLAYLIST_BASE}&index=${index}`;

export const LOVE_BABBAR_MODULES: PlaylistModule[] = [
  {
    id: 'cpp-basics',
    title: 'C++ Basics, Flowcharts & Core Concepts',
    videoCount: 10,
    startIndex: 1,
    videos: [
      { index: 1, title: 'Lecture 1: Flowcharts & Pseudocode with Real Examples', duration: '45 mins', youtubeUrl: makeVideoUrl(1) },
      { index: 2, title: 'Lecture 2: Write Your First Program in C++ | Variables, Data Types & Operators', duration: '52 mins', youtubeUrl: makeVideoUrl(2) },
      { index: 3, title: 'Lecture 3: If-Else, While Loop & Lots of Patterns (Part 1)', duration: '1 hr 12 mins', youtubeUrl: makeVideoUrl(3) },
      { index: 4, title: 'Lecture 4: Solving Complex Pattern Questions in C++ (Part 2)', duration: '1 hr 05 mins', youtubeUrl: makeVideoUrl(4) },
      { index: 5, title: 'Lecture 5: Bitwise Operators, For Loops, Operator Precedence & Variable Scoping', duration: '58 mins', youtubeUrl: makeVideoUrl(5) },
      { index: 6, title: 'Lecture 6: Binary & Decimal Number System Conversion with Code', duration: '48 mins', youtubeUrl: makeVideoUrl(6) },
      { index: 7, title: 'Lecture 7: LeetCode Problem Solving (Reverse Integer, Complement of Base 10, Power of Two)', duration: '1 hr 15 mins', youtubeUrl: makeVideoUrl(7) },
      { index: 8, title: 'Lecture 8: Switch Statement & Functions in C++ with Practice Problems', duration: '55 mins', youtubeUrl: makeVideoUrl(8) },
      { index: 9, title: 'Lecture 9: Introduction to Arrays in C++ | Memory Allocation & Operations', duration: '1 hr 08 mins', youtubeUrl: makeVideoUrl(9) },
      { index: 10, title: 'Lecture 10: Solving Array Problems (Swap Alternates, Find Unique, Find Duplicates)', duration: '1 hr 20 mins', youtubeUrl: makeVideoUrl(10) }
    ]
  },
  {
    id: 'arrays-sorting',
    title: 'Arrays & Searching/Sorting',
    videoCount: 15,
    startIndex: 11,
    videos: [
      { index: 11, title: 'Lecture 11: Time & Space Complexity Explained with Real Examples', duration: '50 mins', youtubeUrl: makeVideoUrl(11) },
      { index: 12, title: 'Lecture 12: Binary Search Explained with Code & Monotonic Function', duration: '45 mins', youtubeUrl: makeVideoUrl(12) },
      { index: 13, title: 'Lecture 13: Binary Search Interview Problems (First & Last Position, Total Occurrences, Peak Index)', duration: '1 hr 10 mins', youtubeUrl: makeVideoUrl(13) },
      { index: 14, title: 'Lecture 14: Search in Rotated Sorted Array & Square Root using Binary Search', duration: '1 hr 02 mins', youtubeUrl: makeVideoUrl(14) },
      { index: 15, title: 'Lecture 15: Book Allocation Problem, Painter Partition & Aggressive Cows (Advanced Binary Search)', duration: '1 hr 25 mins', youtubeUrl: makeVideoUrl(15) },
      { index: 16, title: 'Lecture 16: Selection Sort with Code & Complexity Analysis', duration: '35 mins', youtubeUrl: makeVideoUrl(16) },
      { index: 17, title: 'Lecture 17: Bubble Sort with Code & Best-Case Optimization', duration: '38 mins', youtubeUrl: makeVideoUrl(17) },
      { index: 18, title: 'Lecture 18: Insertion Sort with Code & Visual Dry Run', duration: '42 mins', youtubeUrl: makeVideoUrl(18) },
      { index: 19, title: 'Lecture 19: C++ Standard Template Library (STL) in 1 Video (Vector, Deque, List, Map, Set)', duration: '1 hr 45 mins', youtubeUrl: makeVideoUrl(19) },
      { index: 20, title: 'Lecture 20: Array Questions (Reverse Array, Merge Sorted Arrays, Move Zeroes)', duration: '55 mins', youtubeUrl: makeVideoUrl(20) },
      { index: 21, title: 'Lecture 21: Array Problem Solving (Rotate Array, Check if Sorted and Rotated, Add Arrays)', duration: '1 hr 05 mins', youtubeUrl: makeVideoUrl(21) },
      { index: 22, title: 'Lecture 22: Character Arrays & Strings (Length, Reverse, Palindrome, Max Occurring Character)', duration: '1 hr 18 mins', youtubeUrl: makeVideoUrl(22) },
      { index: 23, title: 'Lecture 23: 2D Arrays in C++ (Row-wise Sum, Wave Print, Spiral Matrix Print)', duration: '1 hr 10 mins', youtubeUrl: makeVideoUrl(23) },
      { index: 24, title: 'Lecture 24: Basic Math for DSA (Sieve of Eratosthenes, Segmented Sieve, GCD & Modulo)', duration: '52 mins', youtubeUrl: makeVideoUrl(24) },
      { index: 25, title: 'Lecture 25: Pointers in C++ Part 1 (Introduction, Address-of Operator & Dereference)', duration: '48 mins', youtubeUrl: makeVideoUrl(25) }
    ]
  },
  {
    id: 'pointers-memory',
    title: 'Pointers & Dynamic Memory Allocation',
    videoCount: 5,
    startIndex: 26,
    videos: [
      { index: 26, title: 'Lecture 26: Pointers in C++ Part 2 (Pointers with Arrays, Char Arrays & Functions)', duration: '58 mins', youtubeUrl: makeVideoUrl(26) },
      { index: 27, title: 'Lecture 27: Double Pointers in C++ & Tricky Pointer Interview Questions', duration: '1 hr 02 mins', youtubeUrl: makeVideoUrl(27) },
      { index: 28, title: 'Lecture 28: Reference Variables, Pass by Reference, Static vs Dynamic Memory Allocation', duration: '45 mins', youtubeUrl: makeVideoUrl(28) },
      { index: 29, title: 'Lecture 29: Dynamic Memory Allocation for 2D Arrays & Jagged Arrays in Heap', duration: '40 mins', youtubeUrl: makeVideoUrl(29) },
      { index: 30, title: 'Lecture 30: Macros, Global Variables, Inline Functions & Default Arguments', duration: '42 mins', youtubeUrl: makeVideoUrl(30) }
    ]
  },
  {
    id: 'recursion-backtracking',
    title: 'Recursion & Backtracking',
    videoCount: 11,
    startIndex: 31,
    videos: [
      { index: 31, title: 'Lecture 31: Recursion Part 1 (Introduction, Base Case, Recursive Relation, Factorial & Power)', duration: '50 mins', youtubeUrl: makeVideoUrl(31) },
      { index: 32, title: 'Lecture 32: Recursion Part 2 (Fibonacci Number, Say Digits, Reach Home Real Example)', duration: '48 mins', youtubeUrl: makeVideoUrl(32) },
      { index: 33, title: 'Lecture 33: Recursion Part 3 (Is Sorted, Array Sum, Linear Search, Binary Search)', duration: '55 mins', youtubeUrl: makeVideoUrl(33) },
      { index: 34, title: 'Lecture 34: Recursion with Strings (Reverse String, Check Palindrome, Calculate Power, Bubble Sort)', duration: '52 mins', youtubeUrl: makeVideoUrl(34) },
      { index: 35, title: 'Lecture 35: Merge Sort using Recursion with Time & Space Complexity Analysis', duration: '1 hr 12 mins', youtubeUrl: makeVideoUrl(35) },
      { index: 36, title: 'Lecture 36: Quick Sort using Recursion (Partitioning & Pivot Selection In-Depth)', duration: '1 hr 05 mins', youtubeUrl: makeVideoUrl(36) },
      { index: 37, title: 'Lecture 37: Recursion: Subsets & Subsequences of String with Power Set', duration: '58 mins', youtubeUrl: makeVideoUrl(37) },
      { index: 38, title: 'Lecture 38: Phone Keypad Problem using Recursion', duration: '45 mins', youtubeUrl: makeVideoUrl(38) },
      { index: 39, title: 'Lecture 39: Permutations of a String / Array using Recursion', duration: '42 mins', youtubeUrl: makeVideoUrl(39) },
      { index: 40, title: 'Lecture 40: Rat in a Maze Problem (Backtracking Part 1)', duration: '1 hr 15 mins', youtubeUrl: makeVideoUrl(40) },
      { index: 41, title: 'Lecture 41: Time & Space Complexity of Recursive Algorithms (Recurrence Trees & Master Theorem)', duration: '45 mins', youtubeUrl: makeVideoUrl(41) }
    ]
  },
  {
    id: 'oops',
    title: 'Object-Oriented Programming (OOPs)',
    videoCount: 2,
    startIndex: 42,
    videos: [
      { index: 42, title: 'Lecture 42: OOPs Concepts in C++ Part 1 (Classes, Objects, Constructors, Destructors, this Keyword)', duration: '1 hr 35 mins', youtubeUrl: makeVideoUrl(42) },
      { index: 43, title: 'Lecture 43: OOPs Concepts in C++ Part 2 (Encapsulation, Inheritance, Polymorphism, Abstraction)', duration: '1 hr 42 mins', youtubeUrl: makeVideoUrl(43) }
    ]
  },
  {
    id: 'linked-lists',
    title: 'Linked Lists',
    videoCount: 10,
    startIndex: 44,
    videos: [
      { index: 44, title: 'Lecture 44: Linked List Part 1 (Singly Linked List: Node Creation, Insertion, Deletion)', duration: '1 hr 20 mins', youtubeUrl: makeVideoUrl(44) },
      { index: 45, title: 'Lecture 45: Linked List Part 2 (Doubly Linked List & Circular Linked List Operations)', duration: '1 hr 15 mins', youtubeUrl: makeVideoUrl(45) },
      { index: 46, title: 'Lecture 46: Reverse a Linked List (Iterative & Recursive) & Middle of Linked List', duration: '1 hr 08 mins', youtubeUrl: makeVideoUrl(46) },
      { index: 47, title: 'Lecture 47: Reverse Linked List in K-Groups & Check if Linked List is Circular', duration: '1 hr 05 mins', youtubeUrl: makeVideoUrl(47) },
      { index: 48, title: 'Lecture 48: Detect, Find Starting Node & Remove Loop in Linked List (Floyd Cycle Algorithm)', duration: '1 hr 18 mins', youtubeUrl: makeVideoUrl(48) },
      { index: 49, title: 'Lecture 49: Remove Duplicates from Sorted & Unsorted Linked List', duration: '55 mins', youtubeUrl: makeVideoUrl(49) },
      { index: 50, title: 'Lecture 50: Sort 0s, 1s and 2s in Linked List & Merge Two Sorted Linked Lists', duration: '1 hr 10 mins', youtubeUrl: makeVideoUrl(50) },
      { index: 51, title: 'Lecture 51: Check if Linked List is Palindrome (Optimal O(1) Space Approach)', duration: '50 mins', youtubeUrl: makeVideoUrl(51) },
      { index: 52, title: 'Lecture 52: Add Two Numbers Represented by Linked Lists', duration: '58 mins', youtubeUrl: makeVideoUrl(52) },
      { index: 53, title: 'Lecture 53: Clone a Linked List with Random Pointers & Merge Sort in Linked List', duration: '1 hr 25 mins', youtubeUrl: makeVideoUrl(53) }
    ]
  },
  {
    id: 'stacks-queues',
    title: 'Stacks & Queues',
    videoCount: 8,
    startIndex: 54,
    videos: [
      { index: 54, title: 'Lecture 54: Introduction to Stacks (Array & Linked List Implementation, Two Stacks in One Array)', duration: '1 hr 10 mins', youtubeUrl: makeVideoUrl(54) },
      { index: 55, title: 'Lecture 55: Stack Questions (Reverse String, Delete Middle, Valid Parentheses, Insert at Bottom, Sort Stack)', duration: '1 hr 22 mins', youtubeUrl: makeVideoUrl(55) },
      { index: 56, title: 'Lecture 56: Largest Rectangular Area in Histogram & Next Smaller Element', duration: '1 hr 15 mins', youtubeUrl: makeVideoUrl(56) },
      { index: 57, title: 'Lecture 57: Celebrity Problem & Max Rectangle in Binary Matrix with all 1s', duration: '1 hr 12 mins', youtubeUrl: makeVideoUrl(57) },
      { index: 58, title: 'Lecture 58: N Stacks in an Array (Optimal Space Utilization)', duration: '50 mins', youtubeUrl: makeVideoUrl(58) },
      { index: 59, title: 'Lecture 59: Design Special Stack with GetMin() in O(1) Time & O(1) Space', duration: '48 mins', youtubeUrl: makeVideoUrl(59) },
      { index: 60, title: 'Lecture 60: Queue in C++ (Array Implementation, Circular Queue, Input/Output Restricted Deque)', duration: '1 hr 05 mins', youtubeUrl: makeVideoUrl(60) },
      { index: 61, title: 'Lecture 61: Queue Interview Questions (Reverse Queue, First Negative in Window, First Non-Repeating Character, Circular Tour)', duration: '1 hr 28 mins', youtubeUrl: makeVideoUrl(61) }
    ]
  },
  {
    id: 'trees-heaps',
    title: 'Binary Trees, BST & Heaps',
    videoCount: 16,
    startIndex: 62,
    videos: [
      { index: 62, title: 'Lecture 62: Binary Tree Introduction, Inorder, Preorder, Postorder & Level Order Traversals', duration: '1 hr 25 mins', youtubeUrl: makeVideoUrl(62) },
      { index: 63, title: 'Lecture 63: Binary Tree FAQ (Height of Tree, Diameter of Tree, Check Balanced Tree, Determine Identical Trees)', duration: '1 hr 15 mins', youtubeUrl: makeVideoUrl(63) },
      { index: 64, title: 'Lecture 64: Boundary Traversal, Zig-Zag Traversal, Vertical Order Traversal', duration: '1 hr 20 mins', youtubeUrl: makeVideoUrl(64) },
      { index: 65, title: 'Lecture 65: Top View & Bottom View of Binary Tree, Left & Right View', duration: '1 hr 12 mins', youtubeUrl: makeVideoUrl(65) },
      { index: 66, title: 'Lecture 66: Sum Tree, K Sum Paths, Lowest Common Ancestor (LCA) in Binary Tree', duration: '1 hr 08 mins', youtubeUrl: makeVideoUrl(66) },
      { index: 67, title: 'Lecture 67: Construct Tree from Inorder & Preorder / Postorder Traversals', duration: '1 hr 14 mins', youtubeUrl: makeVideoUrl(67) },
      { index: 68, title: 'Lecture 68: Burning Tree Problem (Minimum Time to Burn Tree from Target Node)', duration: '55 mins', youtubeUrl: makeVideoUrl(68) },
      { index: 69, title: 'Lecture 69: Morris Traversal (Inorder & Preorder in O(1) Space) & Flatten Binary Tree to Linked List', duration: '1 hr 02 mins', youtubeUrl: makeVideoUrl(69) },
      { index: 70, title: 'Lecture 70: Binary Search Tree (BST) Introduction, Insertion, Deletion, Search & Min/Max Value', duration: '1 hr 18 mins', youtubeUrl: makeVideoUrl(70) },
      { index: 71, title: 'Lecture 71: BST Interview Questions (Validate BST, Kth Smallest Element, Inorder Predecessor & Successor, LCA in BST)', duration: '1 hr 15 mins', youtubeUrl: makeVideoUrl(71) },
      { index: 72, title: 'Lecture 72: Two Sum in BST, Flatten BST to Sorted Linked List, Convert Normal BST to Balanced BST', duration: '1 hr 05 mins', youtubeUrl: makeVideoUrl(72) },
      { index: 73, title: 'Lecture 73: Construct BST from Preorder Traversal & Find Size of Largest BST in Binary Tree', duration: '1 hr 12 mins', youtubeUrl: makeVideoUrl(73) },
      { index: 74, title: 'Lecture 74: Introduction to Heaps (Max Heap, Min Heap, Heapify Algorithm, Heap Sort in C++)', duration: '1 hr 25 mins', youtubeUrl: makeVideoUrl(74) },
      { index: 75, title: 'Lecture 75: Heap Interview Questions Part 1 (Kth Smallest Element, Is Binary Tree Heap, Merge Two Binary Max Heaps)', duration: '1 hr 05 mins', youtubeUrl: makeVideoUrl(75) },
      { index: 76, title: 'Lecture 76: Heap Interview Questions Part 2 (Minimum Cost of Ropes, Convert BST to Min Heap, Kth Largest Subarray Sum)', duration: '1 hr 10 mins', youtubeUrl: makeVideoUrl(76) },
      { index: 77, title: 'Lecture 77: Merge K Sorted Arrays, Merge K Sorted Lists, Smallest Range in K Lists, Median in a Data Stream', duration: '1 hr 38 mins', youtubeUrl: makeVideoUrl(77) }
    ]
  },
  {
    id: 'hashmaps-tries',
    title: 'Hashmaps & Tries',
    videoCount: 4,
    startIndex: 78,
    videos: [
      { index: 78, title: 'Lecture 78: Introduction to Hashmaps in C++, Internal Working, Hash Functions & Collision Resolution', duration: '1 hr 10 mins', youtubeUrl: makeVideoUrl(78) },
      { index: 79, title: 'Lecture 79: Introduction to Tries & Implementation (Insert, Search, Delete Words)', duration: '1 hr 02 mins', youtubeUrl: makeVideoUrl(79) },
      { index: 80, title: 'Lecture 80: Longest Common Prefix using Trie & String Array', duration: '48 mins', youtubeUrl: makeVideoUrl(80) },
      { index: 81, title: 'Lecture 81: Implement a Phone Directory using Trie (Auto-Suggest System)', duration: '1 hr 12 mins', youtubeUrl: makeVideoUrl(81) }
    ]
  },
  {
    id: 'graphs',
    title: 'Graphs',
    videoCount: 17,
    startIndex: 82,
    videos: [
      { index: 82, title: 'Lecture 82: Introduction to Graphs (Adjacency Matrix & Adjacency List Implementation with Code)', duration: '58 mins', youtubeUrl: makeVideoUrl(82) },
      { index: 83, title: 'Lecture 83: Breadth First Search (BFS) Traversal in Graph', duration: '48 mins', youtubeUrl: makeVideoUrl(83) },
      { index: 84, title: 'Lecture 84: Depth First Search (DFS) Traversal in Graph', duration: '45 mins', youtubeUrl: makeVideoUrl(84) },
      { index: 85, title: 'Lecture 85: Cycle Detection in Undirected Graph (BFS & DFS)', duration: '1 hr 05 mins', youtubeUrl: makeVideoUrl(85) },
      { index: 86, title: 'Lecture 86: Cycle Detection in Directed Graph (DFS with Visited & DFSVisited Arrays)', duration: '52 mins', youtubeUrl: makeVideoUrl(86) },
      { index: 87, title: 'Lecture 87: Topological Sort using DAG (DFS & Stack)', duration: '48 mins', youtubeUrl: makeVideoUrl(87) },
      { index: 88, title: 'Lecture 88: Kahn\'s Algorithm (Topological Sort using BFS) & Cycle Detection in Directed Graph', duration: '55 mins', youtubeUrl: makeVideoUrl(88) },
      { index: 89, title: 'Lecture 89: Shortest Path in Undirected Graph with Unit Weights (BFS)', duration: '42 mins', youtubeUrl: makeVideoUrl(89) },
      { index: 90, title: 'Lecture 90: Shortest Path in Directed Acyclic Graph (DAG) with Weights', duration: '58 mins', youtubeUrl: makeVideoUrl(90) },
      { index: 91, title: 'Lecture 91: Dijkstra\'s Algorithm (Shortest Path in Weighted Graph using Set & Priority Queue)', duration: '1 hr 12 mins', youtubeUrl: makeVideoUrl(91) },
      { index: 92, title: 'Lecture 92: Prim\'s Algorithm (Minimum Spanning Tree with Key, Parent & MST Arrays)', duration: '1 hr 08 mins', youtubeUrl: makeVideoUrl(92) },
      { index: 93, title: 'Lecture 93: Kruskal\'s Algorithm (Disjoint Set Union by Rank & Path Compression)', duration: '1 hr 18 mins', youtubeUrl: makeVideoUrl(93) },
      { index: 94, title: 'Lecture 94: Bridges in a Graph (Tarjan\'s Algorithm with Discovery & Low Time)', duration: '1 hr 05 mins', youtubeUrl: makeVideoUrl(94) },
      { index: 95, title: 'Lecture 95: Articulation Points in a Graph (Cut Vertices)', duration: '58 mins', youtubeUrl: makeVideoUrl(95) },
      { index: 96, title: 'Lecture 96: Kosaraju\'s Algorithm (Strongly Connected Components in Directed Graph)', duration: '52 mins', youtubeUrl: makeVideoUrl(96) },
      { index: 97, title: 'Lecture 97: Bellman-Ford Algorithm (Negative Weight Cycles Detection)', duration: '48 mins', youtubeUrl: makeVideoUrl(97) },
      { index: 98, title: 'Lecture 98: Floyd-Warshall Algorithm (All Pairs Shortest Path & Multi-Source Shortest Path)', duration: '50 mins', youtubeUrl: makeVideoUrl(98) }
    ]
  },
  {
    id: 'dp',
    title: 'Dynamic Programming (DP)',
    videoCount: 14,
    startIndex: 99,
    videos: [
      { index: 99, title: 'Lecture 99: Introduction to Dynamic Programming (Top-Down Memoization vs Bottom-Up Tabulation)', duration: '1 hr 08 mins', youtubeUrl: makeVideoUrl(99) },
      { index: 100, title: 'Lecture 100: Minimum Cost Climbing Stairs (1D DP with Space Optimization)', duration: '45 mins', youtubeUrl: makeVideoUrl(100) },
      { index: 101, title: 'Lecture 101: Coin Change Problem (Minimum Coins & Infinite Supply)', duration: '55 mins', youtubeUrl: makeVideoUrl(101) },
      { index: 102, title: 'Lecture 102: Maximum Sum of Non-Adjacent Elements (House Robber I & II)', duration: '1 hr 02 mins', youtubeUrl: makeVideoUrl(102) },
      { index: 103, title: 'Lecture 103: Cut Rod into Segments of X, Y, Z (1D DP)', duration: '48 mins', youtubeUrl: makeVideoUrl(103) },
      { index: 104, title: 'Lecture 104: Count Derangements & Painting Fence Algorithm', duration: '52 mins', youtubeUrl: makeVideoUrl(104) },
      { index: 105, title: 'Lecture 105: 0/1 Knapsack Problem (2D DP, Tabulation & Space Optimization)', duration: '1 hr 15 mins', youtubeUrl: makeVideoUrl(105) },
      { index: 106, title: 'Lecture 106: Combination Sum IV (Target Sum using DP)', duration: '42 mins', youtubeUrl: makeVideoUrl(106) },
      { index: 107, title: 'Lecture 107: Perfect Squares Problem (Least Number of Perfect Squares)', duration: '45 mins', youtubeUrl: makeVideoUrl(107) },
      { index: 108, title: 'Lecture 108: Minimum Cost for Tickets (1D DP with Rolling 7 & 30 Days)', duration: '50 mins', youtubeUrl: makeVideoUrl(108) },
      { index: 109, title: 'Lecture 109: Partition Equal Subset Sum & Target Subset Sum', duration: '58 mins', youtubeUrl: makeVideoUrl(109) },
      { index: 110, title: 'Lecture 110: Longest Increasing Subsequence (LIS) with DP & Binary Search (O(N log N))', duration: '1 hr 22 mins', youtubeUrl: makeVideoUrl(110) },
      { index: 111, title: 'Lecture 111: Maximum Height by Stacking Cuboids (LIS Variation)', duration: '48 mins', youtubeUrl: makeVideoUrl(111) },
      { index: 112, title: 'Lecture 112: Pizza with 3n Slices (DP on Circular Subsets)', duration: '55 mins', youtubeUrl: makeVideoUrl(112) }
    ]
  },
  {
    id: 'greedy',
    title: 'Greedy Algorithms',
    videoCount: 3,
    startIndex: 113,
    videos: [
      { index: 113, title: 'Lecture 113: Introduction to Greedy Algorithms (N Meetings in One Room, Activity Selection Problem)', duration: '1 hr 05 mins', youtubeUrl: makeVideoUrl(113) },
      { index: 114, title: 'Lecture 114: Maximum Meetings in One Room & Shop in Candy Store Problem', duration: '45 mins', youtubeUrl: makeVideoUrl(114) },
      { index: 115, title: 'Lecture 115: Huffman Coding, Fractional Knapsack, Job Sequencing Problem with Deadlines', duration: '1 hr 18 mins', youtubeUrl: makeVideoUrl(115) }
    ]
  },
  {
    id: 'tries-continuation',
    title: 'Tries (Continuation) & Other Advanced Topics',
    videoCount: 2,
    startIndex: 116,
    videos: [
      { index: 116, title: 'Lecture 116: Maximum XOR of Two Numbers in an Array using Trie', duration: '55 mins', youtubeUrl: makeVideoUrl(116) },
      { index: 117, title: 'Lecture 117: Maximum XOR With an Element From Array (Queries & Trie Bit Manipulation)', duration: '58 mins', youtubeUrl: makeVideoUrl(117) }
    ]
  },
  {
    id: 'advanced-topics',
    title: 'Advanced Topics',
    videoCount: 24,
    startIndex: 118,
    videos: [
      { index: 118, title: 'Lecture 118: Matrix Chain Multiplication (MCM) Partition DP', duration: '1 hr 10 mins', youtubeUrl: makeVideoUrl(118) },
      { index: 119, title: 'Lecture 119: Palindrome Partitioning II (Minimum Cuts using DP)', duration: '52 mins', youtubeUrl: makeVideoUrl(119) },
      { index: 120, title: 'Lecture 120: Burst Balloons (Hard Partition DP)', duration: '1 hr 05 mins', youtubeUrl: makeVideoUrl(120) },
      { index: 121, title: 'Lecture 121: Edit Distance (String Transformation with Insert, Delete, Replace)', duration: '1 hr 12 mins', youtubeUrl: makeVideoUrl(121) },
      { index: 122, title: 'Lecture 122: Wildcard Matching (DP with Pattern Matching)', duration: '58 mins', youtubeUrl: makeVideoUrl(122) },
      { index: 123, title: 'Lecture 123: Regular Expression Matching (Hard DP)', duration: '1 hr 15 mins', youtubeUrl: makeVideoUrl(123) },
      { index: 124, title: 'Lecture 124: Interleaving String using 2D DP', duration: '48 mins', youtubeUrl: makeVideoUrl(124) },
      { index: 125, title: 'Lecture 125: Distinct Subsequences (Count Occurrences of String T in S)', duration: '55 mins', youtubeUrl: makeVideoUrl(125) },
      { index: 126, title: 'Lecture 126: Longest Palindromic Substring & Subsequence (LPS)', duration: '1 hr 02 mins', youtubeUrl: makeVideoUrl(126) },
      { index: 127, title: 'Lecture 127: DP with Bitmasking Part 1 (Traveling Salesman Problem)', duration: '1 hr 20 mins', youtubeUrl: makeVideoUrl(127) },
      { index: 128, title: 'Lecture 128: DP with Bitmasking Part 2 (Assignments & Matching Problem)', duration: '1 hr 10 mins', youtubeUrl: makeVideoUrl(128) },
      { index: 129, title: 'Lecture 129: Digit DP Part 1 (Counting Numbers with Specific Digit Constraints)', duration: '1 hr 08 mins', youtubeUrl: makeVideoUrl(129) },
      { index: 130, title: 'Lecture 130: Digit DP Part 2 (Classy Numbers & Non-Zero Digit Sums)', duration: '58 mins', youtubeUrl: makeVideoUrl(130) },
      { index: 131, title: 'Lecture 131: DP on Trees Part 1 (Maximum Path Sum & Subtree Queries)', duration: '1 hr 15 mins', youtubeUrl: makeVideoUrl(131) },
      { index: 132, title: 'Lecture 132: DP on Trees Part 2 (Height of All Nodes & Re-rooting Technique)', duration: '1 hr 18 mins', youtubeUrl: makeVideoUrl(132) },
      { index: 133, title: 'Lecture 133: Fenwick Tree (Binary Indexed Tree - BIT) Range Updates & Point Queries', duration: '1 hr 12 mins', youtubeUrl: makeVideoUrl(133) },
      { index: 134, title: 'Lecture 134: Segment Tree Introduction (Build, Point Update, Range Query)', duration: '1 hr 25 mins', youtubeUrl: makeVideoUrl(134) },
      { index: 135, title: 'Lecture 135: Segment Tree Lazy Propagation for Efficient Range Updates', duration: '1 hr 30 mins', youtubeUrl: makeVideoUrl(135) },
      { index: 136, title: 'Lecture 136: Suffix Array & LCP Array (Longest Common Prefix)', duration: '1 hr 05 mins', youtubeUrl: makeVideoUrl(136) },
      { index: 137, title: 'Lecture 137: Suffix Automaton (Linear Time String Processing)', duration: '1 hr 10 mins', youtubeUrl: makeVideoUrl(137) },
      { index: 138, title: 'Lecture 138: Sliding Window Maximum & Deque Applications', duration: '50 mins', youtubeUrl: makeVideoUrl(138) },
      { index: 139, title: 'Lecture 139: LRU Cache & LFU Cache System Implementation', duration: '1 hr 08 mins', youtubeUrl: makeVideoUrl(139) },
      { index: 140, title: 'Lecture 140: Design Twitter & Real-Time Feed Ranking Algorithm', duration: '1 hr 15 mins', youtubeUrl: makeVideoUrl(140) },
      { index: 141, title: 'Lecture 141: Placement & FAANG Technical Interview Preparation Roadmap', duration: '1 hr 45 mins', youtubeUrl: makeVideoUrl(141) }
    ]
  }
];

export const LOVE_BABBAR_PLAYLIST: DsaPlaylistData = {
  id: 'love-babbar',
  title: 'Love Babbar DSA Interview Preparation Playlist',
  creator: 'Love Babbar',
  description: 'The Complete C++ Placement DSA Course by Love Babbar is your comprehensive guide to cracking coding interviews. It covers fundamental C++ concepts, including arrays, searching, and sorting, before diving deep into advanced Data Structures like Linked Lists, Stacks, Queues, Binary Trees, Binary Search Trees, Heaps, Hashmaps, and Tries. The course culminates with essential algorithms in Recursion, Backtracking, Graphs, and Dynamic Programming, ensuring you\'re fully prepared for technical roles.',
  playlistUrl: PLAYLIST_BASE,
  storageKey: 'algox_love_babbar_completed',
  modules: LOVE_BABBAR_MODULES
};

