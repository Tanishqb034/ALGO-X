export interface MasterPatternItem {
  id: number;
  pattern: string;
  priority: number; // 3 to 5 stars
  category: string;
  description: string;
  keywords: string[];
  templateSnippet?: string;
  problems: Array<{
    lcNumber: number | string;
    name: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    leetcodeUrl: string;
  }>;
}

export const MASTER_40_PATTERNS: MasterPatternItem[] = [
  {
    id: 1,
    pattern: 'Hashing / Frequency Map',
    priority: 5,
    category: 'Hash Table',
    description: 'Store value → frequency, value → index, or prefix → frequency for O(1) lookups and counting.',
    keywords: ['frequency', 'duplicate', 'count', 'occurrence', 'lookup', 'complement', 'last position'],
    templateSnippet: `unordered_map<int, int> freq;\nfor (int x : nums) freq[x]++;`,
    problems: [
      { lcNumber: 1, name: 'Two Sum', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/two-sum/' },
      { lcNumber: 128, name: 'Longest Consecutive Sequence', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/longest-consecutive-sequence/' },
      { lcNumber: 287, name: 'Find the Duplicate Number', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/find-the-duplicate-number/' },
      { lcNumber: 347, name: 'Top K Frequent Elements', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/top-k-frequent-elements/' },
      { lcNumber: 451, name: 'Sort Characters By Frequency', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/sort-characters-by-frequency/' },
      { lcNumber: 560, name: 'Subarray Sum Equals K', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/subarray-sum-equals-k/' },
      { lcNumber: 692, name: 'Top K Frequent Words', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/top-k-frequent-words/' }
    ]
  },
  {
    id: 2,
    pattern: 'Two Pointers',
    priority: 5,
    category: 'Arrays & Strings',
    description: 'Shrink or expand search space from both ends or same direction based on target sum comparisons.',
    keywords: ['sorted array', 'pair', 'triplet', 'closest', 'target sum', 'maximize/minimize', 'in-place'],
    templateSnippet: `sort(nums.begin(), nums.end());\nint left = 0, right = n - 1;\nwhile (left < right) {\n  int sum = nums[left] + nums[right];\n  if (sum == target) return {left, right};\n  else if (sum < target) left++;\n  else right--;\n}`,
    problems: [
      { lcNumber: 11, name: 'Container With Most Water', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/container-with-most-water/' },
      { lcNumber: 15, name: '3Sum', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/3sum/' },
      { lcNumber: 16, name: '3Sum Closest', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/3sum-closest/' },
      { lcNumber: 18, name: '4Sum', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/4sum/' },
      { lcNumber: 167, name: 'Two Sum II - Input Array Is Sorted', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/' },
      { lcNumber: 881, name: 'Boats to Save People', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/boats-to-save-people/' },
      { lcNumber: 1679, name: 'Max Number of K-Sum Pairs', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/max-number-of-k-sum-pairs/' },
      { lcNumber: 2563, name: 'Count the Number of Fair Pairs', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/count-the-number-of-fair-pairs/' }
    ]
  },
  {
    id: 3,
    pattern: 'Sliding Window',
    priority: 5,
    category: 'Arrays & Strings',
    description: 'Maintain a contiguous window state [left ... right]. Expand right, shrink left when invalid.',
    keywords: ['longest substring', 'shortest subarray', 'at most K', 'exactly K', 'window of size K', 'consecutive'],
    templateSnippet: `int left = 0, maxLen = 0;\nfor (int right = 0; right < n; right++) {\n  add(nums[right]);\n  while (window_invalid) {\n    remove(nums[left]);\n    left++;\n  }\n  maxLen = max(maxLen, right - left + 1);\n}`,
    problems: [
      { lcNumber: 3, name: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/' },
      { lcNumber: 209, name: 'Minimum Size Subarray Sum', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/minimum-size-subarray-sum/' },
      { lcNumber: 424, name: 'Longest Repeating Character Replacement', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/longest-repeating-character-replacement/' },
      { lcNumber: 713, name: 'Subarray Product Less Than K', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/subarray-product-less-than-k/' },
      { lcNumber: 904, name: 'Fruit Into Baskets', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/fruit-into-baskets/' },
      { lcNumber: 1004, name: 'Max Consecutive Ones III', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/max-consecutive-ones-iii/' },
      { lcNumber: 1456, name: 'Maximum Number of Vowels in a Substring of Given Length', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/' },
      { lcNumber: 2958, name: 'Longest Subarray With at Most K Frequency', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/longest-subarray-with-at-most-k-frequency/' }
    ]
  },
  {
    id: 4,
    pattern: 'Prefix Sum',
    priority: 5,
    category: 'Arrays',
    description: 'Precompute running cumulative sums so range sum [i..j] is computed in O(1) time using prefix[j+1] - prefix[i].',
    keywords: ['subarray sum', 'range sum', 'sum equals K', 'divisible by K', 'count subarrays'],
    templateSnippet: `unordered_map<int, int> mp; mp[0] = 1;\nint prefix = 0, count = 0;\nfor (int x : nums) {\n  prefix += x;\n  if (mp.count(prefix - target)) count += mp[prefix - target];\n  mp[prefix]++;\n}`,
    problems: [
      { lcNumber: 523, name: 'Continuous Subarray Sum', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/continuous-subarray-sum/' },
      { lcNumber: 525, name: 'Contiguous Array', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/contiguous-array/' },
      { lcNumber: 560, name: 'Subarray Sum Equals K', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/subarray-sum-equals-k/' },
      { lcNumber: 2270, name: 'Number of Ways to Split Array', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/number-of-ways-to-split-array/' }
    ]
  },
  {
    id: 5,
    pattern: 'Difference Array',
    priority: 3,
    category: 'Arrays',
    description: 'Apply multiple range updates [L, R] by +val in O(1) time by modifying diff[L] += val and diff[R+1] -= val.',
    keywords: ['range updates', 'car pooling', 'booking intervals', 'flights'],
    problems: [
      { lcNumber: 1094, name: 'Car Pooling', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/car-pooling/' },
      { lcNumber: 1109, name: 'Corporate Flight Bookings', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/corporate-flight-bookings/' }
    ]
  },
  {
    id: 6,
    pattern: "Kadane's Algorithm",
    priority: 4,
    category: 'Dynamic Programming',
    description: 'Find maximum contiguous subarray sum in O(N) by resetting current sum to 0 whenever it drops negative.',
    keywords: ['maximum subarray', 'largest sum', 'contiguous sequence'],
    templateSnippet: `int maxSum = nums[0], curr = 0;\nfor (int x : nums) {\n  curr = max(x, curr + x);\n  maxSum = max(maxSum, curr);\n}`,
    problems: [
      { lcNumber: 53, name: 'Maximum Subarray', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/maximum-subarray/' },
      { lcNumber: 918, name: 'Maximum Sum Circular Subarray', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/maximum-sum-circular-subarray/' },
      { lcNumber: 152, name: 'Maximum Product Subarray', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/maximum-product-subarray/' }
    ]
  },
  {
    id: 7,
    pattern: 'Binary Search',
    priority: 5,
    category: 'Searching',
    description: 'Divide sorted or monotonic search space in half each iteration to achieve O(log N) lookup.',
    keywords: ['sorted array', 'rotated sorted', 'first/last position', 'peak element'],
    templateSnippet: `int low = 0, high = n - 1;\nwhile (low <= high) {\n  int mid = low + (high - low) / 2;\n  if (nums[mid] == target) return mid;\n  if (nums[low] <= nums[mid]) { /* left sorted */ }\n  else { /* right sorted */ }\n}`,
    problems: [
      { lcNumber: 33, name: 'Search in Rotated Sorted Array', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/search-in-rotated-sorted-array/' },
      { lcNumber: 34, name: 'Find First and Last Position of Element', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/' },
      { lcNumber: 153, name: 'Find Minimum in Rotated Sorted Array', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/' },
      { lcNumber: 162, name: 'Find Peak Element', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/find-peak-element/' },
      { lcNumber: 540, name: 'Single Element in a Sorted Array', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/single-element-in-a-sorted-array/' }
    ]
  },
  {
    id: 8,
    pattern: 'Binary Search on Answer',
    priority: 5,
    category: 'Searching',
    description: 'When checking feasibility canBeDone(mid) is monotonic, binary search over the output range [low, high].',
    keywords: ['minimum maximum', 'maximum minimum', 'least capacity', 'koko bananas', 'aggressive cows'],
    templateSnippet: `int low = minVal, high = maxVal, ans = high;\nwhile (low <= high) {\n  int mid = low + (high - low) / 2;\n  if (isValid(mid)) { ans = mid; high = mid - 1; }\n  else { low = mid + 1; }\n}`,
    problems: [
      { lcNumber: 875, name: 'Koko Eating Bananas', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/koko-eating-bananas/' },
      { lcNumber: 1011, name: 'Capacity To Ship Packages Within D Days', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/' },
      { lcNumber: 2517, name: 'Maximum Tastiness of Candy Basket', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/maximum-tastiness-of-candy-basket/' }
    ]
  },
  {
    id: 9,
    pattern: 'Sorting + Greedy',
    priority: 5,
    category: 'Greedy',
    description: 'Sort first to establish an optimal order, then make locally optimal greedy choices.',
    keywords: ['intervals', 'scheduling', 'minimum operations', 'maximum total'],
    problems: [
      { lcNumber: 75, name: 'Sort Colors', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/sort-colors/' },
      { lcNumber: 215, name: 'Kth Largest Element in an Array', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/kth-largest-element-in-an-array/' },
      { lcNumber: 846, name: 'Hand of Straights', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/hand-of-straights/' },
      { lcNumber: 1481, name: 'Least Number of Unique Integers after K Removals', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/least-number-of-unique-integers-after-k-removals/' }
    ]
  },
  {
    id: 10,
    pattern: 'Fast & Slow Pointers',
    priority: 4,
    category: 'Linked Lists & Cycles',
    description: "Floyd's cycle-finding algorithm: slow moves 1 step, fast moves 2 steps to detect loops or find midpoints.",
    keywords: ['detect cycle', 'middle of linked list', 'find duplicate number', 'happy number'],
    problems: [
      { lcNumber: 141, name: 'Linked List Cycle', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/linked-list-cycle/' },
      { lcNumber: 142, name: 'Linked List Cycle II', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/linked-list-cycle-ii/' },
      { lcNumber: 287, name: 'Find the Duplicate Number', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/find-the-duplicate-number/' },
      { lcNumber: 876, name: 'Middle of the Linked List', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/middle-of-the-linked-list/' }
    ]
  },
  {
    id: 11,
    pattern: 'Stack',
    priority: 5,
    category: 'Stack',
    description: 'LIFO data structure for tracking parenthetical nesting, expression evaluation, and undoing operations.',
    keywords: ['parentheses', 'nested', 'evaluate reverse polish', 'decode string', 'remove stars'],
    problems: [
      { lcNumber: 20, name: 'Valid Parentheses', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/valid-parentheses/' },
      { lcNumber: 150, name: 'Evaluate Reverse Polish Notation', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/evaluate-reverse-polish-notation/' },
      { lcNumber: 394, name: 'Decode String', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/decode-string/' },
      { lcNumber: 2390, name: 'Removing Stars From a String', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/removing-stars-from-a-string/' }
    ]
  },
  {
    id: 12,
    pattern: 'Monotonic Stack',
    priority: 5,
    category: 'Stack',
    description: 'Maintain elements in strictly increasing or decreasing order to resolve Next/Previous Greater/Smaller element in O(N).',
    keywords: ['next greater', 'next smaller', 'histogram', 'trapping rain water', 'daily temperatures'],
    templateSnippet: `stack<int> st;\nvector<int> res(n, -1);\nfor (int i = 0; i < n; i++) {\n  while (!st.empty() && nums[st.top()] < nums[i]) {\n    res[st.top()] = nums[i];\n    st.pop();\n  }\n  st.push(i);\n}`,
    problems: [
      { lcNumber: 42, name: 'Trapping Rain Water', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/trapping-rain-water/' },
      { lcNumber: 84, name: 'Largest Rectangle in Histogram', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/largest-rectangle-in-histogram/' },
      { lcNumber: 402, name: 'Remove K Digits', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/remove-k-digits/' },
      { lcNumber: 503, name: 'Next Greater Element II', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/next-greater-element-ii/' },
      { lcNumber: 739, name: 'Daily Temperatures', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/daily-temperatures/' }
    ]
  },
  {
    id: 13,
    pattern: 'Monotonic Queue / Deque',
    priority: 4,
    category: 'Queue',
    description: 'Double-ended queue maintaining sorted sliding window maximums or minimums in O(1) amortized time.',
    keywords: ['sliding window maximum', 'window min/max', 'continuous subarray limit'],
    problems: [
      { lcNumber: 239, name: 'Sliding Window Maximum', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/sliding-window-maximum/' },
      { lcNumber: 1438, name: 'Longest Continuous Subarray With Absolute Diff <= Limit', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/' }
    ]
  },
  {
    id: 14,
    pattern: 'Heap / Priority Queue',
    priority: 5,
    category: 'Heap',
    description: 'Logarithmic min/max retrieval for streaming data, scheduling, and K-way merging.',
    keywords: ['top k', 'kth largest', 'kth smallest', 'most frequent', 'median in stream'],
    problems: [
      { lcNumber: 215, name: 'Kth Largest Element in an Array', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/kth-largest-element-in-an-array/' },
      { lcNumber: 295, name: 'Find Median from Data Stream', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/find-median-from-data-stream/' },
      { lcNumber: 347, name: 'Top K Frequent Elements', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/top-k-frequent-elements/' },
      { lcNumber: 692, name: 'Top K Frequent Words', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/top-k-frequent-words/' }
    ]
  },
  {
    id: 15,
    pattern: 'Top K Elements',
    priority: 5,
    category: 'Heap',
    description: 'Maintain a min-heap of fixed size K. If current > heap top, pop and push current. Time: O(N log K).',
    keywords: ['top K elements', 'k most frequent', 'k closest points'],
    problems: [
      { lcNumber: 347, name: 'Top K Frequent Elements', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/top-k-frequent-elements/' },
      { lcNumber: 973, name: 'K Closest Points to Origin', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/k-closest-points-to-origin/' }
    ]
  },
  {
    id: 16,
    pattern: 'Merge Intervals',
    priority: 4,
    category: 'Intervals',
    description: 'Sort intervals by start time; merge overlapping intervals [start_i, end_i] when curr.start <= prev.end.',
    keywords: ['intervals', 'merge', 'insert interval', 'non-overlapping'],
    problems: [
      { lcNumber: 56, name: 'Merge Intervals', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/merge-intervals/' },
      { lcNumber: 57, name: 'Insert Interval', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/insert-interval/' },
      { lcNumber: 435, name: 'Non-overlapping Intervals', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/non-overlapping-intervals/' }
    ]
  },
  {
    id: 17,
    pattern: 'Cyclic Sort',
    priority: 4,
    category: 'Arrays',
    description: 'For numbers in range [1..n] or [0..n], place each number at index nums[i] - 1 in O(N) time and O(1) space.',
    keywords: ['numbers 1 to n', 'missing number', 'duplicate number', 'first missing positive'],
    problems: [
      { lcNumber: 41, name: 'First Missing Positive', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/first-missing-positive/' },
      { lcNumber: 268, name: 'Missing Number', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/missing-number/' },
      { lcNumber: 448, name: 'Find All Numbers Disappeared in an Array', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/' }
    ]
  },
  {
    id: 18,
    pattern: 'Linked List Reversal',
    priority: 4,
    category: 'Linked List',
    description: 'In-place 3-pointer manipulation (prev, curr, next) to reverse full or sub-segments of a linked list.',
    keywords: ['reverse linked list', 'reverse in k-group', 'palindrome linked list'],
    problems: [
      { lcNumber: 206, name: 'Reverse Linked List', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/reverse-linked-list/' },
      { lcNumber: 92, name: 'Reverse Linked List II', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/reverse-linked-list-ii/' },
      { lcNumber: 25, name: 'Reverse Nodes in k-Group', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/reverse-nodes-in-k-group/' }
    ]
  },
  {
    id: 19,
    pattern: 'Tree DFS',
    priority: 5,
    category: 'Binary Trees',
    description: 'Recursive pre-order, in-order, or post-order traversal to compute depths, paths, LCA, and maximum path sums.',
    keywords: ['tree depth', 'lowest common ancestor', 'path sum', 'diameter of binary tree'],
    problems: [
      { lcNumber: 104, name: 'Maximum Depth of Binary Tree', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/' },
      { lcNumber: 124, name: 'Binary Tree Maximum Path Sum', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/' },
      { lcNumber: 236, name: 'Lowest Common Ancestor of a Binary Tree', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/' }
    ]
  },
  {
    id: 20,
    pattern: 'Tree BFS',
    priority: 5,
    category: 'Binary Trees',
    description: 'Queue-based level-by-level traversal for minimum depth, zigzag orders, and right/left side views.',
    keywords: ['level order', 'zigzag', 'right side view', 'nearest leaf'],
    problems: [
      { lcNumber: 102, name: 'Binary Tree Level Order Traversal', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/binary-tree-level-order-traversal/' },
      { lcNumber: 199, name: 'Binary Tree Right Side View', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/binary-tree-right-side-view/' }
    ]
  },
  {
    id: 21,
    pattern: 'Tree Construction / Recursion',
    priority: 4,
    category: 'Binary Trees',
    description: 'Reconstruct binary trees from preorder + inorder or serialize/deserialize via pre-order tokens.',
    keywords: ['construct from preorder and inorder', 'serialize deserialize binary tree'],
    problems: [
      { lcNumber: 105, name: 'Construct Binary Tree from Preorder and Inorder Traversal', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/' },
      { lcNumber: 297, name: 'Serialize and Deserialize Binary Tree', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/serialize-and-deserialize-binary-tree/' }
    ]
  },
  {
    id: 22,
    pattern: 'BST Patterns',
    priority: 4,
    category: 'Binary Search Trees',
    description: 'Leverage left < root < right property. In-order traversal of BST produces strictly sorted array.',
    keywords: ['validate BST', 'kth smallest in BST', 'LCA in BST'],
    problems: [
      { lcNumber: 98, name: 'Validate Binary Search Tree', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/validate-binary-search-tree/' },
      { lcNumber: 230, name: 'Kth Smallest Element in a BST', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/kth-smallest-element-in-a-bst/' },
      { lcNumber: 235, name: 'Lowest Common Ancestor of a BST', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-bst/' }
    ]
  },
  {
    id: 23,
    pattern: 'Graph DFS',
    priority: 5,
    category: 'Graphs',
    description: 'Explore connected components, detect cycles in directed graphs (using 3 colors), and topological ordering.',
    keywords: ['number of islands', 'connected components', 'clone graph', 'cycle in graph'],
    problems: [
      { lcNumber: 200, name: 'Number of Islands', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/number-of-islands/' },
      { lcNumber: 133, name: 'Clone Graph', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/clone-graph/' },
      { lcNumber: 547, name: 'Number of Provinces', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/number-of-provinces/' }
    ]
  },
  {
    id: 24,
    pattern: 'Graph BFS',
    priority: 5,
    category: 'Graphs',
    description: 'Shortest path in unweighted graphs or matrices, level-wise expansion.',
    keywords: ['shortest path unweighted', 'word ladder', 'minimum steps', 'rotten oranges'],
    problems: [
      { lcNumber: 994, name: 'Rotting Oranges', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/rotting-oranges/' },
      { lcNumber: 127, name: 'Word Ladder', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/word-ladder/' }
    ]
  },
  {
    id: 25,
    pattern: 'Multi-Source BFS',
    priority: 4,
    category: 'Graphs',
    description: 'Push all starting points (sources) into queue simultaneously at t=0 to find shortest distance from any source.',
    keywords: ['01 matrix', 'rotting oranges', 'as far from land as possible'],
    problems: [
      { lcNumber: 542, name: '01 Matrix', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/01-matrix/' },
      { lcNumber: 994, name: 'Rotting Oranges', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/rotting-oranges/' }
    ]
  },
  {
    id: 26,
    pattern: 'Topological Sort',
    priority: 5,
    category: 'Graphs',
    description: "Kahn's algorithm using in-degree array and queue. Cycle detected if processed count < V.",
    keywords: ['course schedule', 'prerequisites', 'build order', 'dependency resolution', 'alien dictionary'],
    problems: [
      { lcNumber: 207, name: 'Course Schedule', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/course-schedule/' },
      { lcNumber: 210, name: 'Course Schedule II', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/course-schedule-ii/' },
      { lcNumber: 269, name: 'Alien Dictionary', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/alien-dictionary/' }
    ]
  },
  {
    id: 27,
    pattern: 'Union Find / DSU',
    priority: 4,
    category: 'Graphs',
    description: 'Disjoint Set Union with path compression & union by rank for dynamic connectivity and Kruskal minimum spanning tree.',
    keywords: ['redundant connection', 'provinces', 'accounts merge', 'graph valid tree'],
    problems: [
      { lcNumber: 684, name: 'Redundant Connection', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/redundant-connection/' },
      { lcNumber: 721, name: 'Accounts Merge', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/accounts-merge/' }
    ]
  },
  {
    id: 28,
    pattern: 'Shortest Path (Dijkstra)',
    priority: 5,
    category: 'Graphs',
    description: 'Priority-queue based algorithm for single-source shortest paths on non-negative weighted graphs in O(E log V).',
    keywords: ['network delay time', 'cheapest flights within k stops', 'swim in rising water'],
    problems: [
      { lcNumber: 743, name: 'Network Delay Time', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/network-delay-time/' },
      { lcNumber: 787, name: 'Cheapest Flights Within K Stops', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/cheapest-flights-within-k-stops/' }
    ]
  },
  {
    id: 29,
    pattern: 'Backtracking',
    priority: 5,
    category: 'Recursion',
    description: 'Systematically explore all decision tree states using choose → explore → undo/backtrack.',
    keywords: ['all combinations', 'all permutations', 'subsets', 'n-queens', 'sudoku solver', 'word search'],
    problems: [
      { lcNumber: 17, name: 'Letter Combinations of a Phone Number', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/letter-combinations-of-a-phone-number/' },
      { lcNumber: 39, name: 'Combination Sum', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/combination-sum/' },
      { lcNumber: 46, name: 'Permutations', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/permutations/' },
      { lcNumber: 78, name: 'Subsets', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/subsets/' },
      { lcNumber: 51, name: 'N-Queens', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/n-queens/' }
    ]
  },
  {
    id: 30,
    pattern: '1D Dynamic Programming',
    priority: 5,
    category: 'Dynamic Programming',
    description: 'Linear state DP: dp[i] depends on prior states like dp[i-1], dp[i-2], or all prior j < i.',
    keywords: ['climbing stairs', 'house robber', 'coin change', 'decode ways'],
    problems: [
      { lcNumber: 70, name: 'Climbing Stairs', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/climbing-stairs/' },
      { lcNumber: 198, name: 'House Robber', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/house-robber/' },
      { lcNumber: 322, name: 'Coin Change', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/coin-change/' },
      { lcNumber: 91, name: 'Decode Ways', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/decode-ways/' }
    ]
  },
  {
    id: 31,
    pattern: '2D Dynamic Programming / Grid',
    priority: 5,
    category: 'Dynamic Programming',
    description: 'Grid paths and 2-parameter state transitions dp[i][j].',
    keywords: ['unique paths', 'minimum path sum', 'maximal square', 'dungeon game'],
    problems: [
      { lcNumber: 62, name: 'Unique Paths', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/unique-paths/' },
      { lcNumber: 64, name: 'Minimum Path Sum', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/minimum-path-sum/' },
      { lcNumber: 221, name: 'Maximal Square', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/maximal-square/' }
    ]
  },
  {
    id: 32,
    pattern: 'Knapsack DP',
    priority: 5,
    category: 'Dynamic Programming',
    description: '0/1 Knapsack (traverse backwards in 1D array) and Unbounded Knapsack (traverse forwards).',
    keywords: ['partition equal subset sum', 'target sum', 'coin change ii', '0/1 knapsack'],
    problems: [
      { lcNumber: 416, name: 'Partition Equal Subset Sum', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/partition-equal-subset-sum/' },
      { lcNumber: 494, name: 'Target Sum', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/target-sum/' },
      { lcNumber: 518, name: 'Coin Change II', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/coin-change-ii/' }
    ]
  },
  {
    id: 33,
    pattern: 'LCS / String DP',
    priority: 4,
    category: 'Dynamic Programming',
    description: 'Longest Common Subsequence and Edit Distance between 2 strings: dp[i][j] comparing s1[i-1] == s2[j-1].',
    keywords: ['longest common subsequence', 'edit distance', 'distinct subsequences'],
    problems: [
      { lcNumber: 1143, name: 'Longest Common Subsequence', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/longest-common-subsequence/' },
      { lcNumber: 72, name: 'Edit Distance', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/edit-distance/' }
    ]
  },
  {
    id: 34,
    pattern: 'LIS / Subsequence DP',
    priority: 4,
    category: 'Dynamic Programming',
    description: 'Longest Increasing Subsequence in O(N^2) or O(N log N) via patience sort & binary search (std::lower_bound).',
    keywords: ['longest increasing subsequence', 'russian doll envelopes'],
    problems: [
      { lcNumber: 300, name: 'Longest Increasing Subsequence', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/longest-increasing-subsequence/' },
      { lcNumber: 354, name: 'Russian Doll Envelopes', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/russian-doll-envelopes/' }
    ]
  },
  {
    id: 35,
    pattern: 'Interval DP',
    priority: 3,
    category: 'Dynamic Programming',
    description: 'Solve optimal splits over range [i..j] by trying all cut points k where i <= k < j.',
    keywords: ['burst balloons', 'matrix chain multiplication', 'minimum cost to merge stones'],
    problems: [
      { lcNumber: 312, name: 'Burst Balloons', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/burst-balloons/' }
    ]
  },
  {
    id: 36,
    pattern: 'Greedy',
    priority: 5,
    category: 'Greedy',
    description: 'Local optimal choice without reconsidering prior decisions.',
    keywords: ['jump game', 'gas station', 'task scheduler', 'minimum platforms'],
    problems: [
      { lcNumber: 55, name: 'Jump Game', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/jump-game/' },
      { lcNumber: 45, name: 'Jump Game II', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/jump-game-ii/' },
      { lcNumber: 134, name: 'Gas Station', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/gas-station/' }
    ]
  },
  {
    id: 37,
    pattern: 'Trie (Prefix Tree)',
    priority: 4,
    category: 'Trie',
    description: 'Tree data structure where nodes represent characters for efficient prefix matching and XOR searches.',
    keywords: ['implement trie', 'word search ii', 'maximum xor of two numbers'],
    problems: [
      { lcNumber: 208, name: 'Implement Trie (Prefix Tree)', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/implement-trie-prefix-tree/' },
      { lcNumber: 212, name: 'Word Search II', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/word-search-ii/' },
      { lcNumber: 421, name: 'Maximum XOR of Two Numbers in an Array', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/' }
    ]
  },
  {
    id: 38,
    pattern: 'Bit Manipulation',
    priority: 4,
    category: 'Bit Manipulation',
    description: 'Bitwise tricks: clear rightmost bit n & (n - 1), isolate lowest set bit n & (-n), XOR properties a ^ a = 0.',
    keywords: ['single number', 'power of two', 'hamming distance', 'counting bits'],
    problems: [
      { lcNumber: 136, name: 'Single Number', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/single-number/' },
      { lcNumber: 137, name: 'Single Number II', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/single-number-ii/' },
      { lcNumber: 260, name: 'Single Number III', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/single-number-iii/' },
      { lcNumber: 191, name: 'Number of 1 Bits', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/number-of-1-bits/' },
      { lcNumber: 338, name: 'Counting Bits', difficulty: 'Easy', leetcodeUrl: 'https://leetcode.com/problems/counting-bits/' }
    ]
  },
  {
    id: 39,
    pattern: 'Matrix / Grid',
    priority: 5,
    category: 'Matrix',
    description: '2D array manipulation: in-place rotation, spiral traversal, boundary checks, zero-marking.',
    keywords: ['rotate image', 'spiral matrix', 'set matrix zeroes', 'search a 2d matrix'],
    problems: [
      { lcNumber: 48, name: 'Rotate Image', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/rotate-image/' },
      { lcNumber: 54, name: 'Spiral Matrix', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/spiral-matrix/' },
      { lcNumber: 73, name: 'Set Matrix Zeroes', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/set-matrix-zeroes/' },
      { lcNumber: 74, name: 'Search a 2D Matrix', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/search-a-2d-matrix/' }
    ]
  },
  {
    id: 40,
    pattern: 'Divide & Conquer',
    priority: 4,
    category: 'Algorithms',
    description: 'Break into disjoint subproblems, solve recursively, and merge results (MergeSort, Count Inversions).',
    keywords: ['merge k sorted lists', 'count inversions', 'sort an array'],
    problems: [
      { lcNumber: 23, name: 'Merge k Sorted Lists', difficulty: 'Hard', leetcodeUrl: 'https://leetcode.com/problems/merge-k-sorted-lists/' },
      { lcNumber: 912, name: 'Sort an Array', difficulty: 'Medium', leetcodeUrl: 'https://leetcode.com/problems/sort-an-array/' }
    ]
  }
];

// SLIDING WINDOW 15 SUB-PATTERNS DEEP DIVE
export interface SlidingWindowSubPattern {
  id: number;
  title: string;
  whenToUse: string;
  keywords: string[];
  template: string;
  exampleProblem: string;
}

export const SLIDING_WINDOW_15_PATTERNS: SlidingWindowSubPattern[] = [
  {
    id: 1,
    title: '1. Fixed Size Window (K)',
    whenToUse: 'When the window size is constrained to exactly K elements.',
    keywords: ['size K', 'length K', 'every K elements', 'average of K'],
    template: `int left = 0, sum = 0, ans = 0;
for (int right = 0; right < n; right++) {
    sum += nums[right];
    if (right - left + 1 > k) {
        sum -= nums[left++];
    }
    if (right - left + 1 == k) {
        ans = max(ans, sum);
    }
}`,
    exampleProblem: 'LC 643 — Maximum Average Subarray I'
  },
  {
    id: 2,
    title: '2. Variable Size — Longest Valid Window',
    whenToUse: 'Find the longest subarray or substring satisfying a monotonic condition.',
    keywords: ['longest substring', 'maximum length', 'longest valid window'],
    template: `int left = 0, ans = 0;
for (int right = 0; right < n; right++) {
    add(nums[right]);
    while (window_is_invalid) {
        remove(nums[left++]);
    }
    ans = max(ans, right - left + 1);
}`,
    exampleProblem: 'LC 3 — Longest Substring Without Repeating Characters'
  },
  {
    id: 3,
    title: '3. At Most K',
    whenToUse: 'Window can contain at most K occurrences, distinct elements, or violations.',
    keywords: ['at most K distinct', 'at most K zeros', 'at most K odd numbers'],
    template: `int left = 0, ans = 0;
for (int right = 0; right < n; right++) {
    add(nums[right]);
    while (violations > k) {
        remove(nums[left++]);
    }
    ans = max(ans, right - left + 1);
}`,
    exampleProblem: 'LC 1004 — Max Consecutive Ones III'
  },
  {
    id: 4,
    title: '4. At Least K / Minimum Window',
    whenToUse: 'Find the smallest/minimum window length satisfying a condition.',
    keywords: ['minimum length', 'shortest substring', 'smallest window'],
    template: `int left = 0, ans = INT_MAX;
for (int right = 0; right < n; right++) {
    add(nums[right]);
    while (window_is_valid) {
        ans = min(ans, right - left + 1);
        remove(nums[left++]);
    }
}`,
    exampleProblem: 'LC 209 — Minimum Size Subarray Sum'
  },
  {
    id: 5,
    title: '5. Exactly K Pattern',
    whenToUse: 'Count subarrays or substrings containing exactly K distinct values or odd numbers.',
    keywords: ['exactly K elements', 'exactly K odds', 'atMost(K) - atMost(K-1)'],
    template: `// The golden interview formula:
long long exactlyK(vector<int>& nums, int k) {
    return atMost(nums, k) - atMost(nums, k - 1);
}`,
    exampleProblem: 'LC 992 — Subarrays with K Different Integers'
  },
  {
    id: 6,
    title: '6. Count All Valid Subarrays',
    whenToUse: 'How many total subarrays/substrings satisfy the condition?',
    keywords: ['count subarrays', 'number of substrings'],
    template: `long long count = 0;
int left = 0;
for (int right = 0; right < n; right++) {
    add(nums[right]);
    while (invalid()) remove(nums[left++]);
    // Every subarray ending at 'right' from 'left' is valid:
    count += (right - left + 1);
}`,
    exampleProblem: 'LC 713 — Subarray Product Less Than K'
  },
  {
    id: 7,
    title: '7. Frequency Map Window',
    whenToUse: 'Window condition depends on character or integer counts.',
    keywords: ['anagram', 'frequency', 'permutation in string'],
    template: `unordered_map<char, int> freq;
int left = 0;
for (int right = 0; right < n; right++) {
    freq[s[right]]++;
    while (freq[s[right]] > maxAllowed) {
        if (--freq[s[left]] == 0) freq.erase(s[left]);
        left++;
    }
}`,
    exampleProblem: 'LC 438 — Find All Anagrams in a String'
  },
  {
    id: 8,
    title: '8. Distinct Elements Window',
    whenToUse: 'Window tracks unique elements (e.g. at most K distinct colors/fruits).',
    keywords: ['distinct characters', 'fruit into baskets', 'K types'],
    template: `unordered_map<int, int> freq;
int left = 0;
for (int right = 0; right < n; right++) {
    freq[nums[right]]++;
    while (freq.size() > k) {
        if (--freq[nums[left]] == 0) freq.erase(nums[left]);
        left++;
    }
}`,
    exampleProblem: 'LC 904 — Fruit Into Baskets'
  },
  {
    id: 9,
    title: '9. No Repeating Characters',
    whenToUse: 'Longest substring where each character occurs at most once.',
    keywords: ['unique characters', 'no duplicates'],
    template: `unordered_map<char, int> freq;
int left = 0, ans = 0;
for (int right = 0; right < s.size(); right++) {
    freq[s[right]]++;
    while (freq[s[right]] > 1) freq[s[left++]]--;
    ans = max(ans, right - left + 1);
}`,
    exampleProblem: 'LC 3 — Longest Substring Without Repeating Characters'
  },
  {
    id: 10,
    title: '10. Character Replacement / Limited Changes',
    whenToUse: 'Can flip or replace at most K characters to maximize a uniform substring.',
    keywords: ['character replacement', 'flips', 'window size - maxFreq <= K'],
    template: `unordered_map<char, int> freq;
int left = 0, maxFreq = 0, ans = 0;
for (int right = 0; right < s.size(); right++) {
    maxFreq = max(maxFreq, ++freq[s[right]]);
    while ((right - left + 1) - maxFreq > k) {
        freq[s[left++]]--;
    }
    ans = max(ans, right - left + 1);
}`,
    exampleProblem: 'LC 424 — Longest Repeating Character Replacement'
  },
  {
    id: 11,
    title: '11. Binary Array Sliding Window',
    whenToUse: 'Arrays of 0 and 1: count of zeros <= K.',
    keywords: ['max consecutive ones', 'flip at most K zeros'],
    template: `int left = 0, zeros = 0, ans = 0;
for (int right = 0; right < n; right++) {
    if (nums[right] == 0) zeros++;
    while (zeros > k) {
        if (nums[left++] == 0) zeros--;
    }
    ans = max(ans, right - left + 1);
}`,
    exampleProblem: 'LC 1004 — Max Consecutive Ones III'
  },
  {
    id: 12,
    title: '12. Sliding Window + Set / HashSet',
    whenToUse: 'When only membership presence matters, not exact counts.',
    keywords: ['unique presence', 'set shrink'],
    template: `unordered_set<int> st;
int left = 0;
for (int right = 0; right < n; right++) {
    while (st.count(nums[right])) {
        st.erase(nums[left++]);
    }
    st.insert(nums[right]);
}`,
    exampleProblem: 'LC 219 — Contains Duplicate II'
  },
  {
    id: 13,
    title: '13. Sliding Window + Deque (Monotonic Window)',
    whenToUse: 'Maintain sliding window maximum or minimum in O(1) amortized.',
    keywords: ['sliding window max', 'sliding window min'],
    template: `deque<int> dq;
for (int right = 0; right < n; right++) {
    while (!dq.empty() && nums[dq.back()] <= nums[right]) dq.pop_back();
    dq.push_back(right);
    if (dq.front() <= right - k) dq.pop_front();
    if (right >= k - 1) { /* nums[dq.front()] is max */ }
}`,
    exampleProblem: 'LC 239 — Sliding Window Maximum'
  },
  {
    id: 14,
    title: '14. Two Sliding Windows',
    whenToUse: 'Comparing two constraints or calculating Exactly K as difference of two windows.',
    keywords: ['atMost - atMost', 'two windows comparison'],
    template: `int countAtMostK(vector<int>& nums, int k);
int ans = countAtMostK(nums, k) - countAtMostK(nums, k - 1);`,
    exampleProblem: 'LC 1248 — Count Number of Nice Subarrays'
  },
  {
    id: 15,
    title: '15. Sliding Window + Advanced State',
    whenToUse: 'Maintaining bitmasks, prime factors, or multi-criteria window constraints.',
    keywords: ['vowels + consonants', 'prime factors', 'complex state'],
    template: `int left = 0;
for (int right = 0; right < n; right++) {
    addState(nums[right]);
    while (stateInvalid()) {
        removeState(nums[left++]);
    }
    updateAnswer(left, right);
}`,
    exampleProblem: 'LC 3306 — Count of Substrings Containing Every Vowel and K Consonants II'
  }
];

// ONE-LINE MEMORY TRICKS
export const ONE_LINE_MEMORY_TRICKS = [
  { trigger: 'PAIR + SORTED', pattern: 'TWO POINTER', icon: 'ArrowsHorizontal' },
  { trigger: 'WINDOW / SUBARRAY', pattern: 'SLIDING WINDOW', icon: 'Frame' },
  { trigger: 'FREQUENCY / LOOKUP', pattern: 'HASHMAP', icon: 'Hash' },
  { trigger: 'SUBARRAY SUM', pattern: 'PREFIX SUM', icon: 'Plus' },
  { trigger: 'SORTED / SEARCH SPACE', pattern: 'BINARY SEARCH', icon: 'Search' },
  { trigger: 'TOP K / STREAM', pattern: 'HEAP / PRIORITY QUEUE', icon: 'ListOrdered' },
  { trigger: 'NEXT GREATER / SMALLER', pattern: 'MONOTONIC STACK', icon: 'Layers' },
  { trigger: 'ALL POSSIBILITIES / PERMUTE', pattern: 'BACKTRACKING', icon: 'GitFork' },
  { trigger: 'NUMBER OF WAYS / OPTIMIZATION', pattern: 'DYNAMIC PROGRAMMING', icon: 'Cpu' },
  { trigger: 'TREE LEVEL / MIN STEPS', pattern: 'BFS', icon: 'Network' },
  { trigger: 'TREE PATH / CONNECTIVITY', pattern: 'DFS', icon: 'TreePine' },
  { trigger: 'ISLANDS / GRID', pattern: 'DFS / BFS FLOOD FILL', icon: 'Grid' },
  { trigger: 'ODD OCCURRENCE / UNIQUE', pattern: 'XOR / BIT MANIPULATION', icon: 'Binary' },
  { trigger: 'INTERVAL OVERLAPS', pattern: 'SORT + GREEDY', icon: 'Sliders' },
  { trigger: 'PRIME NUMBERS IN RANGE', pattern: 'SIEVE OF ERATOSTHENES', icon: 'Sparkles' },
  { trigger: 'GCD / DIVISIBILITY', pattern: 'EUCLIDEAN ALGORITHM', icon: 'Percent' }
];

// QUICK PATTERN RECOGNITION MATRIX
export const QUICK_RECOGNITION_MATRIX = [
  { questionSays: 'Pair + sorted array', think: 'Two Pointer', fallback: 'Hash Set' },
  { questionSays: '3Sum / 4Sum / Triplet', think: 'Sort + Two Pointer', fallback: 'Hash Set' },
  { questionSays: 'Longest contiguous substring', think: 'Sliding Window', fallback: 'DP' },
  { questionSays: 'Subarray with At most K violations', think: 'Sliding Window', fallback: 'Two Pointers' },
  { questionSays: 'Subarray with Exactly K elements', think: 'AtMost(K) − AtMost(K−1)', fallback: 'Prefix Map' },
  { questionSays: 'Subarray Sum Equals K', think: 'Prefix Sum + HashMap', fallback: 'Sliding Window (if non-negative only)' },
  { questionSays: 'Rotated sorted array', think: 'Modified Binary Search', fallback: 'Linear scan' },
  { questionSays: 'Minimize maximum / maximize minimum', think: 'Binary Search on Answer Space', fallback: 'Greedy' },
  { questionSays: 'Top K frequent or Kth largest', think: 'Min-Heap (size K)', fallback: 'QuickSelect O(N)' },
  { questionSays: 'Next Greater or Next Smaller Element', think: 'Monotonic Stack', fallback: 'Segment Tree' },
  { questionSays: 'Valid Parentheses / Nested string', think: 'Stack', fallback: 'Counter (if single type)' },
  { questionSays: 'Generate all subsets / permutations', think: 'Backtracking', fallback: 'Bitmask iteration' },
  { questionSays: 'Number of ways to reach target', think: 'Dynamic Programming', fallback: 'Memoized Recursion' },
  { questionSays: 'Level order / shortest distance', think: 'BFS', fallback: 'Dijkstra (if weighted)' },
  { questionSays: 'Tree path sum / connected components', think: 'DFS', fallback: 'Disjoint Set Union' },
  { questionSays: 'Single number among duplicates', think: 'Bitwise XOR', fallback: 'HashMap' },
  { questionSays: 'Course scheduling with prerequisites', think: "Topological Sort (Kahn's)", fallback: 'DFS cycle detection' }
];

// MONOTONIC STACK TABLE
export const MONOTONIC_STACK_RULES = [
  { target: 'Next Greater Element', stackOrder: 'Decreasing', comparison: 'st.top() <= current_val', action: 'Pop while smaller' },
  { target: 'Next Smaller Element', stackOrder: 'Increasing', comparison: 'st.top() >= current_val', action: 'Pop while larger' },
  { target: 'Previous Greater Element', stackOrder: 'Decreasing', comparison: 'st.top() <= current_val', action: 'Pop while smaller' },
  { target: 'Previous Smaller Element', stackOrder: 'Increasing', comparison: 'st.top() >= current_val', action: 'Pop while larger' }
];

// ESSENTIAL BIT MANIPULATION CHEAT SHEET
export const BIT_MANIPULATION_CHEATSHEET = [
  { formula: 'n & (n - 1)', purpose: 'Clear the rightmost set bit (Power of 2 check: n > 0 && (n & (n - 1)) == 0)' },
  { formula: 'n & (-n)', purpose: 'Isolate the lowest (rightmost) set bit' },
  { formula: 'n | (1 << i)', purpose: 'Set the i-th bit to 1' },
  { formula: 'n & ~(1 << i)', purpose: 'Clear the i-th bit to 0' },
  { formula: 'n ^ (1 << i)', purpose: 'Toggle the i-th bit (0 -> 1, 1 -> 0)' },
  { formula: '(n >> i) & 1', purpose: 'Check if the i-th bit is set (1) or unset (0)' },
  { formula: 'x ^ x = 0 and x ^ 0 = x', purpose: 'Self-cancellation for finding single numbers' }
];

// 3-LEVEL REVISION ROADMAP
export const REVISION_LEVELS = [
  {
    level: 1,
    title: 'Level 1 — Must Master First (80% of Interviews)',
    badge: 'Crucial Priority',
    color: 'emerald',
    topics: [
      'Sliding Window (Fixed & Variable)',
      'Two Pointers (Opposite & Fast/Slow)',
      'HashMap & HashSet',
      'Binary Search & BS on Answer Range',
      'Prefix Sum + HashMap Combinations',
      'Stack & Monotonic Stack',
      'Binary Tree DFS & BFS',
      'Bit Manipulation Basics'
    ]
  },
  {
    level: 2,
    title: 'Level 2 — Intermediate Core (Mid to Senior FAANG)',
    badge: 'High Yield',
    color: 'amber',
    topics: [
      'Sorting + Greedy Invariants',
      'Heap / Priority Queue (Top K)',
      'Backtracking & State Restoration',
      'Linked List In-Place Manipulation',
      'Matrix / 2D Grid Traversals',
      '1D & 2D Dynamic Programming (Knapsack, Grid)'
    ]
  },
  {
    level: 3,
    title: 'Level 3 — Advanced & Competitive Mastery',
    badge: 'Expert Tier',
    color: 'indigo',
    topics: [
      'Advanced DP (LCS, LIS, Interval DP, Bitmask DP)',
      'Graph Algorithms (Dijkstra, Topological Sort, DSU)',
      'Advanced Trie & String Matching (KMP, Rabin-Karp)',
      'Segment Tree / Binary Indexed Tree (Fenwick)',
      'Advanced Bit Manipulation Subsets'
    ]
  }
];
