import { EducatorSheet, CompanyQuestions, DsaPattern, ProblemItem, InterviewExperience, JobOpening } from '../types/hynts';

export const COMMON_DSA_PROBLEMS: ProblemItem[] = [
  {
    id: 'two-sum',
    title: 'Two Sum',
    difficulty: 'Easy',
    topic: 'Arrays & Hashing',
    subtopic: 'Hash Map Lookup',
    acceptance: '51.2%',
    leetcodeUrl: 'https://leetcode.com/problems/two-sum/',
    companies: ['Google', 'Amazon', 'Microsoft', 'Meta', 'Apple'],
    description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.',
    examples: [
      {
        input: 'nums = [2,7,11,15], target = 9',
        output: '[0,1]',
        explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].'
      },
      {
        input: 'nums = [3,2,4], target = 6',
        output: '[1,2]',
        explanation: 'Because nums[1] + nums[2] == 6, we return [1, 2].'
      }
    ],
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      '-10^9 <= target <= 10^9',
      'Only one valid answer exists.'
    ],
    approach: 'Use a hash map to store each visited number and its index. As we iterate through the array, calculate complement = target - nums[i]. If complement is already in the hash map, return its index and the current index.',
    timeComplexity: 'O(N) - single traversal of the array.',
    spaceComplexity: 'O(N) - storing elements in the hash map.',
    code: {
      cpp: `#include <vector>\n#include <unordered_map>\n\nclass Solution {\npublic:\n    std::vector<int> twoSum(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> map;\n        for (int i = 0; i < (int)nums.size(); ++i) {\n            int complement = target - nums[i];\n            if (map.count(complement)) {\n                return {map[complement], i};\n            }\n            map[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
      java: `import java.util.HashMap;\nimport java.util.Map;\n\nclass Solution {\n    public int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int complement = target - nums[i];\n            if (map.containsKey(complement)) {\n                return new int[] { map.get(complement), i };\n            }\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`,
      python: `class Solution:\n    def twoSum(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for i, num in enumerate(nums):\n            complement = target - num\n            if complement in seen:\n                return [seen[complement], i]\n            seen[num] = i\n        return []`,
      javascript: `function twoSum(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    if (map.has(complement)) {\n      return [map.get(complement), i];\n    }\n    map.set(nums[i], i);\n  }\n  return [];\n}`
    }
  },
  {
    id: 'best-time-to-buy-and-sell-stock',
    title: 'Best Time to Buy and Sell Stock',
    difficulty: 'Easy',
    topic: 'Arrays',
    subtopic: 'Sliding Window / Greedy',
    acceptance: '54.6%',
    leetcodeUrl: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/',
    companies: ['Amazon', 'Microsoft', 'Google', 'Apple', 'Goldman Sachs'],
    description: 'You are given an array prices where prices[i] is the price of a given stock on the ith day. You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock.',
    examples: [
      {
        input: 'prices = [7,1,5,3,6,4]',
        output: '5',
        explanation: 'Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.'
      }
    ],
    constraints: ['1 <= prices.length <= 10^5', '0 <= prices[i] <= 10^4'],
    approach: 'Maintain minPrice seen so far and maxProfit. For each price, update minPrice = min(minPrice, price), and maxProfit = max(maxProfit, price - minPrice).',
    timeComplexity: 'O(N) - linear single pass.',
    spaceComplexity: 'O(1) - constant auxiliary variables.',
    code: {
      cpp: `#include <vector>\n#include <algorithm>\n\nclass Solution {\npublic:\n    int maxProfit(std::vector<int>& prices) {\n        int minPrice = 1e9, maxProfit = 0;\n        for (int p : prices) {\n            minPrice = std::min(minPrice, p);\n            maxProfit = std::max(maxProfit, p - minPrice);\n        }\n        return maxProfit;\n    }\n};`,
      java: `class Solution {\n    public int maxProfit(int[] prices) {\n        int minPrice = Integer.MAX_VALUE;\n        int maxProfit = 0;\n        for (int p : prices) {\n            if (p < minPrice) minPrice = p;\n            else if (p - minPrice > maxProfit) maxProfit = p - minPrice;\n        }\n        return maxProfit;\n    }\n}`,
      python: `class Solution:\n    def maxProfit(self, prices: list[int]) -> int:\n        min_price = float('inf')\n        max_profit = 0\n        for p in prices:\n            if p < min_price:\n                min_price = p\n            elif p - min_price > max_profit:\n                max_profit = p - min_price\n        return max_profit`,
      javascript: `function maxProfit(prices) {\n  let minPrice = Infinity;\n  let maxProfit = 0;\n  for (const p of prices) {\n    if (p < minPrice) minPrice = p;\n    else if (p - minPrice > maxProfit) maxProfit = p - minPrice;\n  }\n  return maxProfit;\n}`
    }
  },
  {
    id: 'trapping-rain-water',
    title: 'Trapping Rain Water',
    difficulty: 'Hard',
    topic: 'Two Pointers',
    subtopic: 'Elevation Array',
    acceptance: '61.4%',
    leetcodeUrl: 'https://leetcode.com/problems/trapping-rain-water/',
    companies: ['Google', 'Amazon', 'Meta', 'Goldman Sachs', 'Microsoft'],
    description: 'Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.',
    examples: [
      {
        input: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]',
        output: '6',
        explanation: 'The above elevation map is represented by array [0,1,0,2,1,0,1,3,2,1,2,1]. In this case, 6 units of rain water are being trapped.'
      }
    ],
    constraints: ['n == height.length', '1 <= n <= 2 * 10^4', '0 <= height[i] <= 10^5'],
    approach: 'Two pointers left and right at opposite ends. Maintain leftMax and rightMax. Advance pointer with smaller height because the trapped water at that point is bounded strictly by its own side maximum.',
    timeComplexity: 'O(N) - two pointers meet in one pass.',
    spaceComplexity: 'O(1) - in-place.',
    code: {
      cpp: `#include <vector>\n#include <algorithm>\n\nclass Solution {\npublic:\n    int trap(std::vector<int>& height) {\n        int left = 0, right = height.size() - 1;\n        int leftMax = 0, rightMax = 0, water = 0;\n        while (left < right) {\n            if (height[left] < height[right]) {\n                if (height[left] >= leftMax) leftMax = height[left];\n                else water += leftMax - height[left];\n                left++;\n            } else {\n                if (height[right] >= rightMax) rightMax = height[right];\n                else water += rightMax - height[right];\n                right--;\n            }\n        }\n        return water;\n    }\n};`,
      java: `class Solution {\n    public int trap(int[] height) {\n        int l = 0, r = height.length - 1;\n        int lMax = 0, rMax = 0, res = 0;\n        while (l < r) {\n            if (height[l] < height[r]) {\n                if (height[l] >= lMax) lMax = height[l];\n                else res += lMax - height[l];\n                l++;\n            } else {\n                if (height[r] >= rMax) rMax = height[r];\n                else res += rMax - height[r];\n                r--;\n            }\n        }\n        return res;\n    }\n}`,
      python: `class Solution:\n    def trap(self, height: list[int]) -> int:\n        l, r = 0, len(height) - 1\n        l_max, r_max = 0, 0\n        water = 0\n        while l < r:\n            if height[l] < height[r]:\n                if height[l] >= l_max: l_max = height[l]\n                else: water += l_max - height[l]\n                l += 1\n            else:\n                if height[r] >= r_max: r_max = height[r]\n                else: water += r_max - height[r]\n                r -= 1\n        return water`,
      javascript: `function trap(height) {\n  let l = 0, r = height.length - 1;\n  let lMax = 0, rMax = 0, total = 0;\n  while (l < r) {\n    if (height[l] < height[r]) {\n      if (height[l] >= lMax) lMax = height[l];\n      else total += lMax - height[l];\n      l++;\n    } else {\n      if (height[r] >= rMax) rMax = height[r];\n      else total += rMax - height[r];\n      r--;\n    }\n  }\n  return total;\n}`
    }
  },
  {
    id: 'valid-parentheses',
    title: 'Valid Parentheses',
    difficulty: 'Easy',
    topic: 'Stacks',
    subtopic: 'Bracket Matching',
    acceptance: '40.8%',
    leetcodeUrl: 'https://leetcode.com/problems/valid-parentheses/',
    companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Bloomberg'],
    description: 'Given a string s containing just the characters "(", ")", "{", "}", "[" and "]", determine if the input string is valid.',
    examples: [
      {
        input: 's = "()[]{}"',
        output: 'true'
      },
      {
        input: 's = "(]"',
        output: 'false'
      }
    ],
    constraints: ['1 <= s.length <= 10^4', 's consists of parentheses only "()[]{}"'],
    approach: 'Use a stack. Push opening parentheses. When encountering closing parenthesis, check if stack is empty or top does not match corresponding opening. Finally check stack is empty.',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    code: {
      cpp: `#include <string>\n#include <stack>\n\nclass Solution {\npublic:\n    bool isValid(std::string s) {\n        std::stack<char> st;\n        for (char c : s) {\n            if (c == '(' || c == '{' || c == '[') st.push(c);\n            else {\n                if (st.empty()) return false;\n                char top = st.top();\n                st.pop();\n                if ((c == ')' && top != '(') ||\n                    (c == '}' && top != '{') ||\n                    (c == ']' && top != '[')) return false;\n            }\n        }\n        return st.empty();\n    }\n};`,
      java: `import java.util.Stack;\n\nclass Solution {\n    public boolean isValid(String s) {\n        Stack<Character> st = new Stack<>();\n        for (char c : s.toCharArray()) {\n            if (c == '(') st.push(')');\n            else if (c == '{') st.push('}');\n            else if (c == '[') st.push(']');\n            else if (st.isEmpty() || st.pop() != c) return false;\n        }\n        return st.isEmpty();\n    }\n}`,
      python: `class Solution:\n    def isValid(self, s: str) -> bool:\n        mapping = {')': '(', '}': '{', ']': '['}\n        stack = []\n        for c in s:\n            if c in mapping:\n                if not stack or stack[-1] != mapping[c]:\n                    return False\n                stack.pop()\n            else:\n                stack.append(c)\n        return len(stack) == 0`,
      javascript: `function isValid(s) {\n  const map = { ')': '(', '}': '{', ']': '[' };\n  const stack = [];\n  for (const c of s) {\n    if (map[c]) {\n      if (!stack.length || stack.pop() !== map[c]) return false;\n    } else {\n      stack.push(c);\n    }\n  }\n  return stack.length === 0;\n}`
    }
  },
  {
    id: 'lru-cache',
    title: 'LRU Cache',
    difficulty: 'Medium',
    topic: 'Linked List & Design',
    subtopic: 'Doubly Linked List + Hash Map',
    acceptance: '43.2%',
    leetcodeUrl: 'https://leetcode.com/problems/lru-cache/',
    companies: ['Amazon', 'Google', 'Microsoft', 'Apple', 'Meta', 'Salesforce'],
    description: 'Design a data structure that follows the constraints of a Least Recently Used (LRU) cache. Implement LRUCache class with get(key) and put(key, value) in O(1) average time complexity.',
    examples: [
      {
        input: '["LRUCache", "put", "put", "get", "put", "get", "put", "get", "get", "get"]\n[[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]]',
        output: '[null, null, null, 1, null, -1, null, -1, 3, 4]'
      }
    ],
    constraints: ['1 <= capacity <= 3000', '0 <= key <= 10^4', '0 <= value <= 10^5', 'At most 2 * 10^5 calls'],
    approach: 'Combine a Doubly Linked List with dummy head and tail with a Hash Map mapping key -> ListNode. get() moves node to head; put() updates/inserts node at head, and if size > capacity, evicts node before tail.',
    timeComplexity: 'O(1) for both get and put.',
    spaceComplexity: 'O(capacity)',
    code: {
      cpp: `#include <unordered_map>\n\nclass LRUCache {\n    struct Node {\n        int key, val;\n        Node *prev, *next;\n        Node(int k, int v) : key(k), val(v), prev(nullptr), next(nullptr) {}\n    };\n    int cap;\n    std::unordered_map<int, Node*> map;\n    Node *head, *tail;\n    \n    void remove(Node* node) {\n        node->prev->next = node->next;\n        node->next->prev = node->prev;\n    }\n    void insertToHead(Node* node) {\n        node->next = head->next;\n        node->prev = head;\n        head->next->prev = node;\n        head->next = node;\n    }\npublic:\n    LRUCache(int capacity) : cap(capacity) {\n        head = new Node(-1, -1);\n        tail = new Node(-1, -1);\n        head->next = tail; tail->prev = head;\n    }\n    int get(int key) {\n        if (!map.count(key)) return -1;\n        Node* node = map[key];\n        remove(node); insertToHead(node);\n        return node->val;\n    }\n    void put(int key, int value) {\n        if (map.count(key)) {\n            Node* node = map[key];\n            node->val = value;\n            remove(node); insertToHead(node);\n        } else {\n            if (map.size() == cap) {\n                Node* lru = tail->prev;\n                map.erase(lru->key);\n                remove(lru); delete lru;\n            }\n            Node* node = new Node(key, value);\n            map[key] = node; insertToHead(node);\n        }\n    }\n};`,
      java: `import java.util.HashMap;\nimport java.util.Map;\n\nclass LRUCache {\n    class Node { int k, v; Node prev, next; Node(int k, int v) { this.k = k; this.v = v; } }\n    private final int cap;\n    private final Map<Integer, Node> map = new HashMap<>();\n    private final Node head = new Node(0, 0), tail = new Node(0, 0);\n    public LRUCache(int capacity) { this.cap = capacity; head.next = tail; tail.prev = head; }\n    private void remove(Node n) { n.prev.next = n.next; n.next.prev = n.prev; }\n    private void insert(Node n) { n.next = head.next; n.prev = head; head.next.prev = n; head.next = n; }\n    public int get(int key) {\n        if (!map.containsKey(key)) return -1;\n        Node n = map.get(key); remove(n); insert(n); return n.v;\n    }\n    public void put(int key, int value) {\n        if (map.containsKey(key)) { Node n = map.get(key); n.v = value; remove(n); insert(n); }\n        else {\n            if (map.size() == cap) { Node lru = tail.prev; map.remove(lru.k); remove(lru); }\n            Node n = new Node(key, value); map.put(key, n); insert(n);\n        }\n    }\n}`,
      python: `class Node:\n    def __init__(self, key=0, val=0):\n        self.key, self.val = key, val\n        self.prev = self.next = None\n\nclass LRUCache:\n    def __init__(self, capacity: int):\n        self.cap = capacity\n        self.map = {}\n        self.head, self.tail = Node(), Node()\n        self.head.next = self.tail\n        self.tail.prev = self.head\n\n    def _remove(self, node):\n        node.prev.next = node.next\n        node.next.prev = node.prev\n\n    def _insert(self, node):\n        node.next = self.head.next\n        node.prev = self.head\n        self.head.next.prev = node\n        self.head.next = node\n\n    def get(self, key: int) -> int:\n        if key not in self.map: return -1\n        node = self.map[key]\n        self._remove(node)\n        self._insert(node)\n        return node.val\n\n    def put(self, key: int, value: int) -> None:\n        if key in self.map:\n            node = self.map[key]\n            node.val = value\n            self._remove(node)\n            self._insert(node)\n        else:\n            if len(self.map) == self.cap:\n                lru = self.tail.prev\n                del self.map[lru.key]\n                self._remove(lru)\n            new_node = Node(key, value)\n            self.map[key] = new_node\n            self._insert(new_node)`,
      javascript: `class LRUCache {\n  constructor(capacity) {\n    this.capacity = capacity;\n    this.map = new Map();\n  }\n  get(key) {\n    if (!this.map.has(key)) return -1;\n    const val = this.map.get(key);\n    this.map.delete(key);\n    this.map.set(key, val);\n    return val;\n  }\n  put(key, value) {\n    if (this.map.has(key)) this.map.delete(key);\n    else if (this.map.size >= this.capacity) {\n      this.map.delete(this.map.keys().next().value);\n    }\n    this.map.set(key, value);\n  }\n}`
    }
  },
  {
    id: 'course-schedule',
    title: 'Course Schedule',
    difficulty: 'Medium',
    topic: 'Graphs',
    subtopic: 'Topological Sort / Kahns Algorithm',
    acceptance: '47.5%',
    leetcodeUrl: 'https://leetcode.com/problems/course-schedule/',
    companies: ['Google', 'Amazon', 'Meta', 'Microsoft', 'Uber'],
    description: 'There are a total of numCourses courses you have to take, labeled from 0 to numCourses - 1. You are given an array prerequisites where prerequisites[i] = [a_i, b_i] indicates that you must take course b_i first if you want to take course a_i. Return true if you can finish all courses.',
    examples: [
      {
        input: 'numCourses = 2, prerequisites = [[1,0]]',
        output: 'true',
        explanation: 'There are a total of 2 courses to take. To take course 1 you should have finished course 0. So it is possible.'
      },
      {
        input: 'numCourses = 2, prerequisites = [[1,0],[0,1]]',
        output: 'false',
        explanation: 'Course cycle detected, impossible to finish.'
      }
    ],
    constraints: ['1 <= numCourses <= 2000', '0 <= prerequisites.length <= 5000'],
    approach: 'Model as a directed graph. Detect cycle using Kahns algorithm (in-degree array + BFS queue). If the number of processed nodes equals numCourses, no cycle exists.',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V + E)',
    code: {
      cpp: `#include <vector>\n#include <queue>\n\nclass Solution {\npublic:\n    bool canFinish(int numCourses, std::vector<std::vector<int>>& prerequisites) {\n        std::vector<std::vector<int>> adj(numCourses);\n        std::vector<int> indegree(numCourses, 0);\n        for (auto& p : prerequisites) {\n            adj[p[1]].push_back(p[0]);\n            indegree[p[0]]++;\n        }\n        std::queue<int> q;\n        for (int i = 0; i < numCourses; ++i) if (indegree[i] == 0) q.push(i);\n        int count = 0;\n        while (!q.empty()) {\n            int node = q.front(); q.pop();\n            count++;\n            for (int next : adj[node]) {\n                if (--indegree[next] == 0) q.push(next);\n            }\n        }\n        return count == numCourses;\n    }\n};`,
      java: `import java.util.*;\n\nclass Solution {\n    public boolean canFinish(int numCourses, int[][] prerequisites) {\n        List<List<Integer>> adj = new ArrayList<>();\n        for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>());\n        int[] indegree = new int[numCourses];\n        for (int[] p : prerequisites) {\n            adj.get(p[1]).add(p[0]);\n            indegree[p[0]]++;\n        }\n        Queue<Integer> q = new LinkedList<>();\n        for (int i = 0; i < numCourses; i++) if (indegree[i] == 0) q.offer(i);\n        int visited = 0;\n        while (!q.isEmpty()) {\n            int cur = q.poll(); visited++;\n            for (int next : adj.get(cur)) {\n                if (--indegree[next] == 0) q.offer(next);\n            }\n        }\n        return visited == numCourses;\n    }\n}`,
      python: `from collections import deque, defaultdict\n\nclass Solution:\n    def canFinish(self, numCourses: int, prerequisites: list[list[int]]) -> bool:\n        adj = defaultdict(list)\n        indegree = [0] * numCourses\n        for course, pre in prerequisites:\n            adj[pre].append(course)\n            indegree[course] += 1\n        q = deque([i for i in range(numCourses) if indegree[i] == 0])\n        count = 0\n        while q:\n            node = q.popleft()\n            count += 1\n            for neighbor in adj[node]:\n                indegree[neighbor] -= 1\n                if indegree[neighbor] == 0:\n                    q.append(neighbor)\n        return count == numCourses`,
      javascript: `function canFinish(numCourses, prerequisites) {\n  const adj = Array.from({ length: numCourses }, () => []);\n  const indegree = new Array(numCourses).fill(0);\n  for (const [course, pre] of prerequisites) {\n    adj[pre].push(course);\n    indegree[course]++;\n  }\n  const queue = [];\n  for (let i = 0; i < numCourses; i++) if (indegree[i] === 0) queue.push(i);\n  let visited = 0;\n  while (queue.length) {\n    const node = queue.shift();\n    visited++;\n    for (const neighbor of adj[node]) {\n      if (--indegree[neighbor] === 0) queue.push(neighbor);\n    }\n  }\n  return visited === numCourses;\n}`
    }
  },
  {
    id: 'longest-palindromic-substring',
    title: 'Longest Palindromic Substring',
    difficulty: 'Medium',
    topic: 'Strings & DP',
    subtopic: 'Expand Around Center',
    acceptance: '33.8%',
    leetcodeUrl: 'https://leetcode.com/problems/longest-palindromic-substring/',
    companies: ['Amazon', 'Microsoft', 'Google', 'Adobe', 'Cisco'],
    description: 'Given a string s, return the longest palindromic substring in s.',
    examples: [
      {
        input: 's = "babad"',
        output: '"bab"',
        explanation: '"aba" is also a valid answer.'
      }
    ],
    constraints: ['1 <= s.length <= 1000', 's consist of only digits and English letters.'],
    approach: 'Expand around center for all 2N - 1 possible centers (odd length centers at i, even length centers between i and i+1).',
    timeComplexity: 'O(N^2)',
    spaceComplexity: 'O(1)',
    code: {
      cpp: `#include <string>\n\nclass Solution {\n    int expand(const std::string& s, int l, int r) {\n        while (l >= 0 && r < s.size() && s[l] == s[r]) { l--; r++; }\n        return r - l - 1;\n    }\npublic:\n    std::string longestPalindrome(std::string s) {\n        int start = 0, maxLen = 0;\n        for (int i = 0; i < s.size(); ++i) {\n            int len1 = expand(s, i, i);\n            int len2 = expand(s, i, i + 1);\n            int len = std::max(len1, len2);\n            if (len > maxLen) {\n                maxLen = len;\n                start = i - (len - 1) / 2;\n            }\n        }\n        return s.substr(start, maxLen);\n    }\n};`,
      java: `class Solution {\n    public String longestPalindrome(String s) {\n        int start = 0, end = 0;\n        for (int i = 0; i < s.length(); i++) {\n            int len1 = expand(s, i, i);\n            int len2 = expand(s, i, i + 1);\n            int len = Math.max(len1, len2);\n            if (len > end - start) {\n                start = i - (len - 1) / 2;\n                end = i + len / 2;\n            }\n        }\n        return s.substring(start, end + 1);\n    }\n    private int expand(String s, int l, int r) {\n        while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { l--; r++; }\n        return r - l - 1;\n    }\n}`,
      python: `class Solution:\n    def longestPalindrome(self, s: str) -> str:\n        def expand(l, r):\n            while l >= 0 and r < len(s) and s[l] == s[r]:\n                l -= 1\n                r += 1\n            return s[l + 1:r]\n        res = ""\n        for i in range(len(s)):\n            p1 = expand(i, i)\n            p2 = expand(i, i + 1)\n            res = max(res, p1, p2, key=len)\n        return res`,
      javascript: `function longestPalindrome(s) {\n  let start = 0, maxLen = 0;\n  function expand(l, r) {\n    while (l >= 0 && r < s.length && s[l] === s[r]) { l--; r++; }\n    return r - l - 1;\n  }\n  for (let i = 0; i < s.length; i++) {\n    const len1 = expand(i, i);\n    const len2 = expand(i, i + 1);\n    const len = Math.max(len1, len2);\n    if (len > maxLen) {\n      maxLen = len;\n      start = i - Math.floor((len - 1) / 2);\n    }\n  }\n  return s.substring(start, start + maxLen);\n}`
    }
  },
  {
    id: 'binary-tree-maximum-path-sum',
    title: 'Binary Tree Maximum Path Sum',
    difficulty: 'Hard',
    topic: 'Trees',
    subtopic: 'Post-order DFS',
    acceptance: '39.9%',
    leetcodeUrl: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/',
    companies: ['Meta', 'Amazon', 'Google', 'Microsoft', 'DoorDash'],
    description: 'A path in a binary tree is a sequence of nodes where each pair of adjacent nodes has an edge connecting them. Return the maximum path sum of any non-empty path.',
    examples: [
      {
        input: 'root = [-10,9,20,null,null,15,7]',
        output: '42',
        explanation: 'The optimal path is 15 -> 20 -> 7 with path sum 15 + 20 + 7 = 42.'
      }
    ],
    constraints: ['The number of nodes is in range [1, 3 * 10^4]', '-1000 <= Node.val <= 1000'],
    approach: 'Post-order DFS. At each node, compute max gain from left and right children (floored at 0). Update global max with left + right + node.val. Return node.val + max(left, right) to parent.',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(H)',
    code: {
      cpp: `#include <algorithm>\n\nstruct TreeNode { int val; TreeNode *left, *right; };\nclass Solution {\n    int maxSum = -1e9;\n    int dfs(TreeNode* node) {\n        if (!node) return 0;\n        int left = std::max(0, dfs(node->left));\n        int right = std::max(0, dfs(node->right));\n        maxSum = std::max(maxSum, left + right + node->val);\n        return node->val + std::max(left, right);\n    }\npublic:\n    int maxPathSum(TreeNode* root) {\n        dfs(root);\n        return maxSum;\n    }\n};`,
      java: `class Solution {\n    int max = Integer.MIN_VALUE;\n    public int maxPathSum(TreeNode root) {\n        dfs(root);\n        return max;\n    }\n    private int dfs(TreeNode node) {\n        if (node == null) return 0;\n        int left = Math.max(0, dfs(node.left));\n        int right = Math.max(0, dfs(node.right));\n        max = Math.max(max, left + right + node.val);\n        return node.val + Math.max(left, right);\n    }\n}`,
      python: `class Solution:\n    def maxPathSum(self, root) -> int:\n        max_sum = float('-inf')\n        def dfs(node):\n            nonlocal max_sum\n            if not node: return 0\n            left = max(0, dfs(node.left))\n            right = max(0, dfs(node.right))\n            max_sum = max(max_sum, left + right + node.val)\n            return node.val + max(left, right)\n        dfs(root)\n        return max_sum`,
      javascript: `function maxPathSum(root) {\n  let maxSum = -Infinity;\n  function dfs(node) {\n    if (!node) return 0;\n    const left = Math.max(0, dfs(node.left));\n    const right = Math.max(0, dfs(node.right));\n    maxSum = Math.max(maxSum, left + right + node.val);\n    return node.val + Math.max(left, right);\n  }\n  dfs(root);\n  return maxSum;\n}`
    }
  }
];

// Complete list of 7 Educator Sheets matching Screenshot 4
export const EDUCATOR_SHEETS: EducatorSheet[] = [
  {
    id: 'strivers-a2z',
    title: "Strivers A2Z DSA Sheet",
    educator: "Raj Vikramaditya (Striver)",
    tagline: "Comprehensive step-by-step roadmap from absolute basics to advanced graph and DP concepts.",
    totalProblems: 455,
    bgGradient: "from-amber-600/30 via-red-600/20 to-black",
    accentColor: "red",
    badgeText: "STRIVER",
    problems: COMMON_DSA_PROBLEMS
  },
  {
    id: 'love-babbar',
    title: "Love Babbar DSA Sheet",
    educator: "Love Babbar",
    tagline: "The legendary 450 question list covering every fundamental problem frequently asked in product interviews.",
    totalProblems: 450,
    bgGradient: "from-blue-600/30 via-indigo-600/20 to-black",
    accentColor: "blue",
    badgeText: "LOVE BABBAR",
    problems: COMMON_DSA_PROBLEMS
  },
  {
    id: 'shradha-didi',
    title: "Shradha Didi DSA Sheet",
    educator: "Shradha Khapra",
    tagline: "Structured curriculum designed for beginners transitioning into tier-1 placements and college drives.",
    totalProblems: 375,
    bgGradient: "from-orange-600/30 via-amber-600/20 to-black",
    accentColor: "orange",
    badgeText: "SHRADHA KHAPRA",
    problems: COMMON_DSA_PROBLEMS
  }
];

export const TWENTY_DSA_PATTERNS: DsaPattern[] = [
  {
    id: 'pat-two-pointers',
    number: 1,
    name: 'Two Pointers',
    description: 'Use two pointers iterating through a sequence in tandem or towards each other to reduce O(N^2) searches to O(N).',
    whenToUse: ['Sorted arrays or linked lists', 'Finding pairs or triplets that meet a sum condition', 'Reversing or partitioning sequences'],
    problems: COMMON_DSA_PROBLEMS
  },
  {
    id: 'pat-sliding-window',
    number: 2,
    name: 'Sliding Window',
    description: 'Maintain a dynamic or fixed subarray range that expands and contracts based on contiguous element conditions.',
    whenToUse: ['Subarrays with max sum or target sum', 'Longest substring without repeating characters', 'Fixed-size window moving averages'],
    problems: COMMON_DSA_PROBLEMS
  },
  {
    id: 'pat-fast-slow',
    number: 3,
    name: 'Fast & Slow Pointers',
    description: 'Also known as Hare and Tortoise algorithm. Pointers move at different speeds to detect cycles or find midpoints.',
    whenToUse: ['Linked list cycle detection', 'Find middle node of linked list', 'Happy Number problem'],
    problems: COMMON_DSA_PROBLEMS
  },
  {
    id: 'pat-merge-intervals',
    number: 4,
    name: 'Merge Intervals',
    description: 'Sort interval arrays by start time and combine mutually overlapping ranges.',
    whenToUse: ['Meeting room scheduling', 'Insert interval into sorted set', 'Interval intersection'],
    problems: COMMON_DSA_PROBLEMS
  },
  {
    id: 'pat-cyclic-sort',
    number: 5,
    name: 'Cyclic Sort',
    description: 'Sort an array of numbers in range 1 to N in O(N) time and O(1) space by placing each number at its correct index.',
    whenToUse: ['Find missing number in 1..N', 'Find duplicate number in 1..N', 'First missing positive'],
    problems: COMMON_DSA_PROBLEMS
  },
  {
    id: 'pat-reverse-linkedlist',
    number: 6,
    name: 'In-place Reversal of LinkedList',
    description: 'Reverse connections of node pointers in-place without auxiliary memory overhead.',
    whenToUse: ['Reverse linked list completely or between indices m and n', 'Reverse nodes in k-group'],
    problems: COMMON_DSA_PROBLEMS
  },
  {
    id: 'pat-tree-bfs',
    number: 7,
    name: 'Tree Breadth First Search (BFS)',
    description: 'Traverse trees or graphs level-by-level using a queue data structure.',
    whenToUse: ['Level order traversal', 'Zigzag level traversal', 'Connect nodes at same level'],
    problems: COMMON_DSA_PROBLEMS
  },
  {
    id: 'pat-tree-dfs',
    number: 8,
    name: 'Tree Depth First Search (DFS)',
    description: 'Explore deep tree paths using recursion or explicit stack before backtracking.',
    whenToUse: ['Path sum verification', 'Binary tree diameter', 'LCA in binary tree'],
    problems: COMMON_DSA_PROBLEMS
  },
  {
    id: 'pat-two-heaps',
    number: 9,
    name: 'Two Heaps',
    description: 'Maintain a min-heap and max-heap concurrently to dynamically partition and inspect running medians.',
    whenToUse: ['Find median from data stream', 'Sliding window median', 'Maximize capital'],
    problems: COMMON_DSA_PROBLEMS
  },
  {
    id: 'pat-subsets',
    number: 10,
    name: 'Subsets & Permutations',
    description: 'Generate all combinations, subsets, or permutations using recursive backtracking or cascading.',
    whenToUse: ['Power set generation', 'String permutations with duplicates', 'Letter combinations of phone number'],
    problems: COMMON_DSA_PROBLEMS
  },
  {
    id: 'pat-modified-binary-search',
    number: 11,
    name: 'Modified Binary Search',
    description: 'Apply binary search logic to rotated, infinite, or peak search spaces beyond simple sorted arrays.',
    whenToUse: ['Search in rotated sorted array', 'Find peak element', 'Search in 2D sorted matrix'],
    problems: COMMON_DSA_PROBLEMS
  },
  {
    id: 'pat-top-k-elements',
    number: 12,
    name: 'Top K Elements',
    description: 'Use a min-heap of size K to maintain the K largest elements in O(N log K) time.',
    whenToUse: ['Kth largest element in array', 'Top K frequent elements', 'K closest points to origin'],
    problems: COMMON_DSA_PROBLEMS
  },
  {
    id: 'pat-k-way-merge',
    number: 13,
    name: 'K-way Merge',
    description: 'Merge K sorted lists or arrays simultaneously using a min-heap of current list heads.',
    whenToUse: ['Merge K sorted lists', 'Kth smallest element in sorted matrix'],
    problems: COMMON_DSA_PROBLEMS
  },
  {
    id: 'pat-knapsack',
    number: 14,
    name: '0/1 Knapsack Dynamic Programming',
    description: 'Decide whether to include or exclude elements with given weights and profits to optimize capacity.',
    whenToUse: ['Partition equal subset sum', 'Target sum', 'Coin change combinations'],
    problems: COMMON_DSA_PROBLEMS
  },
  {
    id: 'pat-topological-sort',
    number: 15,
    name: 'Topological Sort',
    description: 'Linear ordering of vertices in a Directed Acyclic Graph (DAG) using Kahns algorithm or DFS visit states.',
    whenToUse: ['Course schedule prerequisites', 'Task build dependencies', 'Alien dictionary ordering'],
    problems: COMMON_DSA_PROBLEMS
  },
  {
    id: 'pat-monotonic-stack',
    number: 16,
    name: 'Monotonic Stack',
    description: 'Stack that maintains elements strictly in increasing or decreasing order to find next greater or smaller elements.',
    whenToUse: ['Next greater element', 'Daily temperatures', 'Largest rectangle in histogram'],
    problems: COMMON_DSA_PROBLEMS
  },
  {
    id: 'pat-backtracking',
    number: 17,
    name: 'Backtracking',
    description: 'Systematically build candidate solutions and discard (prune) candidates that violate problem constraints.',
    whenToUse: ['N-Queens puzzle', 'Sudoku solver', 'Word search in 2D grid'],
    problems: COMMON_DSA_PROBLEMS
  },
  {
    id: 'pat-dp-patterns',
    number: 18,
    name: 'Dynamic Programming Patterns',
    description: 'Break complex optimization problems into overlapping subproblems with optimal substructure.',
    whenToUse: ['Longest common subsequence', 'Longest increasing subsequence', 'Edit distance'],
    problems: COMMON_DSA_PROBLEMS
  },
  {
    id: 'pat-union-find',
    number: 19,
    name: 'Union Find (Disjoint Set Union)',
    description: 'Data structure with near O(1) union and find operations using path compression and union by rank.',
    whenToUse: ['Number of connected components', 'Graph valid tree', 'Redundant connection detection'],
    problems: COMMON_DSA_PROBLEMS
  },
  {
    id: 'pat-trie',
    number: 20,
    name: 'Trie (Prefix Tree)',
    description: 'Tree data structure optimized for fast prefix lookup, autocompletion, and word retrieval.',
    whenToUse: ['Implement prefix search', 'Word search II in 2D grid', 'Maximum XOR of two numbers in array'],
    problems: COMMON_DSA_PROBLEMS
  }
];

export const COMPANY_WISE_DSA: CompanyQuestions[] = [
  {
    id: 'google',
    company: 'Google',
    logo: 'G',
    tier: 'Tier 1 / FAANG',
    problemCount: 85,
    problems: COMMON_DSA_PROBLEMS
  },
  {
    id: 'amazon',
    company: 'Amazon',
    logo: 'A',
    tier: 'Tier 1 / FAANG',
    problemCount: 120,
    problems: COMMON_DSA_PROBLEMS
  },
  {
    id: 'microsoft',
    company: 'Microsoft',
    logo: 'MS',
    tier: 'Tier 1 / Big Tech',
    problemCount: 95,
    problems: COMMON_DSA_PROBLEMS
  },
  {
    id: 'meta',
    company: 'Meta',
    logo: 'M',
    tier: 'Tier 1 / FAANG',
    problemCount: 78,
    problems: COMMON_DSA_PROBLEMS
  },
  {
    id: 'atlassian',
    company: 'Atlassian',
    logo: 'At',
    tier: 'Product Unicorn',
    problemCount: 45,
    problems: COMMON_DSA_PROBLEMS
  },
  {
    id: 'uber',
    company: 'Uber',
    logo: 'U',
    tier: 'High Frequency',
    problemCount: 60,
    problems: COMMON_DSA_PROBLEMS
  }
];

export const INTERVIEW_EXPERIENCES: InterviewExperience[] = [
  {
    id: 'exp-1',
    author: 'Siddharth S.',
    role: 'Software Development Engineer II',
    company: 'Google',
    packageText: '48 LPA',
    date: 'October 2026',
    status: 'Accepted',
    rounds: [
      {
        name: 'Round 1: DSA (Arrays & Two Pointers)',
        description: 'Asked a variation of Trapping Rain Water with 2D coordinates and capacity constraints.',
        questionsAsked: ['Trapping Rain Water 2D', 'Subarray with Given XOR']
      },
      {
        name: 'Round 2: Graph Theory & Shortest Path',
        description: 'Network delay optimization across server nodes with weighted latency edges.',
        questionsAsked: ['Dijkstra with Priority Queue', 'Course Schedule IV']
      },
      {
        name: 'Round 3: Low Level System Design',
        description: 'Design an in-memory Rate Limiter with Sliding Window Counter algorithm.',
        questionsAsked: ['Thread-safe Rate Limiter', 'Concurrency primitives in Java/C++']
      },
      {
        name: 'Round 4: Googleyness & Leadership',
        description: 'Discussion regarding handling ambiguity, cross-functional pushback, and architectural trade-offs.',
        questionsAsked: ['Conflict resolution', 'Refactoring legacy production code']
      }
    ],
    advice: 'Focus heavily on clarifying constraints upfront before writing a single line of code. Write clean helper methods and speak out loud while tracing edge cases.'
  },
  {
    id: 'exp-2',
    author: 'Priya Verma',
    role: 'SDE 1',
    company: 'Amazon',
    packageText: '32 LPA',
    date: 'September 2026',
    status: 'Offered',
    rounds: [
      {
        name: 'Round 1: Online Assessment',
        description: '2 Coding questions on Monotonic Stack and Dynamic Programming + Amazon Leadership Principles survey.',
        questionsAsked: ['Daily Temperatures variation', 'Coin Change II']
      },
      {
        name: 'Round 2: Live Coding 1',
        description: 'Binary Tree serialization/deserialization and LRU cache eviction design.',
        questionsAsked: ['Serialize and Deserialize Binary Tree', 'LRU Cache']
      },
      {
        name: 'Round 3: Bar Raiser',
        description: 'Deep dive into Customer Obsession with live coding on Trie-based search autocomplete.',
        questionsAsked: ['Implement Trie Prefix Search', 'Ownership scenarios']
      }
    ],
    advice: 'Align every behavioral answer with Amazon Leadership Principles using the STAR method (Situation, Task, Action, Result).'
  },
  {
    id: 'exp-3',
    author: 'Aman Patel',
    role: 'Software Engineer',
    company: 'Microsoft',
    packageText: '28 LPA',
    date: 'August 2026',
    status: 'Accepted',
    rounds: [
      {
        name: 'Round 1: Data Structures',
        description: 'Reverse linked list in k-groups and clone graph with random pointers.',
        questionsAsked: ['Reverse Nodes in k-Group', 'Copy List with Random Pointer']
      },
      {
        name: 'Round 2: Algorithmic Problem Solving',
        description: 'Word break problem with trie and memoization.',
        questionsAsked: ['Word Break II', 'Find All Anagrams in a String']
      }
    ],
    advice: 'Microsoft interviewers love to test clean object-oriented abstractions and thorough boundary testing for nulls and single elements.'
  }
];

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'job-1',
    role: 'Software Engineer - Backend (Distributed Systems)',
    company: 'Google',
    location: 'Bengaluru / Hyderabad',
    type: 'Full-time',
    ctc: '38 - 52 LPA',
    postedDate: '2 days ago',
    experienceLevel: '1 - 4 Years',
    tags: ['Go', 'Java', 'Distributed Systems', 'gRPC'],
    applyUrl: 'https://careers.google.com'
  },
  {
    id: 'job-2',
    role: 'SDE 2 - Platform Engineering',
    company: 'Amazon',
    location: 'Bengaluru',
    type: 'Full-time',
    ctc: '42 - 58 LPA',
    postedDate: '1 day ago',
    experienceLevel: '2 - 5 Years',
    tags: ['Java', 'AWS', 'Microservices', 'DynamoDB'],
    applyUrl: 'https://amazon.jobs'
  },
  {
    id: 'job-3',
    role: 'Full Stack Engineer',
    company: 'Atlassian',
    location: 'Remote, India',
    type: 'Full-time',
    ctc: '35 - 48 LPA',
    postedDate: '3 days ago',
    experienceLevel: '1 - 3 Years',
    tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    applyUrl: 'https://atlassian.com/careers'
  },
  {
    id: 'job-4',
    role: 'Software Engineer - Infrastructure',
    company: 'Microsoft',
    location: 'Noida / Hyderabad',
    type: 'Full-time',
    ctc: '30 - 45 LPA',
    postedDate: '4 days ago',
    experienceLevel: '0 - 2 Years',
    tags: ['C++', 'C#', 'Azure', 'Algorithms'],
    applyUrl: 'https://careers.microsoft.com'
  }
];
