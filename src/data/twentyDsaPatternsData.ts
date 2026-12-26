export interface PatternProblem {
  id: string;
  number: number;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  leetcodeUrl: string;
  gfgUrl: string;
}

export interface DsaPatternGroup {
  id: string;
  name: string;
  totalProblems: number;
  problems: PatternProblem[];
}

export const TWENTY_DSA_PATTERN_GROUPS: DsaPatternGroup[] = [
  {
    id: 'fast-and-slow-pointer',
    name: 'Fast and Slow Pointer',
    totalProblems: 4,
    problems: [
      {
        id: 'fast-slow-1',
        number: 1,
        title: 'Linked List Cycle',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/linked-list-cycle/',
        gfgUrl: 'https://www.geeksforgeeks.org/detect-loop-in-a-linked-list/'
      },
      {
        id: 'fast-slow-2',
        number: 2,
        title: 'Middle of the Linked List',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/middle-of-the-linked-list/',
        gfgUrl: 'https://www.geeksforgeeks.org/write-a-c-function-to-print-the-middle-of-the-linked-list/'
      },
      {
        id: 'fast-slow-3',
        number: 3,
        title: 'Linked List Cycle II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/linked-list-cycle-ii/',
        gfgUrl: 'https://www.geeksforgeeks.org/find-first-node-of-loop-in-a-linked-list/'
      },
      {
        id: 'fast-slow-4',
        number: 4,
        title: 'Happy Number',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/happy-number/',
        gfgUrl: 'https://www.geeksforgeeks.org/happy-number/'
      }
    ]
  },
  {
    id: 'overlapping-intervals',
    name: 'Overlapping Intervals',
    totalProblems: 5,
    problems: [
      {
        id: 'intervals-1',
        number: 5,
        title: 'Merge Intervals',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/merge-intervals/',
        gfgUrl: 'https://www.geeksforgeeks.org/merging-intervals/'
      },
      {
        id: 'intervals-2',
        number: 6,
        title: 'Insert Interval',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/insert-interval/',
        gfgUrl: 'https://www.geeksforgeeks.org/insert-in-sorted-and-non-overlapping-interval-array/'
      },
      {
        id: 'intervals-3',
        number: 7,
        title: 'Non-overlapping Intervals',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/non-overlapping-intervals/',
        gfgUrl: 'https://www.geeksforgeeks.org/minimum-number-of-intervals-to-remove-to-make-the-rest-non-overlapping/'
      },
      {
        id: 'intervals-4',
        number: 8,
        title: 'Meeting Rooms',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/meeting-rooms/',
        gfgUrl: 'https://www.geeksforgeeks.org/find-if-a-person-can-attend-all-meetings-or-not/'
      },
      {
        id: 'intervals-5',
        number: 9,
        title: 'Meeting Rooms II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/meeting-rooms-ii/',
        gfgUrl: 'https://www.geeksforgeeks.org/minimum-halls-required-for-class-scheduling/'
      }
    ]
  },
  {
    id: 'prefix-sum',
    name: 'Prefix Sum',
    totalProblems: 5,
    problems: [
      {
        id: 'prefix-1',
        number: 10,
        title: 'Range Sum Query - Immutable',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/range-sum-query-immutable/',
        gfgUrl: 'https://www.geeksforgeeks.org/prefix-sum-array-implementation-applications-competitive-programming/'
      },
      {
        id: 'prefix-2',
        number: 11,
        title: 'Subarray Sum Equals K',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/subarray-sum-equals-k/',
        gfgUrl: 'https://www.geeksforgeeks.org/number-subarrays-sum-exactly-equal-k/'
      },
      {
        id: 'prefix-3',
        number: 12,
        title: 'Contiguous Array',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/contiguous-array/',
        gfgUrl: 'https://www.geeksforgeeks.org/largest-subarray-with-equal-number-of-0s-and-1s/'
      },
      {
        id: 'prefix-4',
        number: 13,
        title: 'Product of Array Except Self',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/product-of-array-except-self/',
        gfgUrl: 'https://www.geeksforgeeks.org/a-product-array-puzzle/'
      },
      {
        id: 'prefix-5',
        number: 14,
        title: 'Find Pivot Index',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/find-pivot-index/',
        gfgUrl: 'https://www.geeksforgeeks.org/equilibrium-index-of-an-array/'
      }
    ]
  },
  {
    id: 'sliding-window',
    name: 'Sliding Window',
    totalProblems: 13,
    problems: [
      {
        id: 'sliding-1',
        number: 15,
        title: 'Maximum Average Subarray I',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-average-subarray-i/',
        gfgUrl: 'https://www.geeksforgeeks.org/find-maximum-average-subarray-of-k-length/'
      },
      {
        id: 'sliding-2',
        number: 16,
        title: 'Longest Substring Without Repeating Characters',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/',
        gfgUrl: 'https://www.geeksforgeeks.org/length-of-the-longest-substring-without-repeating-characters/'
      },
      {
        id: 'sliding-3',
        number: 17,
        title: 'Minimum Size Subarray Sum',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-size-subarray-sum/',
        gfgUrl: 'https://www.geeksforgeeks.org/minimum-length-subarray-sum-greater-given-value/'
      },
      {
        id: 'sliding-4',
        number: 18,
        title: 'Longest Repeating Character Replacement',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-repeating-character-replacement/',
        gfgUrl: 'https://www.geeksforgeeks.org/maximum-length-substring-having-all-same-characters-after-k-changes/'
      },
      {
        id: 'sliding-5',
        number: 19,
        title: 'Permutation in String',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/permutation-in-string/',
        gfgUrl: 'https://www.geeksforgeeks.org/check-if-a-permutation-of-a-string-is-a-substring-of-another-string/'
      },
      {
        id: 'sliding-6',
        number: 20,
        title: 'Sliding Window Maximum',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/sliding-window-maximum/',
        gfgUrl: 'https://www.geeksforgeeks.org/sliding-window-maximum-maximum-of-all-subarrays-of-size-k/'
      },
      {
        id: 'sliding-7',
        number: 21,
        title: 'Minimum Window Substring',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-window-substring/',
        gfgUrl: 'https://www.geeksforgeeks.org/find-the-smallest-window-in-a-string-containing-all-characters-of-another-string/'
      },
      {
        id: 'sliding-8',
        number: 22,
        title: 'Find All Anagrams in a String',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/find-all-anagrams-in-a-string/',
        gfgUrl: 'https://www.geeksforgeeks.org/anagram-substring-search-search-permutations/'
      },
      {
        id: 'sliding-9',
        number: 23,
        title: 'Max Consecutive Ones III',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/max-consecutive-ones-iii/',
        gfgUrl: 'https://www.geeksforgeeks.org/maximum-consecutive-ones-or-zeros-in-a-binary-array/'
      },
      {
        id: 'sliding-10',
        number: 24,
        title: 'Subarray Product Less Than K',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/subarray-product-less-than-k/',
        gfgUrl: 'https://www.geeksforgeeks.org/number-subarrays-product-less-k/'
      },
      {
        id: 'sliding-11',
        number: 25,
        title: 'Fruit Into Baskets',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/fruit-into-baskets/',
        gfgUrl: 'https://www.geeksforgeeks.org/fruit-into-baskets-problem/'
      },
      {
        id: 'sliding-12',
        number: 26,
        title: "Longest Subarray of 1's After Deleting One Element",
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/longest-subarray-of-1s-after-deleting-one-element/',
        gfgUrl: 'https://www.geeksforgeeks.org/longest-subarray-of-1s-after-deleting-one-element/'
      },
      {
        id: 'sliding-13',
        number: 27,
        title: 'Maximum Points You Can Obtain from Cards',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/',
        gfgUrl: 'https://www.geeksforgeeks.org/maximize-points-by-picking-k-cards-from-either-end/'
      }
    ]
  },
  {
    id: 'two-pointers',
    name: 'Two Pointers',
    totalProblems: 6,
    problems: [
      {
        id: 'twoptr-1',
        number: 28,
        title: 'Two Sum II - Input Array Is Sorted',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/',
        gfgUrl: 'https://www.geeksforgeeks.org/two-pointers-technique/'
      },
      {
        id: 'twoptr-2',
        number: 29,
        title: '3Sum',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/3sum/',
        gfgUrl: 'https://www.geeksforgeeks.org/find-a-triplet-that-sum-to-a-given-value/'
      },
      {
        id: 'twoptr-3',
        number: 30,
        title: 'Container With Most Water',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/container-with-most-water/',
        gfgUrl: 'https://www.geeksforgeeks.org/container-with-most-water/'
      },
      {
        id: 'twoptr-4',
        number: 31,
        title: 'Trapping Rain Water',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/trapping-rain-water/',
        gfgUrl: 'https://www.geeksforgeeks.org/trapping-rain-water/'
      },
      {
        id: 'twoptr-5',
        number: 32,
        title: 'Valid Palindrome',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/valid-palindrome/',
        gfgUrl: 'https://www.geeksforgeeks.org/sentence-palindrome-palindrome-removing-spaces-dots-etc/'
      },
      {
        id: 'twoptr-6',
        number: 33,
        title: 'Sort Colors',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/sort-colors/',
        gfgUrl: 'https://www.geeksforgeeks.org/sort-an-array-of-0s-1s-and-2s/'
      }
    ]
  },
  {
    id: 'cyclic-sort',
    name: 'Cyclic Sort (Index-Based)',
    totalProblems: 4,
    problems: [
      {
        id: 'cyclic-1',
        number: 34,
        title: 'Missing Number',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/missing-number/',
        gfgUrl: 'https://www.geeksforgeeks.org/find-the-missing-number/'
      },
      {
        id: 'cyclic-2',
        number: 35,
        title: 'Find All Numbers Disappeared in an Array',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/',
        gfgUrl: 'https://www.geeksforgeeks.org/find-all-disappeared-numbers-in-an-array/'
      },
      {
        id: 'cyclic-3',
        number: 36,
        title: 'Find the Duplicate Number',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/find-the-duplicate-number/',
        gfgUrl: 'https://www.geeksforgeeks.org/find-duplicates-in-on-time-and-constant-extra-space/'
      },
      {
        id: 'cyclic-4',
        number: 37,
        title: 'First Missing Positive',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/first-missing-positive/',
        gfgUrl: 'https://www.geeksforgeeks.org/find-the-smallest-positive-number-missing-from-an-unsorted-array/'
      }
    ]
  },
  {
    id: 'reversal-of-linked-list',
    name: 'Reversal of Linked List (In-place)',
    totalProblems: 3,
    problems: [
      {
        id: 'rev-ll-1',
        number: 38,
        title: 'Reverse Linked List',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/reverse-linked-list/',
        gfgUrl: 'https://www.geeksforgeeks.org/reverse-a-linked-list/'
      },
      {
        id: 'rev-ll-2',
        number: 39,
        title: 'Reverse Linked List II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/reverse-linked-list-ii/',
        gfgUrl: 'https://www.geeksforgeeks.org/reverse-sublist-linked-list/'
      },
      {
        id: 'rev-ll-3',
        number: 40,
        title: 'Reverse Nodes in k-Group',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/reverse-nodes-in-k-group/',
        gfgUrl: 'https://www.geeksforgeeks.org/reverse-a-list-in-groups-of-given-size/'
      }
    ]
  },
  {
    id: 'matrix-manipulation',
    name: 'Matrix Manipulation',
    totalProblems: 4,
    problems: [
      {
        id: 'matrix-1',
        number: 41,
        title: 'Rotate Image',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/rotate-image/',
        gfgUrl: 'https://www.geeksforgeeks.org/rotate-a-matrix-by-90-degree-in-clockwise-direction-without-using-any-extra-space/'
      },
      {
        id: 'matrix-2',
        number: 42,
        title: 'Spiral Matrix',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/spiral-matrix/',
        gfgUrl: 'https://www.geeksforgeeks.org/print-a-given-matrix-in-spiral-form/'
      },
      {
        id: 'matrix-3',
        number: 43,
        title: 'Set Matrix Zeroes',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/set-matrix-zeroes/',
        gfgUrl: 'https://www.geeksforgeeks.org/a-boolean-matrix-question/'
      },
      {
        id: 'matrix-4',
        number: 44,
        title: 'Search a 2D Matrix',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/search-a-2d-matrix/',
        gfgUrl: 'https://www.geeksforgeeks.org/search-in-a-row-wise-and-column-wise-sorted-2d-array/'
      }
    ]
  },
  {
    id: 'breadth-first-search',
    name: 'Breadth First Search (BFS)',
    totalProblems: 4,
    problems: [
      {
        id: 'bfs-1',
        number: 45,
        title: 'Binary Tree Level Order Traversal',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/binary-tree-level-order-traversal/',
        gfgUrl: 'https://www.geeksforgeeks.org/level-order-tree-traversal/'
      },
      {
        id: 'bfs-2',
        number: 46,
        title: 'Word Ladder',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/word-ladder/',
        gfgUrl: 'https://www.geeksforgeeks.org/word-ladder-length-of-shortest-chain-to-reach-a-target-word/'
      },
      {
        id: 'bfs-3',
        number: 47,
        title: 'Rotting Oranges',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/rotting-oranges/',
        gfgUrl: 'https://www.geeksforgeeks.org/minimum-time-required-so-that-all-oranges-become-rotten/'
      },
      {
        id: 'bfs-4',
        number: 48,
        title: 'Shortest Path in Binary Matrix',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/shortest-path-in-binary-matrix/',
        gfgUrl: 'https://www.geeksforgeeks.org/shortest-path-in-a-binary-maze/'
      }
    ]
  },
  {
    id: 'depth-first-search',
    name: 'Depth First Search (DFS)',
    totalProblems: 5,
    problems: [
      {
        id: 'dfs-1',
        number: 49,
        title: 'Number of Islands',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/number-of-islands/',
        gfgUrl: 'https://www.geeksforgeeks.org/find-number-of-islands/'
      },
      {
        id: 'dfs-2',
        number: 50,
        title: 'Max Area of Island',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/max-area-of-island/',
        gfgUrl: 'https://www.geeksforgeeks.org/find-the-area-of-the-largest-region-of-1s/'
      },
      {
        id: 'dfs-3',
        number: 51,
        title: 'Clone Graph',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/clone-graph/',
        gfgUrl: 'https://www.geeksforgeeks.org/clone-an-undirected-graph/'
      },
      {
        id: 'dfs-4',
        number: 52,
        title: 'Pacific Atlantic Water Flow',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/pacific-atlantic-water-flow/',
        gfgUrl: 'https://www.geeksforgeeks.org/pacific-atlantic-water-flow/'
      },
      {
        id: 'dfs-5',
        number: 53,
        title: 'Surrounded Regions',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/surrounded-regions/',
        gfgUrl: 'https://www.geeksforgeeks.org/given-matrix-o-x-replace-o-x-surrounded-x/'
      }
    ]
  },
  {
    id: 'backtracking',
    name: 'Backtracking',
    totalProblems: 7,
    problems: [
      {
        id: 'bt-1',
        number: 54,
        title: 'Subsets',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/subsets/',
        gfgUrl: 'https://www.geeksforgeeks.org/backtracking-to-find-all-subsets/'
      },
      {
        id: 'bt-2',
        number: 55,
        title: 'Permutations',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/permutations/',
        gfgUrl: 'https://www.geeksforgeeks.org/write-a-c-program-to-print-all-permutations-of-a-given-string/'
      },
      {
        id: 'bt-3',
        number: 56,
        title: 'Combination Sum',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/combination-sum/',
        gfgUrl: 'https://www.geeksforgeeks.org/combinational-sum/'
      },
      {
        id: 'bt-4',
        number: 57,
        title: 'Word Search',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/word-search/',
        gfgUrl: 'https://www.geeksforgeeks.org/search-a-word-in-a-2d-grid-of-characters/'
      },
      {
        id: 'bt-5',
        number: 58,
        title: 'N-Queens',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/n-queens/',
        gfgUrl: 'https://www.geeksforgeeks.org/n-queen-problem-backtracking-3/'
      },
      {
        id: 'bt-6',
        number: 59,
        title: 'Palindrome Partitioning',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/palindrome-partitioning/',
        gfgUrl: 'https://www.geeksforgeeks.org/given-a-string-print-all-possible-palindromic-partitions/'
      },
      {
        id: 'bt-7',
        number: 60,
        title: 'Generate Parentheses',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/generate-parentheses/',
        gfgUrl: 'https://www.geeksforgeeks.org/print-all-combinations-of-balanced-parentheses/'
      }
    ]
  },
  {
    id: 'modified-binary-search',
    name: 'Modified Binary Search',
    totalProblems: 9,
    problems: [
      {
        id: 'mbs-1',
        number: 61,
        title: 'Binary Search',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/binary-search/',
        gfgUrl: 'https://www.geeksforgeeks.org/binary-search/'
      },
      {
        id: 'mbs-2',
        number: 62,
        title: 'Search in Rotated Sorted Array',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/search-in-rotated-sorted-array/',
        gfgUrl: 'https://www.geeksforgeeks.org/search-an-element-in-a-sorted-and-pivoted-array/'
      },
      {
        id: 'mbs-3',
        number: 63,
        title: 'Find First and Last Position of Element in Sorted Array',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/',
        gfgUrl: 'https://www.geeksforgeeks.org/find-first-and-last-positions-of-an-element-in-a-sorted-array/'
      },
      {
        id: 'mbs-4',
        number: 64,
        title: 'Search a 2D Matrix II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/search-a-2d-matrix-ii/',
        gfgUrl: 'https://www.geeksforgeeks.org/search-in-a-row-wise-and-column-wise-sorted-2d-array/'
      },
      {
        id: 'mbs-5',
        number: 65,
        title: 'Find Minimum in Rotated Sorted Array',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/',
        gfgUrl: 'https://www.geeksforgeeks.org/find-minimum-element-in-a-sorted-and-rotated-array/'
      },
      {
        id: 'mbs-6',
        number: 66,
        title: 'Koko Eating Bananas',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/koko-eating-bananas/',
        gfgUrl: 'https://www.geeksforgeeks.org/koko-eating-bananas/'
      },
      {
        id: 'mbs-7',
        number: 67,
        title: 'Capacity To Ship Packages Within D Days',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/',
        gfgUrl: 'https://www.geeksforgeeks.org/capacity-to-ship-packages-within-d-days/'
      },
      {
        id: 'mbs-8',
        number: 68,
        title: 'Peak Index in a Mountain Array',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/peak-index-in-a-mountain-array/',
        gfgUrl: 'https://www.geeksforgeeks.org/find-a-peak-in-a-given-array/'
      },
      {
        id: 'mbs-9',
        number: 69,
        title: 'Median of Two Sorted Arrays',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/median-of-two-sorted-arrays/',
        gfgUrl: 'https://www.geeksforgeeks.org/median-of-two-sorted-arrays-of-different-sizes/'
      }
    ]
  },
  {
    id: 'bitwise-xor',
    name: 'Bitwise XOR',
    totalProblems: 5,
    problems: [
      {
        id: 'xor-1',
        number: 70,
        title: 'Single Number',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/single-number/',
        gfgUrl: 'https://www.geeksforgeeks.org/find-element-appears-once-array-every-element-appears-twice/'
      },
      {
        id: 'xor-2',
        number: 71,
        title: 'Single Number II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/single-number-ii/',
        gfgUrl: 'https://www.geeksforgeeks.org/find-the-element-that-appears-once/'
      },
      {
        id: 'xor-3',
        number: 72,
        title: 'Single Number III',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/single-number-iii/',
        gfgUrl: 'https://www.geeksforgeeks.org/find-two-non-repeating-elements-in-an-array-of-repeating-elements/'
      },
      {
        id: 'xor-4',
        number: 73,
        title: 'Missing Number',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/missing-number/',
        gfgUrl: 'https://www.geeksforgeeks.org/find-the-missing-number/'
      },
      {
        id: 'xor-5',
        number: 74,
        title: 'Counting Bits',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/counting-bits/',
        gfgUrl: 'https://www.geeksforgeeks.org/count-set-bits-in-an-integer/'
      }
    ]
  },
  {
    id: 'top-k-elements',
    name: "Top 'K' Elements",
    totalProblems: 4,
    problems: [
      {
        id: 'topk-1',
        number: 75,
        title: 'Kth Largest Element in an Array',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/kth-largest-element-in-an-array/',
        gfgUrl: 'https://www.geeksforgeeks.org/k-largestor-smallest-elements-in-an-array/'
      },
      {
        id: 'topk-2',
        number: 76,
        title: 'Top K Frequent Elements',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/top-k-frequent-elements/',
        gfgUrl: 'https://www.geeksforgeeks.org/find-k-numbers-occurrences-given-array/'
      },
      {
        id: 'topk-3',
        number: 77,
        title: 'K Closest Points to Origin',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/k-closest-points-to-origin/',
        gfgUrl: 'https://www.geeksforgeeks.org/find-k-closest-points-to-the-origin/'
      },
      {
        id: 'topk-4',
        number: 78,
        title: 'Sort Characters By Frequency',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/sort-characters-by-frequency/',
        gfgUrl: 'https://www.geeksforgeeks.org/sort-a-string-according-to-the-frequency-of-characters/'
      }
    ]
  },
  {
    id: 'k-way-merge',
    name: 'K-way Merge',
    totalProblems: 4,
    problems: [
      {
        id: 'kway-1',
        number: 79,
        title: 'Merge k Sorted Lists',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/merge-k-sorted-lists/',
        gfgUrl: 'https://www.geeksforgeeks.org/merge-k-sorted-linked-lists/'
      },
      {
        id: 'kway-2',
        number: 80,
        title: 'Kth Smallest Element in a Sorted Matrix',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/',
        gfgUrl: 'https://www.geeksforgeeks.org/kth-smallest-element-in-a-row-wise-and-column-wise-sorted-2d-array-set-1/'
      },
      {
        id: 'kway-3',
        number: 81,
        title: 'Find K Pairs with Smallest Sums',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/find-k-pairs-with-smallest-sums/',
        gfgUrl: 'https://www.geeksforgeeks.org/find-k-pairs-smallest-sums-two-arrays/'
      },
      {
        id: 'kway-4',
        number: 82,
        title: 'Smallest Range Covering Elements from K Lists',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/',
        gfgUrl: 'https://www.geeksforgeeks.org/find-smallest-range-containing-elements-from-k-lists/'
      }
    ]
  },
  {
    id: 'two-heaps',
    name: 'Two Heaps',
    totalProblems: 3,
    problems: [
      {
        id: 'twoheap-1',
        number: 83,
        title: 'Find Median from Data Stream',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/find-median-from-data-stream/',
        gfgUrl: 'https://www.geeksforgeeks.org/median-of-stream-of-running-integers-using-stl/'
      },
      {
        id: 'twoheap-2',
        number: 84,
        title: 'Sliding Window Median',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/sliding-window-median/',
        gfgUrl: 'https://www.geeksforgeeks.org/median-of-sliding-window-in-an-array/'
      },
      {
        id: 'twoheap-3',
        number: 85,
        title: 'IPO',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/ipo/',
        gfgUrl: 'https://www.geeksforgeeks.org/ipo-problem-greedy-priority-queue/'
      }
    ]
  },
  {
    id: 'monotonic-stack',
    name: 'Monotonic Stack',
    totalProblems: 6,
    problems: [
      {
        id: 'monostack-1',
        number: 86,
        title: 'Daily Temperatures',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/daily-temperatures/',
        gfgUrl: 'https://www.geeksforgeeks.org/daily-temperatures/'
      },
      {
        id: 'monostack-2',
        number: 87,
        title: 'Next Greater Element I',
        difficulty: 'Easy',
        leetcodeUrl: 'https://leetcode.com/problems/next-greater-element-i/',
        gfgUrl: 'https://www.geeksforgeeks.org/next-greater-element/'
      },
      {
        id: 'monostack-3',
        number: 88,
        title: 'Next Greater Element II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/next-greater-element-ii/',
        gfgUrl: 'https://www.geeksforgeeks.org/next-greater-element-in-circular-array/'
      },
      {
        id: 'monostack-4',
        number: 89,
        title: 'Online Stock Span',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/online-stock-span/',
        gfgUrl: 'https://www.geeksforgeeks.org/the-stock-span-problem/'
      },
      {
        id: 'monostack-5',
        number: 90,
        title: 'Largest Rectangle in Histogram',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/largest-rectangle-in-histogram/',
        gfgUrl: 'https://www.geeksforgeeks.org/largest-rectangle-under-histogram/'
      },
      {
        id: 'monostack-6',
        number: 91,
        title: 'Maximal Rectangle',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/maximal-rectangle/',
        gfgUrl: 'https://www.geeksforgeeks.org/maximum-size-rectangle-binary-sub-matrix-1s/'
      }
    ]
  },
  {
    id: 'trees',
    name: 'Trees',
    totalProblems: 32,
    problems: [
      { id: 'tree-1', number: 92, title: 'Maximum Depth of Binary Tree', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/', gfgUrl: 'https://www.geeksforgeeks.org/write-a-c-program-to-find-the-maximum-depth-or-height-of-a-tree/' },
      { id: 'tree-2', number: 93, title: 'Same Tree', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/same-tree/', gfgUrl: 'https://www.geeksforgeeks.org/write-c-code-to-determine-if-two-trees-are-identical/' },
      { id: 'tree-3', number: 94, title: 'Invert Binary Tree', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/invert-binary-tree/', gfgUrl: 'https://www.geeksforgeeks.org/write-an-efficient-c-function-to-convert-a-tree-into-its-mirror-tree/' },
      { id: 'tree-4', number: 95, title: 'Symmetric Tree', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/symmetric-tree/', gfgUrl: 'https://www.geeksforgeeks.org/symmetric-tree-tree-which-is-mirror-image-of-itself/' },
      { id: 'tree-5', number: 96, title: 'Diameter of Binary Tree', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/diameter-of-binary-tree/', gfgUrl: 'https://www.geeksforgeeks.org/diameter-of-a-binary-tree/' },
      { id: 'tree-6', number: 97, title: 'Balanced Binary Tree', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/balanced-binary-tree/', gfgUrl: 'https://www.geeksforgeeks.org/how-to-determine-if-a-binary-tree-is-balanced/' },
      { id: 'tree-7', number: 98, title: 'Lowest Common Ancestor of a BST', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/', gfgUrl: 'https://www.geeksforgeeks.org/lowest-common-ancestor-in-a-binary-search-tree/' },
      { id: 'tree-8', number: 99, title: 'Lowest Common Ancestor of a Binary Tree', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/', gfgUrl: 'https://www.geeksforgeeks.org/lowest-common-ancestor-binary-tree-set-1/' },
      { id: 'tree-9', number: 100, title: 'Binary Tree Right Side View', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/binary-tree-right-side-view/', gfgUrl: 'https://www.geeksforgeeks.org/print-right-view-binary-tree-2/' },
      { id: 'tree-10', number: 101, title: 'Count Good Nodes in Binary Tree', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/count-good-nodes-in-binary-tree/', gfgUrl: 'https://www.geeksforgeeks.org/count-good-nodes-in-binary-tree/' },
      { id: 'tree-11', number: 102, title: 'Validate Binary Search Tree', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/validate-binary-search-tree/', gfgUrl: 'https://www.geeksforgeeks.org/a-program-to-check-if-a-binary-tree-is-bst-or-not/' },
      { id: 'tree-12', number: 103, title: 'Kth Smallest Element in a BST', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/kth-smallest-element-in-a-bst/', gfgUrl: 'https://www.geeksforgeeks.org/find-k-th-smallest-element-in-bst-order-statistics-in-bst/' },
      { id: 'tree-13', number: 104, title: 'Construct Binary Tree from Preorder and Inorder Traversal', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/', gfgUrl: 'https://www.geeksforgeeks.org/construct-tree-from-given-inorder-and-preorder-traversal/' },
      { id: 'tree-14', number: 105, title: 'Binary Tree Maximum Path Sum', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/', gfgUrl: 'https://www.geeksforgeeks.org/find-maximum-path-sum-in-a-binary-tree/' },
      { id: 'tree-15', number: 106, title: 'Serialize and Deserialize Binary Tree', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/serialize-and-deserialize-a-binary-tree/', gfgUrl: 'https://www.geeksforgeeks.org/serialize-deserialize-binary-tree/' },
      { id: 'tree-16', number: 107, title: 'Subtree of Another Tree', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/subtree-of-another-tree/', gfgUrl: 'https://www.geeksforgeeks.org/check-if-a-binary-tree-is-subtree-of-another-binary-tree/' },
      { id: 'tree-17', number: 108, title: 'Flatten Binary Tree to Linked List', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/flatten-binary-tree-to-linked-list/', gfgUrl: 'https://www.geeksforgeeks.org/flatten-a-binary-tree-into-linked-list/' },
      { id: 'tree-18', number: 109, title: 'Binary Tree Zigzag Level Order Traversal', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/', gfgUrl: 'https://www.geeksforgeeks.org/zigzag-tree-traversal/' },
      { id: 'tree-19', number: 110, title: 'Populating Next Right Pointers in Each Node', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/populating-next-right-pointers-in-each-node/', gfgUrl: 'https://www.geeksforgeeks.org/connect-nodes-at-same-level/' },
      { id: 'tree-20', number: 111, title: 'Path Sum', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/path-sum/', gfgUrl: 'https://www.geeksforgeeks.org/root-to-leaf-path-sum-equal-to-a-given-number/' },
      { id: 'tree-21', number: 112, title: 'Path Sum II', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/path-sum-ii/', gfgUrl: 'https://www.geeksforgeeks.org/given-a-binary-tree-print-all-root-to-leaf-paths/' },
      { id: 'tree-22', number: 113, title: 'Path Sum III', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/path-sum-iii/', gfgUrl: 'https://www.geeksforgeeks.org/print-paths-root-specified-sum-binary-tree/' },
      { id: 'tree-23', number: 114, title: 'Binary Search Tree Iterator', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/binary-search-tree-iterator/', gfgUrl: 'https://www.geeksforgeeks.org/binary-search-tree-iterator/' },
      { id: 'tree-24', number: 115, title: 'Recover Binary Search Tree', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/recover-binary-search-tree/', gfgUrl: 'https://www.geeksforgeeks.org/fix-two-swapped-nodes-of-bst/' },
      { id: 'tree-25', number: 116, title: 'Delete Node in a BST', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/delete-node-in-a-bst/', gfgUrl: 'https://www.geeksforgeeks.org/binary-search-tree-set-2-delete/' },
      { id: 'tree-26', number: 117, title: 'Insert into a Binary Search Tree', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/insert-into-a-binary-search-tree/', gfgUrl: 'https://www.geeksforgeeks.org/binary-search-tree-set-1-search-and-insertion/' },
      { id: 'tree-27', number: 118, title: 'Trim a Binary Search Tree', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/trim-a-binary-search-tree/', gfgUrl: 'https://www.geeksforgeeks.org/remove-bst-keys-outside-the-given-range/' },
      { id: 'tree-28', number: 119, title: 'Maximum Width of Binary Tree', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/maximum-width-of-binary-tree/', gfgUrl: 'https://www.geeksforgeeks.org/maximum-width-of-a-binary-tree/' },
      { id: 'tree-29', number: 120, title: 'All Nodes Distance K in Binary Tree', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/', gfgUrl: 'https://www.geeksforgeeks.org/print-nodes-distance-k-given-node-binary-tree/' },
      { id: 'tree-30', number: 121, title: 'Vertical Order Traversal of a Binary Tree', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/', gfgUrl: 'https://www.geeksforgeeks.org/print-a-binary-tree-in-vertical-order-set-3-using-level-order-traversal/' },
      { id: 'tree-31', number: 122, title: 'Sum Root to Leaf Numbers', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/sum-root-to-leaf-numbers/', gfgUrl: 'https://www.geeksforgeeks.org/sum-numbers-formed-root-leaf-paths/' },
      { id: 'tree-32', number: 123, title: 'Binary Tree Postorder Traversal', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/binary-tree-postorder-traversal/', gfgUrl: 'https://www.geeksforgeeks.org/tree-traversals-inorder-preorder-and-postorder/' }
    ]
  },
  {
    id: 'dynamic-programming',
    name: 'Dynamic Programming',
    totalProblems: 35,
    problems: [
      { id: 'dp-1', number: 124, title: 'Climbing Stairs', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/climbing-stairs/', gfgUrl: 'https://www.geeksforgeeks.org/count-ways-reach-nth-stair/' },
      { id: 'dp-2', number: 125, title: 'Min Cost Climbing Stairs', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/min-cost-climbing-stairs/', gfgUrl: 'https://www.geeksforgeeks.org/min-cost-climbing-stairs/' },
      { id: 'dp-3', number: 126, title: 'House Robber', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/house-robber/', gfgUrl: 'https://www.geeksforgeeks.org/find-maximum-possible-stolen-value-houses/' },
      { id: 'dp-4', number: 127, title: 'House Robber II', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/house-robber-ii/', gfgUrl: 'https://www.geeksforgeeks.org/house-robber-problem-in-a-circular-street/' },
      { id: 'dp-5', number: 128, title: 'Longest Palindromic Substring', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/longest-palindromic-substring/', gfgUrl: 'https://www.geeksforgeeks.org/longest-palindromic-substring/' },
      { id: 'dp-6', number: 129, title: 'Palindromic Substrings', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/palindromic-substrings/', gfgUrl: 'https://www.geeksforgeeks.org/count-palindrome-sub-strings-string/' },
      { id: 'dp-7', number: 130, title: 'Decode Ways', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/decode-ways/', gfgUrl: 'https://www.geeksforgeeks.org/count-possible-decodings-given-digit-sequence/' },
      { id: 'dp-8', number: 131, title: 'Coin Change', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/coin-change/', gfgUrl: 'https://www.geeksforgeeks.org/coin-change-dp-7/' },
      { id: 'dp-9', number: 132, title: 'Maximum Product Subarray', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/maximum-product-subarray/', gfgUrl: 'https://www.geeksforgeeks.org/maximum-product-subarray/' },
      { id: 'dp-10', number: 133, title: 'Word Break', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/word-break/', gfgUrl: 'https://www.geeksforgeeks.org/word-break-problem-dp-32/' },
      { id: 'dp-11', number: 134, title: 'Longest Increasing Subsequence', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/longest-increasing-subsequence/', gfgUrl: 'https://www.geeksforgeeks.org/longest-increasing-subsequence-dp-3/' },
      { id: 'dp-12', number: 135, title: 'Partition Equal Subset Sum', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/partition-equal-subset-sum/', gfgUrl: 'https://www.geeksforgeeks.org/partition-problem-dp-18/' },
      { id: 'dp-13', number: 136, title: 'Unique Paths', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/unique-paths/', gfgUrl: 'https://www.geeksforgeeks.org/count-possible-paths-top-left-bottom-right-nxm-matrix/' },
      { id: 'dp-14', number: 137, title: 'Longest Common Subsequence', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/longest-common-subsequence/', gfgUrl: 'https://www.geeksforgeeks.org/longest-common-subsequence-dp-4/' },
      { id: 'dp-15', number: 138, title: 'Best Time to Buy and Sell Stock with Cooldown', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/', gfgUrl: 'https://www.geeksforgeeks.org/buy-and-sell-stocks-with-cooldown/' },
      { id: 'dp-16', number: 139, title: 'Coin Change II', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/coin-change-ii/', gfgUrl: 'https://www.geeksforgeeks.org/coin-change-dp-7/' },
      { id: 'dp-17', number: 140, title: 'Target Sum', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/target-sum/', gfgUrl: 'https://www.geeksforgeeks.org/target-sum-problem/' },
      { id: 'dp-18', number: 141, title: 'Interleaving String', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/interleaving-string/', gfgUrl: 'https://www.geeksforgeeks.org/find-if-a-string-is-interleaved-of-two-other-strings-dp-33/' },
      { id: 'dp-19', number: 142, title: 'Edit Distance', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/edit-distance/', gfgUrl: 'https://www.geeksforgeeks.org/edit-distance-dp-5/' },
      { id: 'dp-20', number: 143, title: 'Distinct Subsequences', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/distinct-subsequences/', gfgUrl: 'https://www.geeksforgeeks.org/count-distinct-occurrences-as-a-subsequence/' },
      { id: 'dp-21', number: 144, title: 'Minimum Path Sum', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/minimum-path-sum/', gfgUrl: 'https://www.geeksforgeeks.org/min-cost-path-dp-6/' },
      { id: 'dp-22', number: 145, title: 'Jump Game', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/jump-game/', gfgUrl: 'https://www.geeksforgeeks.org/minimum-number-of-jumps-to-reach-end-of-a-given-array/' },
      { id: 'dp-23', number: 146, title: 'Jump Game II', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/jump-game-ii/', gfgUrl: 'https://www.geeksforgeeks.org/minimum-number-jumps-reach-endset-2on-solution/' },
      { id: 'dp-24', number: 147, title: 'Maximal Square', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/maximal-square/', gfgUrl: 'https://www.geeksforgeeks.org/maximum-size-sub-matrix-with-all-1s-in-a-binary-matrix/' },
      { id: 'dp-25', number: 148, title: 'Russian Doll Envelopes', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/russian-doll-envelopes/', gfgUrl: 'https://www.geeksforgeeks.org/box-stacking-problem-dp-22/' },
      { id: 'dp-26', number: 149, title: 'Burst Balloons', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/burst-balloons/', gfgUrl: 'https://www.geeksforgeeks.org/burst-balloon-problem/' },
      { id: 'dp-27', number: 150, title: 'Regular Expression Matching', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/regular-expression-matching/', gfgUrl: 'https://www.geeksforgeeks.org/wildcard-pattern-matching/' },
      { id: 'dp-28', number: 151, title: 'Trapping Rain Water DP', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/trapping-rain-water/', gfgUrl: 'https://www.geeksforgeeks.org/trapping-rain-water/' },
      { id: 'dp-29', number: 152, title: 'Matrix Chain Multiplication', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/burst-balloons/', gfgUrl: 'https://www.geeksforgeeks.org/matrix-chain-multiplication-dp-8/' },
      { id: 'dp-30', number: 153, title: 'Palindrome Partitioning II', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/palindrome-partitioning-ii/', gfgUrl: 'https://www.geeksforgeeks.org/palindrome-partitioning-dp-17/' },
      { id: 'dp-31', number: 154, title: 'Longest String Chain', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/longest-string-chain/', gfgUrl: 'https://www.geeksforgeeks.org/longest-string-chain-problem/' },
      { id: 'dp-32', number: 155, title: '0/1 Knapsack Problem', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/partition-equal-subset-sum/', gfgUrl: 'https://www.geeksforgeeks.org/0-1-knapsack-problem-dp-10/' },
      { id: 'dp-33', number: 156, title: 'Rod Cutting Problem', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/integer-break/', gfgUrl: 'https://www.geeksforgeeks.org/cutting-a-rod-dp-13/' },
      { id: 'dp-34', number: 157, title: 'Subset Sum Problem', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/partition-equal-subset-sum/', gfgUrl: 'https://www.geeksforgeeks.org/subset-sum-problem-dp-25/' },
      { id: 'dp-35', number: 158, title: 'Count of Subset Sum', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/target-sum/', gfgUrl: 'https://www.geeksforgeeks.org/count-of-subsets-sum-equal-to-x/' }
    ]
  },
  {
    id: 'graphs',
    name: 'Graphs',
    totalProblems: 9,
    problems: [
      { id: 'graph-1', number: 159, title: 'Course Schedule', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/course-schedule/', gfgUrl: 'https://www.geeksforgeeks.org/find-whether-it-is-possible-to-finish-all-tasks-or-not-from-given-dependencies/' },
      { id: 'graph-2', number: 160, title: 'Course Schedule II', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/course-schedule-ii/', gfgUrl: 'https://www.geeksforgeeks.org/topological-sorting/' },
      { id: 'graph-3', number: 161, title: 'Graph Valid Tree', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/graph-valid-tree/', gfgUrl: 'https://www.geeksforgeeks.org/check-given-graph-tree/' },
      { id: 'graph-4', number: 162, title: 'Number of Connected Components in an Undirected Graph', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/', gfgUrl: 'https://www.geeksforgeeks.org/connected-components-in-an-undirected-graph/' },
      { id: 'graph-5', number: 163, title: 'Redundant Connection', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/redundant-connection/', gfgUrl: 'https://www.geeksforgeeks.org/detect-cycle-undirected-graph/' },
      { id: 'graph-6', number: 164, title: 'Network Delay Time', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/network-delay-time/', gfgUrl: 'https://www.geeksforgeeks.org/dijkstras-shortest-path-algorithm-greedy-algo-7/' },
      { id: 'graph-7', number: 165, title: 'Cheapest Flights Within K Stops', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/cheapest-flights-within-k-stops/', gfgUrl: 'https://www.geeksforgeeks.org/shortest-path-with-exactly-k-edges-in-a-directed-and-weighted-graph/' },
      { id: 'graph-8', number: 166, title: 'Reconstruct Itinerary', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/reconstruct-itinerary/', gfgUrl: 'https://www.geeksforgeeks.org/hierholzers-algorithm-directed-graph/' },
      { id: 'graph-9', number: 167, title: 'Alien Dictionary', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/alien-dictionary/', gfgUrl: 'https://www.geeksforgeeks.org/given-a-sorted-dictionary-of-an-alien-language-find-order-of-characters/' }
    ]
  },
  {
    id: 'greedy',
    name: 'Greedy',
    totalProblems: 7,
    problems: [
      { id: 'greedy-1', number: 168, title: 'Gas Station', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/gas-station/', gfgUrl: 'https://www.geeksforgeeks.org/find-a-tour-that-visits-all-stations/' },
      { id: 'greedy-2', number: 169, title: 'Hand of Straights', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/hand-of-straights/', gfgUrl: 'https://www.geeksforgeeks.org/check-if-array-can-be-divided-into-sets-of-k-consecutive-numbers/' },
      { id: 'greedy-3', number: 170, title: 'Merge Triplets to Form Target Triplet', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/merge-triplets-to-form-target-triplet/', gfgUrl: 'https://www.geeksforgeeks.org/greedy-algorithms/' },
      { id: 'greedy-4', number: 171, title: 'Partition Labels', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/partition-labels/', gfgUrl: 'https://www.geeksforgeeks.org/partition-into-minimum-number-of-distinct-groups/' },
      { id: 'greedy-5', number: 172, title: 'Valid Parenthesis String', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/valid-parenthesis-string/', gfgUrl: 'https://www.geeksforgeeks.org/check-for-balanced-parentheses-in-an-expression/' },
      { id: 'greedy-6', number: 173, title: 'Non-overlapping Intervals Greedy', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/non-overlapping-intervals/', gfgUrl: 'https://www.geeksforgeeks.org/activity-selection-problem-greedy-algo-1/' },
      { id: 'greedy-7', number: 174, title: 'Candy', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/candy/', gfgUrl: 'https://www.geeksforgeeks.org/candy-distribution-problem/' }
    ]
  },
  {
    id: 'design-data-structure',
    name: 'Design Data Structure',
    totalProblems: 6,
    problems: [
      { id: 'design-1', number: 175, title: 'LRU Cache', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/lru-cache/', gfgUrl: 'https://www.geeksforgeeks.org/lru-cache-implementation/' },
      { id: 'design-2', number: 176, title: 'LFU Cache', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/lfu-cache/', gfgUrl: 'https://www.geeksforgeeks.org/least-frequently-used-lfu-cache-implementation/' },
      { id: 'design-3', number: 177, title: 'Implement Trie (Prefix Tree)', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/implement-trie-prefix-tree/', gfgUrl: 'https://www.geeksforgeeks.org/trie-insert-and-search/' },
      { id: 'design-4', number: 178, title: 'Design Add and Search Words Data Structure', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/design-add-and-search-words-data-structure/', gfgUrl: 'https://www.geeksforgeeks.org/pattern-searching-using-trie-swapped-characters/' },
      { id: 'design-5', number: 179, title: 'Design Twitter', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/design-twitter/', gfgUrl: 'https://www.geeksforgeeks.org/design-twitter-a-system-design-interview-question/' },
      { id: 'design-6', number: 180, title: 'Min Stack', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/min-stack/', gfgUrl: 'https://www.geeksforgeeks.org/design-a-stack-that-supports-getmin-in-o1-time-and-o1-extra-space/' }
    ]
  }
];
