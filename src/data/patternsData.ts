import { AlgorithmicPattern } from '../types/dsa';

export const ALGORITHMIC_PATTERNS: AlgorithmicPattern[] = [
  {
    id: 'two-pointers',
    title: 'Two Pointers (Opposite Direction)',
    category: 'Arrays & Strings',
    whenToUse: [
      'Input array is sorted (or can be sorted in O(N log N))',
      'Searching for pairs meeting a sum/difference condition (e.g., Two Sum II, 3Sum)',
      'Palindrome checks, reversing elements in-place',
      'Minimizing or maximizing container capacity (Trapping Rainwater, Container With Most Water)'
    ],
    keyDataStructures: ['Arrays', 'Pointers / Indices'],
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    templateCode: {
      language: 'Python',
      code: `def two_pointers(arr, target):
    left = 0
    right = len(arr) - 1
    
    while left < right:
        current = arr[left] + arr[right]
        if current == target:
            return [left, right]
        elif current < target:
            left += 1   # Need larger sum -> move left inward
        else:
            right -= 1  # Need smaller sum -> move right inward
            
    return [-1, -1]`
    },
    sampleProblems: ['Two Sum II', '3Sum', 'Container With Most Water', 'Trapping Rainwater'],
    proTip: 'Always check if sorting beforehand is allowed without violating index preservation rules.'
  },
  {
    id: 'sliding-window-variable',
    title: 'Sliding Window (Variable Size)',
    category: 'Arrays & Strings',
    whenToUse: [
      'Finding the longest / shortest contiguous subarray or substring matching a condition',
      'Substrings containing all unique characters or at most K distinct elements',
      'Window constraint is monotonic (expanding right adds elements, shrinking left removes them)'
    ],
    keyDataStructures: ['Hash Map', 'Frequency Counter', 'Array'],
    timeComplexity: 'O(N) - each element enters and exits window at most once',
    spaceComplexity: 'O(K) where K is number of unique characters',
    templateCode: {
      language: 'Python',
      code: `def sliding_window_longest(s):
    left = 0
    freq = {}
    max_len = 0
    
    for right in range(len(s)):
        # 1. Expand window with right element
        freq[s[right]] = freq.get(s[right], 0) + 1
        
        # 2. Shrink window while invalid
        while not is_valid(freq):
            freq[s[left]] -= 1
            if freq[s[left]] == 0:
                del freq[s[left]]
            left += 1
            
        # 3. Update result
        max_len = max(max_len, right - left + 1)
        
    return max_len`
    },
    sampleProblems: ['Longest Substring Without Repeating Characters', 'Minimum Window Substring', 'Max Consecutive Ones III'],
    proTip: 'Notice the inner while loop does NOT make it O(N^2); total pointer increments across the entire loop is at most 2N.'
  },
  {
    id: 'monotonic-stack',
    title: 'Monotonic Stack (Next Greater / Smaller)',
    category: 'Stacks & Queues',
    whenToUse: [
      'Need to find the Next Greater Element (NGE) or Previous Smaller Element (PSE) for every index',
      'Histogram problems, largest rectangle beneath skyline',
      'Stock span, daily temperatures'
    ],
    keyDataStructures: ['Stack storing indices or values'],
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    templateCode: {
      language: 'Python',
      code: `def next_greater_element(nums):
    n = len(nums)
    res = [-1] * n
    stack = []  # Stores indices in strictly decreasing order of values
    
    for i in range(n):
        # Pop elements that are smaller than current element
        while stack and nums[stack[-1]] < nums[i]:
            prev_idx = stack.pop()
            res[prev_idx] = nums[i]
        stack.append(i)
        
    return res`
    },
    sampleProblems: ['Next Greater Element I & II', 'Daily Temperatures', 'Largest Rectangle in Histogram'],
    proTip: 'Store INDICES in the stack instead of values so you can measure spans and distances easily.'
  },
  {
    id: 'fast-slow-pointers',
    title: 'Fast & Slow Pointers (Floyd\'s Cycle)',
    category: 'Linked Lists & Cycles',
    whenToUse: [
      'Detecting loops or cycles in Linked Lists or implicit graph state machine',
      'Finding the middle node of a linked list in 1 pass',
      'Finding duplicate number in an array without extra space (nums[i] as next pointer)'
    ],
    keyDataStructures: ['Pointers'],
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    templateCode: {
      language: 'Python',
      code: `def detect_cycle_start(head):
    slow = fast = head
    
    # Phase 1: Determine if cycle exists
    has_cycle = False
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow == fast:
            has_cycle = True
            break
            
    if not has_cycle:
        return None
        
    # Phase 2: Find cycle entrance node
    slow = head
    while slow != fast:
        slow = slow.next
        fast = fast.next
        
    return slow`
    },
    sampleProblems: ['Linked List Cycle I & II', 'Middle of Linked List', 'Find the Duplicate Number', 'Happy Number'],
    proTip: 'In phase 2, reset slow to head while keeping fast at meeting point, then move both 1 step at a time.'
  },
  {
    id: 'binary-search-on-answer',
    title: 'Binary Search on Answer (Predicate/Feasibility)',
    category: 'Binary Search',
    whenToUse: [
      'Question asks for: "minimum maximum", "maximum minimum", or "least capacity to achieve X"',
      'A monotonic feasibility function exists: if capacity K works, any K\' > K also works',
      'Direct greedy simulation can verify a fixed answer in O(N)'
    ],
    keyDataStructures: ['Search space range [low, high]'],
    timeComplexity: 'O(N * log(SearchSpace))',
    spaceComplexity: 'O(1)',
    templateCode: {
      language: 'Python',
      code: `def binary_search_answer(weights, days):
    def can_ship(capacity):
        days_needed = 1
        curr_load = 0
        for w in weights:
            if curr_load + w > capacity:
                days_needed += 1
                curr_load = w
            else:
                curr_load += w
        return days_needed <= days

    low = max(weights)       # Minimum possible answer
    high = sum(weights)      # Maximum possible answer
    ans = high
    
    while low <= high:
        mid = (low + high) // 2
        if can_ship(mid):
            ans = mid
            high = mid - 1   # Try smaller capacity
        else:
            low = mid + 1    # Need bigger capacity
            
    return ans`
    },
    sampleProblems: ['Capacity To Ship Packages Within D Days', 'Koko Eating Bananas', 'Book Allocation Problem', 'Aggressive Cows'],
    proTip: 'Identify the exact lower bound and upper bound of the answer first, then write a simple bool canAchieve(mid).'
  },
  {
    id: 'backtracking-template',
    title: 'Backtracking & Pruning Template',
    category: 'Recursion',
    whenToUse: [
      'Generating all permutations, combinations, or partitions',
      'Constraint satisfaction (Sudoku, N-Queens, Word Search)',
      'Subsets and power sets'
    ],
    keyDataStructures: ['Recursion stack', 'Visited set or In-place swap'],
    timeComplexity: 'O(K^N) or O(N!) depending on branching',
    spaceComplexity: 'O(N) for recursion depth',
    templateCode: {
      language: 'Python',
      code: `def subsets(nums):
    result = []
    current = []
    
    def backtrack(index):
        # 1. Base case / record state
        result.append(list(current))
        
        # 2. Iterate candidates
        for i in range(index, len(nums)):
            # Prune duplicates if sorted:
            # if i > index and nums[i] == nums[i-1]: continue
            
            # Make choice
            current.append(nums[i])
            # Recurse
            backtrack(i + 1)
            # Undo choice (backtrack)
            current.pop()
            
    backtrack(0)
    return result`
    },
    sampleProblems: ['Subsets I & II', 'Permutations', 'Combination Sum', 'N-Queens'],
    proTip: 'Always remember the triad: (1) Choose, (2) Explore/Recurse, (3) Un-choose/Backtrack.'
  },
  {
    id: 'topological-sort',
    title: 'Topological Sort (Kahn\'s Algorithm / In-Degree)',
    category: 'Graphs',
    whenToUse: [
      'Course scheduling with prerequisites',
      'Build order, dependency resolution, task scheduling',
      'Detecting cycle in a Directed Graph (if visited count < V, cycle exists)'
    ],
    keyDataStructures: ['Adjacency List', 'In-degree array', 'Queue'],
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V + E)',
    templateCode: {
      language: 'Python',
      code: `from collections import deque

def kahn_topo_sort(num_courses, prerequisites):
    adj = [[] for _ in range(num_courses)]
    in_degree = [0] * num_courses
    
    for dest, src in prerequisites:
        adj[src].append(dest)
        in_degree[dest] += 1
        
    queue = deque([i for i in range(num_courses) if in_degree[i] == 0])
    topo_order = []
    
    while queue:
        node = queue.popleft()
        topo_order.append(node)
        for neighbor in adj[node]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)
                
    return topo_order if len(topo_order) == num_courses else []`
    },
    sampleProblems: ['Course Schedule I & II', 'Alien Dictionary', 'Minimum Height Trees'],
    proTip: 'If the output length does not equal total vertices V, there is at least one directed cycle!'
  },
  {
    id: 'dynamic-programming-patterns',
    title: '0/1 Knapsack & Subset Sum Framework',
    category: 'Dynamic Programming',
    whenToUse: [
      'Partitioning array into subsets with equal sum',
      'Target sum using + and - signs',
      'Choosing subset of items with given weight capacity to maximize value'
    ],
    keyDataStructures: ['1D or 2D DP Table'],
    timeComplexity: 'O(N * Target)',
    spaceComplexity: 'O(Target) with space optimization',
    templateCode: {
      language: 'Python',
      code: `def subset_sum_exists(nums, target):
    # dp[j] = can we achieve sum j?
    dp = [False] * (target + 1)
    dp[0] = True  # Base case: sum 0 is always achievable
    
    for num in nums:
        # Traverse backwards to use each number at most once (0/1 Knapsack)
        for j in range(target, num - 1, -1):
            dp[j] = dp[j] or dp[j - num]
            
    return dp[target]`
    },
    sampleProblems: ['Partition Equal Subset Sum', 'Target Sum', 'Coin Change 2', '0/1 Knapsack'],
    proTip: 'Traversing backwards prevents reusing the current item in the same step. For unbounded knapsack (reusing allowed), traverse forwards!'
  }
];
