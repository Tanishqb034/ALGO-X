import { Category } from '../types/dsa';

export const ROADMAP_CATEGORIES: Category[] = [
  {
    id: 'cat-basics',
    number: 1,
    title: 'Step 1: Learn the Basics',
    tagline: 'Time Complexity, Basic Math, Recursion, Bit Manipulation',
    iconName: 'Sparkles',
    color: 'indigo',
    subCategories: [
      {
        id: 'sub-complexity',
        title: '1.1 Time & Space Complexity Basics',
        problems: [
          {
            id: 'p-asymptotic-analysis',
            title: 'Asymptotic Analysis & Big-O Notation Mastery',
            difficulty: 'Easy',
            category: 'Basics',
            subCategory: 'Complexity',
            summary: 'Identify the worst, average, and best case time & space complexity for nested loops and recursive calls.',
            description: 'Given code snippets with variable steps, halving loops, nested loops, and divide-and-conquer recursion, determine the exact Big-O and Big-Theta bounds.',
            examples: [
              {
                input: 'for i in 1..n: j = 1; while j < n: j *= 2',
                output: 'O(N log N)',
                explanation: 'Outer loop runs N times, inner loop halves/doubles j running log2(N) times.'
              }
            ],
            constraints: ['Analyze loop steps', 'Account for auxiliary vs stack space'],
            companies: ['Google', 'Amazon', 'Microsoft', 'Bloomberg'],
            tags: ['Big-O', 'Analysis', 'Math'],
            sheet: ['a2z', 'sde-75'],
            defaultStarterCode: {
              python: 'def analyze_complexity(code_snippet):\n    # Return Big-O as string e.g. "O(N log N)"\n    return "O(N)"',
              cpp: '#include <string>\nstd::string analyzeComplexity(const std::string& snippet) {\n    return "O(N)";\n}',
              java: 'class Solution {\n    public String analyzeComplexity(String snippet) {\n        return "O(N)";\n    }\n}',
              javascript: 'function analyzeComplexity(snippet) {\n    return "O(N)";\n}'
            },
            sampleTestCases: [
              { input: 'nested_loop(n)', expectedOutput: 'O(N^2)' }
            ]
          },
          {
            id: 'p-count-digits',
            title: 'Count Digits in a Number',
            difficulty: 'Easy',
            category: 'Basics',
            subCategory: 'Basic Math',
            summary: 'Count total digits dividing the number evenly or total count in base 10.',
            description: 'Given an integer N, write a function to count how many digits divide N evenly or simply find total digits using log10.',
            examples: [
              {
                input: 'N = 124',
                output: '3',
                explanation: 'Number 124 has 3 digits: 1, 2, 4.'
              }
            ],
            constraints: ['1 <= N <= 10^9'],
            companies: ['Amazon', 'Accenture', 'TCS'],
            tags: ['Math', 'Basic'],
            sheet: ['a2z'],
            defaultStarterCode: {
              python: 'def countDigits(n: int) -> int:\n    import math\n    return int(math.log10(n)) + 1 if n > 0 else 1',
              cpp: '#include <cmath>\nint countDigits(int n) {\n    return (n == 0) ? 1 : (int)log10(n) + 1;\n}',
              java: 'class Solution {\n    public int countDigits(int n) {\n        return (n == 0) ? 1 : (int)Math.log10(n) + 1;\n    }\n}',
              javascript: 'function countDigits(n) {\n    return n === 0 ? 1 : Math.floor(Math.log10(n)) + 1;\n}'
            },
            sampleTestCases: [
              { input: '124', expectedOutput: '3' },
              { input: '99999', expectedOutput: '5' }
            ]
          }
        ]
      },
      {
        id: 'sub-bit-manipulation',
        title: '1.2 Bit Manipulation Fundamentals',
        problems: [
          {
            id: 'p-single-number',
            title: 'Single Number (XOR Property)',
            difficulty: 'Easy',
            category: 'Basics',
            subCategory: 'Bit Manipulation',
            summary: 'Every element appears twice except for one. Find that single one in linear time and O(1) space.',
            description: 'Given a non-empty array of integers nums, every element appears twice except for one. Find that single one. You must implement a solution with a linear runtime complexity and use only constant extra space.',
            examples: [
              {
                input: 'nums = [4, 1, 2, 1, 2]',
                output: '4',
                explanation: '4 ^ (1 ^ 1) ^ (2 ^ 2) = 4 ^ 0 ^ 0 = 4.'
              }
            ],
            constraints: ['1 <= nums.length <= 3 * 10^4', '-3 * 10^4 <= nums[i] <= 3 * 10^4'],
            companies: ['Amazon', 'Google', 'Meta', 'Apple'],
            tags: ['Bitwise XOR', 'Math'],
            sheet: ['a2z', 'sde-75', 'top-150', 'faang'],
            leetcodeUrl: 'https://leetcode.com/problems/single-number/',
            defaultStarterCode: {
              python: 'class Solution:\n    def singleNumber(self, nums: list[int]) -> int:\n        res = 0\n        for x in nums:\n            res ^= x\n        return res',
              cpp: '#include <vector>\nclass Solution {\npublic:\n    int singleNumber(std::vector<int>& nums) {\n        int res = 0;\n        for (int x : nums) res ^= x;\n        return res;\n    }\n};',
              java: 'class Solution {\n    public int singleNumber(int[] nums) {\n        int res = 0;\n        for (int x : nums) res ^= x;\n        return res;\n    }\n}',
              javascript: 'function singleNumber(nums) {\n    return nums.reduce((acc, curr) => acc ^ curr, 0);\n}'
            },
            sampleTestCases: [
              { input: '[2, 2, 1]', expectedOutput: '1' },
              { input: '[4, 1, 2, 1, 2]', expectedOutput: '4' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'cat-arrays',
    number: 2,
    title: 'Step 2: Arrays (Easy to Hard)',
    tagline: 'Two Sum, Kadane, 3-Sum, Next Permutation, Merge Intervals',
    iconName: 'Layers',
    color: 'emerald',
    subCategories: [
      {
        id: 'sub-arrays-easy',
        title: '2.1 Array Fundamentals & Easy',
        problems: [
          {
            id: 'p-two-sum',
            title: 'Two Sum',
            difficulty: 'Easy',
            category: 'Arrays',
            subCategory: 'Hash Map Lookup',
            summary: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
            description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\nYou can return the answer in any order.',
            examples: [
              {
                input: 'nums = [2, 7, 11, 15], target = 9',
                output: '[0, 1]',
                explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].'
              },
              {
                input: 'nums = [3, 2, 4], target = 6',
                output: '[1, 2]',
                explanation: 'nums[1] + nums[2] = 2 + 4 = 6.'
              }
            ],
            constraints: ['2 <= nums.length <= 10^4', '-10^9 <= nums[i] <= 10^9', '-10^9 <= target <= 10^9'],
            companies: ['Google', 'Meta', 'Amazon', 'Apple', 'Microsoft', 'Bloomberg'],
            tags: ['Hash Map', 'Two Pointers', 'Array'],
            sheet: ['a2z', 'sde-75', 'top-150', 'faang'],
            leetcodeUrl: 'https://leetcode.com/problems/two-sum/',
            tufArticleUrl: 'https://takeuforward.org/data-structure/two-sum-check-if-a-pair-with-given-sum-exists-in-array/',
            defaultStarterCode: {
              python: 'class Solution:\n    def twoSum(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for i, num in enumerate(nums):\n            comp = target - num\n            if comp in seen:\n                return [seen[comp], i]\n            seen[num] = i\n        return []',
              cpp: '#include <vector>\n#include <unordered_map>\nclass Solution {\npublic:\n    std::vector<int> twoSum(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < (int)nums.size(); i++) {\n            int comp = target - nums[i];\n            if (seen.count(comp)) return {seen[comp], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};',
              java: 'import java.util.HashMap;\nclass Solution {\n    public int[] twoSum(int[] nums, int target) {\n        HashMap<Integer, Integer> seen = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int comp = target - nums[i];\n            if (seen.containsKey(comp)) {\n                return new int[]{seen.get(comp), i};\n            }\n            seen.put(nums[i], i);\n        }\n        return new int[]{};\n    }\n}',
              javascript: 'function twoSum(nums, target) {\n    const seen = new Map();\n    for (let i = 0; i < nums.length; i++) {\n        const comp = target - nums[i];\n        if (seen.has(comp)) return [seen.get(comp), i];\n        seen.set(nums[i], i);\n    }\n    return [];\n}'
            },
            sampleTestCases: [
              { input: 'nums = [2, 7, 11, 15], target = 9', expectedOutput: '[0, 1]' },
              { input: 'nums = [3, 2, 4], target = 6', expectedOutput: '[1, 2]' }
            ]
          },
          {
            id: 'p-remove-duplicates',
            title: 'Remove Duplicates from Sorted Array',
            difficulty: 'Easy',
            category: 'Arrays',
            subCategory: 'Two Pointers In-Place',
            summary: 'Remove duplicates in-place such that each unique element appears only once in O(1) extra memory.',
            description: 'Given an integer array nums sorted in non-decreasing order, remove the duplicates in-place such that each unique element appears only once. The relative order of the elements should be kept the same. Return k after placing the final result in the first k slots of nums.',
            examples: [
              {
                input: 'nums = [1, 1, 2]',
                output: '2, nums = [1, 2, _]',
                explanation: 'Function should return k = 2, with the first two elements being 1 and 2.'
              }
            ],
            constraints: ['1 <= nums.length <= 3 * 10^4', '-100 <= nums[i] <= 100'],
            companies: ['Microsoft', 'Amazon', 'Meta'],
            tags: ['Two Pointers', 'In-Place'],
            sheet: ['a2z', 'sde-75'],
            defaultStarterCode: {
              python: 'class Solution:\n    def removeDuplicates(self, nums: list[int]) -> int:\n        if not nums: return 0\n        i = 0\n        for j in range(1, len(nums)):\n            if nums[j] != nums[i]:\n                i += 1\n                nums[i] = nums[j]\n        return i + 1',
              cpp: '#include <vector>\nclass Solution {\npublic:\n    int removeDuplicates(std::vector<int>& nums) {\n        if (nums.empty()) return 0;\n        int i = 0;\n        for (int j = 1; j < (int)nums.size(); j++) {\n            if (nums[j] != nums[i]) nums[++i] = nums[j];\n        }\n        return i + 1;\n    }\n};',
              java: 'class Solution {\n    public int removeDuplicates(int[] nums) {\n        if (nums.length == 0) return 0;\n        int i = 0;\n        for (int j = 1; j < nums.length; j++) {\n            if (nums[j] != nums[i]) {\n                nums[++i] = nums[j];\n            }\n        }\n        return i + 1;\n    }\n}',
              javascript: 'function removeDuplicates(nums) {\n    if (nums.length === 0) return 0;\n    let i = 0;\n    for (let j = 1; j < nums.length; j++) {\n        if (nums[j] !== nums[i]) {\n            i++;\n            nums[i] = nums[j];\n        }\n    }\n    return i + 1;\n}'
            },
            sampleTestCases: [
              { input: '[1, 1, 2]', expectedOutput: '2' },
              { input: '[0, 0, 1, 1, 1, 2, 2, 3, 3, 4]', expectedOutput: '5' }
            ]
          }
        ]
      },
      {
        id: 'sub-arrays-medium',
        title: '2.2 Medium Array Classics',
        problems: [
          {
            id: 'p-kadanes-algorithm',
            title: 'Maximum Subarray (Kadane\'s Algorithm)',
            difficulty: 'Medium',
            category: 'Arrays',
            subCategory: 'Dynamic Programming / Greedy',
            summary: 'Find the contiguous subarray with the largest sum and return its sum in O(N) time.',
            description: 'Given an integer array nums, find the subarray with the largest sum, and return its sum.\nA subarray is a contiguous non-empty sequence of elements within an array.',
            examples: [
              {
                input: 'nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]',
                output: '6',
                explanation: 'The subarray [4, -1, 2, 1] has the largest sum 6.'
              }
            ],
            constraints: ['1 <= nums.length <= 10^5', '-10^4 <= nums[i] <= 10^4'],
            companies: ['Amazon', 'Google', 'Microsoft', 'Meta', 'Apple', 'LinkedIn'],
            tags: ['Kadane', 'Dynamic Programming', 'Divide and Conquer'],
            sheet: ['a2z', 'sde-75', 'top-150', 'faang'],
            leetcodeUrl: 'https://leetcode.com/problems/maximum-subarray/',
            tufArticleUrl: 'https://takeuforward.org/data-structure/kadanes-algorithm-maximum-subarray-sum-in-an-array/',
            defaultStarterCode: {
              python: 'class Solution:\n    def maxSubArray(self, nums: list[int]) -> int:\n        max_sum = nums[0]\n        curr = 0\n        for x in nums:\n            curr = max(x, curr + x)\n            max_sum = max(max_sum, curr)\n        return max_sum',
              cpp: '#include <vector>\n#include <algorithm>\nclass Solution {\npublic:\n    int maxSubArray(std::vector<int>& nums) {\n        int maxSum = nums[0], curr = 0;\n        for (int x : nums) {\n            curr = std::max(x, curr + x);\n            maxSum = std::max(maxSum, curr);\n        }\n        return maxSum;\n    }\n};',
              java: 'class Solution {\n    public int maxSubArray(int[] nums) {\n        int maxSum = nums[0], curr = 0;\n        for (int x : nums) {\n            curr = Math.max(x, curr + x);\n            maxSum = Math.max(maxSum, curr);\n        }\n        return maxSum;\n    }\n}',
              javascript: 'function maxSubArray(nums) {\n    let maxSum = nums[0];\n    let curr = 0;\n    for (const x of nums) {\n        curr = Math.max(x, curr + x);\n        maxSum = Math.max(maxSum, curr);\n    }\n    return maxSum;\n}'
            },
            sampleTestCases: [
              { input: '[-2, 1, -3, 4, -1, 2, 1, -5, 4]', expectedOutput: '6' },
              { input: '[1]', expectedOutput: '1' },
              { input: '[5, 4, -1, 7, 8]', expectedOutput: '23' }
            ]
          },
          {
            id: 'p-sort-colors',
            title: 'Sort Colors (Dutch National Flag Algorithm)',
            difficulty: 'Medium',
            category: 'Arrays',
            subCategory: 'Three Pointers',
            summary: 'Sort an array of 0s, 1s, and 2s in-place in a single pass O(N) time and O(1) space.',
            description: 'Given an array nums with n objects colored red, white, or blue, sort them in-place so that objects of the same color are adjacent, with the colors in the order red, white, and blue (represented by 0, 1, and 2).',
            examples: [
              {
                input: 'nums = [2, 0, 2, 1, 1, 0]',
                output: '[0, 0, 1, 1, 2, 2]',
                explanation: 'Sorted in-place.'
              }
            ],
            constraints: ['1 <= nums.length <= 300', 'nums[i] is either 0, 1, or 2'],
            companies: ['Microsoft', 'Amazon', 'Meta', 'Adobe'],
            tags: ['Dutch National Flag', 'Two Pointers', 'In-Place'],
            sheet: ['a2z', 'sde-75', 'top-150'],
            leetcodeUrl: 'https://leetcode.com/problems/sort-colors/',
            defaultStarterCode: {
              python: 'class Solution:\n    def sortColors(self, nums: list[int]) -> None:\n        low, mid, high = 0, 0, len(nums) - 1\n        while mid <= high:\n            if nums[mid] == 0:\n                nums[low], nums[mid] = nums[mid], nums[low]\n                low += 1\n                mid += 1\n            elif nums[mid] == 1:\n                mid += 1\n            else:\n                nums[mid], nums[high] = nums[high], nums[mid]\n                high -= 1',
              cpp: '#include <vector>\n#include <utility>\nclass Solution {\npublic:\n    void sortColors(std::vector<int>& nums) {\n        int low = 0, mid = 0, high = (int)nums.size() - 1;\n        while (mid <= high) {\n            if (nums[mid] == 0) std::swap(nums[low++], nums[mid++]);\n            else if (nums[mid] == 1) mid++;\n            else std::swap(nums[mid], nums[high--]);\n        }\n    }\n};',
              java: 'class Solution {\n    public void sortColors(int[] nums) {\n        int low = 0, mid = 0, high = nums.length - 1;\n        while (mid <= high) {\n            if (nums[mid] == 0) {\n                int t = nums[low]; nums[low] = nums[mid]; nums[mid] = t;\n                low++; mid++;\n            } else if (nums[mid] == 1) {\n                mid++;\n            } else {\n                int t = nums[mid]; nums[mid] = nums[high]; nums[high] = t;\n                high--;\n            }\n        }\n    }\n}',
              javascript: 'function sortColors(nums) {\n    let low = 0, mid = 0, high = nums.length - 1;\n    while (mid <= high) {\n        if (nums[mid] === 0) {\n            [nums[low], nums[mid]] = [nums[mid], nums[low]];\n            low++; mid++;\n        } else if (nums[mid] === 1) {\n            mid++;\n        } else {\n            [nums[mid], nums[high]] = [nums[high], nums[mid]];\n            high--;\n        }\n    }\n}'
            },
            sampleTestCases: [
              { input: '[2, 0, 2, 1, 1, 0]', expectedOutput: '[0, 0, 1, 1, 2, 2]' }
            ]
          },
          {
            id: 'p-3sum',
            title: '3Sum',
            difficulty: 'Medium',
            category: 'Arrays',
            subCategory: 'Two Pointers with Sorting',
            summary: 'Find all unique triplets [nums[i], nums[j], nums[k]] such that i != j != k and nums[i] + nums[j] + nums[k] == 0.',
            description: 'Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0.\nNotice that the solution set must not contain duplicate triplets.',
            examples: [
              {
                input: 'nums = [-1, 0, 1, 2, -1, -4]',
                output: '[[-1, -1, 2], [-1, 0, 1]]',
                explanation: 'Unique triplets adding to 0.'
              }
            ],
            constraints: ['3 <= nums.length <= 3000', '-10^5 <= nums[i] <= 10^5'],
            companies: ['Meta', 'Amazon', 'Google', 'Microsoft', 'Uber'],
            tags: ['Two Pointers', 'Sorting', 'Array'],
            sheet: ['a2z', 'sde-75', 'top-150', 'faang'],
            leetcodeUrl: 'https://leetcode.com/problems/3sum/',
            defaultStarterCode: {
              python: 'class Solution:\n    def threeSum(self, nums: list[int]) -> list[list[int]]:\n        nums.sort()\n        res = []\n        n = len(nums)\n        for i in range(n - 2):\n            if i > 0 and nums[i] == nums[i-1]: continue\n            left, right = i + 1, n - 1\n            while left < right:\n                s = nums[i] + nums[left] + nums[right]\n                if s == 0:\n                    res.append([nums[i], nums[left], nums[right]])\n                    while left < right and nums[left] == nums[left+1]: left += 1\n                    while left < right and nums[right] == nums[right-1]: right -= 1\n                    left += 1\n                    right -= 1\n                elif s < 0:\n                    left += 1\n                else:\n                    right -= 1\n        return res',
              cpp: '#include <vector>\n#include <algorithm>\nclass Solution {\npublic:\n    std::vector<std::vector<int>> threeSum(std::vector<int>& nums) {\n        std::sort(nums.begin(), nums.end());\n        std::vector<std::vector<int>> res;\n        int n = nums.size();\n        for (int i = 0; i < n - 2; i++) {\n            if (i > 0 && nums[i] == nums[i-1]) continue;\n            int l = i + 1, r = n - 1;\n            while (l < r) {\n                int sum = nums[i] + nums[l] + nums[r];\n                if (sum == 0) {\n                    res.push_back({nums[i], nums[l], nums[r]});\n                    while (l < r && nums[l] == nums[l+1]) l++;\n                    while (l < r && nums[r] == nums[r-1]) r--;\n                    l++; r--;\n                } else if (sum < 0) l++;\n                else r--;\n            }\n        }\n        return res;\n    }\n};',
              java: 'import java.util.*;\nclass Solution {\n    public List<List<Integer>> threeSum(int[] nums) {\n        Arrays.sort(nums);\n        List<List<Integer>> res = new ArrayList<>();\n        for (int i = 0; i < nums.length - 2; i++) {\n            if (i > 0 && nums[i] == nums[i - 1]) continue;\n            int l = i + 1, r = nums.length - 1;\n            while (l < r) {\n                int sum = nums[i] + nums[l] + nums[r];\n                if (sum == 0) {\n                    res.add(Arrays.asList(nums[i], nums[l], nums[r]));\n                    while (l < r && nums[l] == nums[l + 1]) l++;\n                    while (l < r && nums[r] == nums[r - 1]) r--;\n                    l++; r--;\n                } else if (sum < 0) l++;\n                else r--;\n            }\n        }\n        return res;\n    }\n}',
              javascript: 'function threeSum(nums) {\n    nums.sort((a, b) => a - b);\n    const res = [];\n    for (let i = 0; i < nums.length - 2; i++) {\n        if (i > 0 && nums[i] === nums[i - 1]) continue;\n        let l = i + 1, r = nums.length - 1;\n        while (l < r) {\n            const sum = nums[i] + nums[l] + nums[r];\n            if (sum === 0) {\n                res.push([nums[i], nums[l], nums[r]]);\n                while (l < r && nums[l] === nums[l + 1]) l++;\n                while (l < r && nums[r] === nums[r - 1]) r--;\n                l++; r--;\n            } else if (sum < 0) l++;\n            else r--;\n        }\n    }\n    return res;\n}'
            },
            sampleTestCases: [
              { input: '[-1, 0, 1, 2, -1, -4]', expectedOutput: '[[-1, -1, 2], [-1, 0, 1]]' }
            ]
          },
          {
            id: 'p-container-with-most-water',
            title: 'Container With Most Water',
            difficulty: 'Medium',
            category: 'Arrays',
            subCategory: 'Two Pointers (Opposite Direction)',
            summary: 'Find two lines that together with the x-axis form a container, such that the container contains the most water.',
            description: 'You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]).\nFind two lines that together with the x-axis form a container, such that the container contains the most water.\nReturn the maximum amount of water a container can store.',
            examples: [
              {
                input: 'height = [1, 8, 6, 2, 5, 4, 8, 3, 7]',
                output: '49',
                explanation: 'The max area is between index 1 and 8: min(8, 7) * (8 - 1) = 7 * 7 = 49.'
              }
            ],
            constraints: ['n == height.length', '2 <= n <= 10^5', '0 <= height[i] <= 10^4'],
            companies: ['Amazon', 'Google', 'Meta', 'Apple', 'Bloomberg'],
            tags: ['Two Pointers', 'Greedy', 'Array'],
            sheet: ['a2z', 'sde-75', 'top-150', 'faang', 'patterns-40'],
            leetcodeUrl: 'https://leetcode.com/problems/container-with-most-water/',
            defaultStarterCode: {
              python: 'class Solution:\n    def maxArea(self, height: list[int]) -> int:\n        left, right = 0, len(height) - 1\n        max_water = 0\n        while left < right:\n            h = min(height[left], height[right])\n            max_water = max(max_water, h * (right - left))\n            if height[left] < height[right]:\n                left += 1\n            else:\n                right -= 1\n        return max_water',
              cpp: '#include <vector>\n#include <algorithm>\nclass Solution {\npublic:\n    int maxArea(std::vector<int>& height) {\n        int left = 0, right = height.size() - 1, maxWater = 0;\n        while (left < right) {\n            int h = std::min(height[left], height[right]);\n            maxWater = std::max(maxWater, h * (right - left));\n            if (height[left] < height[right]) left++;\n            else right--;\n        }\n        return maxWater;\n    }\n};',
              java: 'class Solution {\n    public int maxArea(int[] height) {\n        int left = 0, right = height.length - 1, maxWater = 0;\n        while (left < right) {\n            int h = Math.min(height[left], height[right]);\n            maxWater = Math.max(maxWater, h * (right - left));\n            if (height[left] < height[right]) left++;\n            else right--;\n        }\n        return maxWater;\n    }\n}',
              javascript: 'function maxArea(height) {\n    let left = 0, right = height.length - 1, maxWater = 0;\n    while (left < right) {\n        const h = Math.min(height[left], height[right]);\n        maxWater = Math.max(maxWater, h * (right - left));\n        if (height[left] < height[right]) left++;\n        else right--;\n    }\n    return maxWater;\n}'
            },
            sampleTestCases: [
              { input: '[1, 8, 6, 2, 5, 4, 8, 3, 7]', expectedOutput: '49' },
              { input: '[1, 1]', expectedOutput: '1' }
            ]
          },
          {
            id: 'p-subarray-sum-equals-k',
            title: 'Subarray Sum Equals K',
            difficulty: 'Medium',
            category: 'Arrays',
            subCategory: 'Prefix Sum + Hash Map',
            summary: 'Given an array of integers nums and an integer k, return the total number of subarrays whose sum equals to k.',
            description: 'Given an array of integers nums and an integer k, return the total number of subarrays whose sum equals to k.\nA subarray is a contiguous non-empty sequence of elements within an array. Notice elements can be negative, so standard sliding window fails; prefix sum + hashmap is optimal in O(N).',
            examples: [
              {
                input: 'nums = [1, 1, 1], k = 2',
                output: '2',
                explanation: '[1, 1] at indices 0..1 and 1..2 both sum to 2.'
              },
              {
                input: 'nums = [1, 2, 3], k = 3',
                output: '2',
                explanation: '[1, 2] and [3] sum to 3.'
              }
            ],
            constraints: ['1 <= nums.length <= 2 * 10^4', '-1000 <= nums[i] <= 1000', '-10^7 <= k <= 10^7'],
            companies: ['Meta', 'Amazon', 'Google', 'Microsoft', 'Bloomberg'],
            tags: ['Prefix Sum', 'Hash Map', 'Array'],
            sheet: ['a2z', 'sde-75', 'top-150', 'faang', 'patterns-40'],
            leetcodeUrl: 'https://leetcode.com/problems/subarray-sum-equals-k/',
            defaultStarterCode: {
              python: 'class Solution:\n    def subarraySum(self, nums: list[int], k: int) -> int:\n        from collections import defaultdict\n        counts = defaultdict(int)\n        counts[0] = 1\n        curr_sum = 0\n        res = 0\n        for x in nums:\n            curr_sum += x\n            if (curr_sum - k) in counts:\n                res += counts[curr_sum - k]\n            counts[curr_sum] += 1\n        return res',
              cpp: '#include <vector>\n#include <unordered_map>\nclass Solution {\npublic:\n    int subarraySum(std::vector<int>& nums, int k) {\n        std::unordered_map<int, int> counts;\n        counts[0] = 1;\n        int currSum = 0, res = 0;\n        for (int x : nums) {\n            currSum += x;\n            if (counts.count(currSum - k)) res += counts[currSum - k];\n            counts[currSum]++;\n        }\n        return res;\n    }\n};',
              java: 'import java.util.HashMap;\nclass Solution {\n    public int subarraySum(int[] nums, int k) {\n        HashMap<Integer, Integer> counts = new HashMap<>();\n        counts.put(0, 1);\n        int currSum = 0, res = 0;\n        for (int x : nums) {\n            currSum += x;\n            if (counts.containsKey(currSum - k)) res += counts.get(currSum - k);\n            counts.put(currSum, counts.getOrDefault(currSum, 0) + 1);\n        }\n        return res;\n    }\n}',
              javascript: 'function subarraySum(nums, k) {\n    const counts = new Map();\n    counts.set(0, 1);\n    let currSum = 0, res = 0;\n    for (const x of nums) {\n        currSum += x;\n        if (counts.has(currSum - k)) res += counts.get(currSum - k);\n        counts.set(currSum, (counts.get(currSum) || 0) + 1);\n    }\n    return res;\n}'
            },
            sampleTestCases: [
              { input: 'nums = [1, 1, 1], k = 2', expectedOutput: '2' },
              { input: 'nums = [1, 2, 3], k = 3', expectedOutput: '2' }
            ]
          },
          {
            id: 'p-longest-substring-without-repeating',
            title: 'Longest Substring Without Repeating Characters',
            difficulty: 'Medium',
            category: 'Arrays & Strings',
            subCategory: 'Sliding Window (Variable Size)',
            summary: 'Given a string s, find the length of the longest substring without repeating characters in O(N).',
            description: 'Given a string s, find the length of the longest substring without repeating characters.\nA substring is a contiguous non-empty sequence of characters within a string. Maintain a frequency map or last seen index; shrink window with left pointer whenever a duplicate character enters.',
            examples: [
              {
                input: 's = "abcabcbb"',
                output: '3',
                explanation: 'The answer is "abc", with the length of 3.'
              },
              {
                input: 's = "bbbbb"',
                output: '1',
                explanation: 'The answer is "b", with the length of 1.'
              }
            ],
            constraints: ['0 <= s.length <= 5 * 10^4', 's consists of English letters, digits, symbols and spaces.'],
            companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Apple', 'Bloomberg'],
            tags: ['Sliding Window', 'Hash Map', 'Two Pointers'],
            sheet: ['a2z', 'sde-75', 'top-150', 'faang', 'patterns-40'],
            leetcodeUrl: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/',
            defaultStarterCode: {
              python: 'class Solution:\n    def lengthOfLongestSubstring(self, s: str) -> int:\n        char_map = {}\n        left = 0\n        max_len = 0\n        for right, ch in enumerate(s):\n            if ch in char_map and char_map[ch] >= left:\n                left = char_map[ch] + 1\n            char_map[ch] = right\n            max_len = max(max_len, right - left + 1)\n        return max_len',
              cpp: '#include <string>\n#include <vector>\n#include <algorithm>\nclass Solution {\npublic:\n    int lengthOfLongestSubstring(std::string s) {\n        std::vector<int> last(256, -1);\n        int left = 0, maxLen = 0;\n        for (int right = 0; right < (int)s.size(); right++) {\n            if (last[(unsigned char)s[right]] >= left) {\n                left = last[(unsigned char)s[right]] + 1;\n            }\n            last[(unsigned char)s[right]] = right;\n            maxLen = std::max(maxLen, right - left + 1);\n        }\n        return maxLen;\n    }\n};',
              java: 'import java.util.HashMap;\nclass Solution {\n    public int lengthOfLongestSubstring(String s) {\n        HashMap<Character, Integer> map = new HashMap<>();\n        int left = 0, maxLen = 0;\n        for (int right = 0; right < s.length(); right++) {\n            char c = s.charAt(right);\n            if (map.containsKey(c) && map.get(c) >= left) {\n                left = map.get(c) + 1;\n            }\n            map.put(c, right);\n            maxLen = Math.max(maxLen, right - left + 1);\n        }\n        return maxLen;\n    }\n}',
              javascript: 'function lengthOfLongestSubstring(s) {\n    const map = new Map();\n    let left = 0, maxLen = 0;\n    for (let right = 0; right < s.length; right++) {\n        const c = s[right];\n        if (map.has(c) && map.get(c) >= left) {\n            left = map.get(c) + 1;\n        }\n        map.set(c, right);\n        maxLen = Math.max(maxLen, right - left + 1);\n    }\n    return maxLen;\n}'
            },
            sampleTestCases: [
              { input: 's = "abcabcbb"', expectedOutput: '3' },
              { input: 's = "bbbbb"', expectedOutput: '1' }
            ]
          },
          {
            id: 'p-next-permutation',
            title: 'Next Permutation',
            difficulty: 'Medium',
            category: 'Arrays',
            subCategory: 'Lexicographical Order',
            summary: 'Rearrange numbers into the lexicographically next greater permutation of numbers.',
            description: 'A permutation of an array of integers is an arrangement of its members into a sequence or linear order. Find the next lexicographically greater permutation in O(1) space. If such an arrangement is not possible, rearrange in lowest possible order (sorted in ascending order).',
            examples: [
              {
                input: 'nums = [1, 2, 3]',
                output: '[1, 3, 2]',
                explanation: 'Next permutation of [1, 2, 3] is [1, 3, 2].'
              },
              {
                input: 'nums = [3, 2, 1]',
                output: '[1, 2, 3]',
                explanation: 'Wrap-around to smallest.'
              }
            ],
            constraints: ['1 <= nums.length <= 100', '0 <= nums[i] <= 100'],
            companies: ['Google', 'Meta', 'Amazon', 'Uber'],
            tags: ['Array', 'Two Pointers'],
            sheet: ['a2z', 'sde-75', 'top-150', 'faang'],
            leetcodeUrl: 'https://leetcode.com/problems/next-permutation/',
            defaultStarterCode: {
              python: 'class Solution:\n    def nextPermutation(self, nums: list[int]) -> None:\n        # 1. Find pivot\n        i = len(nums) - 2\n        while i >= 0 and nums[i] >= nums[i + 1]:\n            i -= 1\n        # 2. Find successor & swap\n        if i >= 0:\n            j = len(nums) - 1\n            while nums[j] <= nums[i]:\n                j -= 1\n            nums[i], nums[j] = nums[j], nums[i]\n        # 3. Reverse suffix\n        nums[i + 1:] = reversed(nums[i + 1:])',
              cpp: '#include <vector>\n#include <algorithm>\nclass Solution {\npublic:\n    void nextPermutation(std::vector<int>& nums) {\n        std::next_permutation(nums.begin(), nums.end());\n    }\n};',
              java: 'class Solution {\n    public void nextPermutation(int[] nums) {\n        int i = nums.length - 2;\n        while (i >= 0 && nums[i] >= nums[i + 1]) i--;\n        if (i >= 0) {\n            int j = nums.length - 1;\n            while (nums[j] <= nums[i]) j--;\n            int t = nums[i]; nums[i] = nums[j]; nums[j] = t;\n        }\n        int l = i + 1, r = nums.length - 1;\n        while (l < r) {\n            int t = nums[l]; nums[l] = nums[r]; nums[r] = t;\n            l++; r--;\n        }\n    }\n}',
              javascript: 'function nextPermutation(nums) {\n    let i = nums.length - 2;\n    while (i >= 0 && nums[i] >= nums[i + 1]) i--;\n    if (i >= 0) {\n        let j = nums.length - 1;\n        while (nums[j] <= nums[i]) j--;\n        [nums[i], nums[j]] = [nums[j], nums[i]];\n    }\n    let l = i + 1, r = nums.length - 1;\n    while (l < r) {\n        [nums[l], nums[r]] = [nums[r], nums[l]];\n        l++; r--;\n    }\n}'
            },
            sampleTestCases: [
              { input: '[1, 2, 3]', expectedOutput: '[1, 3, 2]' },
              { input: '[3, 2, 1]', expectedOutput: '[1, 2, 3]' }
            ]
          }
        ]
      },
      {
        id: 'sub-arrays-hard',
        title: '2.3 Hard Array Challenges',
        problems: [
          {
            id: 'p-trapping-rainwater',
            title: 'Trapping Rain Water',
            difficulty: 'Hard',
            category: 'Arrays',
            subCategory: 'Two Pointers & Monotonic Stack',
            summary: 'Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.',
            description: 'Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.',
            examples: [
              {
                input: 'height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]',
                output: '6',
                explanation: 'Elevation map traps 6 units of rain water.'
              }
            ],
            constraints: ['n == height.length', '1 <= n <= 2 * 10^4', '0 <= height[i] <= 10^5'],
            companies: ['Google', 'Amazon', 'Meta', 'Microsoft', 'Goldman Sachs', 'Apple'],
            tags: ['Two Pointers', 'Stack', 'Dynamic Programming'],
            sheet: ['a2z', 'sde-75', 'top-150', 'faang'],
            leetcodeUrl: 'https://leetcode.com/problems/trapping-rain-water/',
            tufArticleUrl: 'https://takeuforward.org/data-structure/trapping-rainwater/',
            defaultStarterCode: {
              python: 'class Solution:\n    def trap(self, height: list[int]) -> int:\n        left, right = 0, len(height) - 1\n        left_max = right_max = 0\n        water = 0\n        while left < right:\n            if height[left] <= height[right]:\n                if height[left] >= left_max:\n                    left_max = height[left]\n                else:\n                    water += left_max - height[left]\n                left += 1\n            else:\n                if height[right] >= right_max:\n                    right_max = height[right]\n                else:\n                    water += right_max - height[right]\n                right -= 1\n        return water',
              cpp: '#include <vector>\n#include <algorithm>\nclass Solution {\npublic:\n    int trap(std::vector<int>& height) {\n        int l = 0, r = height.size() - 1;\n        int lMax = 0, rMax = 0, ans = 0;\n        while (l < r) {\n            if (height[l] <= height[r]) {\n                if (height[l] >= lMax) lMax = height[l];\n                else ans += lMax - height[l];\n                l++;\n            } else {\n                if (height[r] >= rMax) rMax = height[r];\n                else ans += rMax - height[r];\n                r--;\n            }\n        }\n        return ans;\n    }\n};',
              java: 'class Solution {\n    public int trap(int[] height) {\n        int l = 0, r = height.length - 1;\n        int lMax = 0, rMax = 0, ans = 0;\n        while (l < r) {\n            if (height[l] <= height[r]) {\n                if (height[l] >= lMax) lMax = height[l];\n                else ans += lMax - height[l];\n                l++;\n            } else {\n                if (height[r] >= rMax) rMax = height[r];\n                else ans += rMax - height[r];\n                r--;\n            }\n        }\n        return ans;\n    }\n}',
              javascript: 'function trap(height) {\n    let l = 0, r = height.length - 1;\n    let lMax = 0, rMax = 0, ans = 0;\n    while (l < r) {\n        if (height[l] <= height[r]) {\n            if (height[l] >= lMax) lMax = height[l];\n            else ans += lMax - height[l];\n            l++;\n        } else {\n            if (height[r] >= rMax) rMax = height[r];\n            else ans += rMax - height[r];\n            r--;\n        }\n    }\n    return ans;\n}'
            },
            sampleTestCases: [
              { input: '[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]', expectedOutput: '6' },
              { input: '[4, 2, 0, 3, 2, 5]', expectedOutput: '9' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'cat-binary-search',
    number: 3,
    title: 'Step 3: Binary Search',
    tagline: 'Rotated Sorted Array, Search Space, Koko Eating Bananas, Aggressive Cows',
    iconName: 'Search',
    color: 'blue',
    subCategories: [
      {
        id: 'sub-bs-1d',
        title: '3.1 Binary Search on 1D Arrays',
        problems: [
          {
            id: 'p-search-rotated-sorted-array',
            title: 'Search in Rotated Sorted Array',
            difficulty: 'Medium',
            category: 'Binary Search',
            subCategory: 'Rotated Arrays',
            summary: 'Given the array nums after the possible rotation and an integer target, return the index of target if it is in nums, or -1 in O(log N).',
            description: 'There is an integer array nums sorted in ascending order (with distinct values). Prior to being passed to your function, nums is possibly rotated at an unknown pivot index k. Given the array nums and an integer target, return the index of target if it is in nums, or -1.',
            examples: [
              {
                input: 'nums = [4, 5, 6, 7, 0, 1, 2], target = 0',
                output: '4',
                explanation: '0 is found at index 4.'
              }
            ],
            constraints: ['1 <= nums.length <= 5000', '-10^4 <= nums[i], target <= 10^4', 'All values of nums are unique'],
            companies: ['Google', 'Meta', 'Amazon', 'Microsoft', 'Bloomberg'],
            tags: ['Binary Search'],
            sheet: ['a2z', 'sde-75', 'top-150', 'faang'],
            leetcodeUrl: 'https://leetcode.com/problems/search-in-rotated-sorted-array/',
            defaultStarterCode: {
              python: 'class Solution:\n    def search(self, nums: list[int], target: int) -> int:\n        low, high = 0, len(nums) - 1\n        while low <= high:\n            mid = (low + high) // 2\n            if nums[mid] == target: return mid\n            # Left half is sorted\n            if nums[low] <= nums[mid]:\n                if nums[low] <= target < nums[mid]:\n                    high = mid - 1\n                else:\n                    low = mid + 1\n            # Right half is sorted\n            else:\n                if nums[mid] < target <= nums[high]:\n                    low = mid + 1\n                else:\n                    high = mid - 1\n        return -1',
              cpp: '#include <vector>\nclass Solution {\npublic:\n    int search(std::vector<int>& nums, int target) {\n        int low = 0, high = (int)nums.size() - 1;\n        while (low <= high) {\n            int mid = low + (high - low) / 2;\n            if (nums[mid] == target) return mid;\n            if (nums[low] <= nums[mid]) {\n                if (nums[low] <= target && target < nums[mid]) high = mid - 1;\n                else low = mid + 1;\n            } else {\n                if (nums[mid] < target && target <= nums[high]) low = mid + 1;\n                else high = mid - 1;\n            }\n        }\n        return -1;\n    }\n};',
              java: 'class Solution {\n    public int search(int[] nums, int target) {\n        int low = 0, high = nums.length - 1;\n        while (low <= high) {\n            int mid = low + (high - low) / 2;\n            if (nums[mid] == target) return mid;\n            if (nums[low] <= nums[mid]) {\n                if (nums[low] <= target && target < nums[mid]) high = mid - 1;\n                else low = mid + 1;\n            } else {\n                if (nums[mid] < target && target <= nums[high]) low = mid + 1;\n                else high = mid - 1;\n            }\n        }\n        return -1;\n    }\n}',
              javascript: 'function search(nums, target) {\n    let low = 0, high = nums.length - 1;\n    while (low <= high) {\n        const mid = Math.floor((low + high) / 2);\n        if (nums[mid] === target) return mid;\n        if (nums[low] <= nums[mid]) {\n            if (nums[low] <= target && target < nums[mid]) high = mid - 1;\n            else low = mid + 1;\n        } else {\n            if (nums[mid] < target && target <= nums[high]) low = mid + 1;\n            else high = mid - 1;\n        }\n    }\n    return -1;\n}'
            },
            sampleTestCases: [
              { input: 'nums = [4, 5, 6, 7, 0, 1, 2], target = 0', expectedOutput: '4' },
              { input: 'nums = [4, 5, 6, 7, 0, 1, 2], target = 3', expectedOutput: '-1' }
            ]
          }
        ]
      },
      {
        id: 'sub-bs-answer',
        title: '3.2 Binary Search on Answers (Min/Max Problems)',
        problems: [
          {
            id: 'p-koko-eating-bananas',
            title: 'Koko Eating Bananas',
            difficulty: 'Medium',
            category: 'Binary Search',
            subCategory: 'BS on Answer Range',
            summary: 'Find the minimum integer eating speed k such that Koko can eat all the bananas within h hours.',
            description: 'Koko loves to eat bananas. There are n piles of bananas, the ith pile has piles[i] bananas. The guards have gone and will come back in h hours. Koko can decide her bananas-per-hour eating speed of k. Each hour, she chooses some pile and eats k bananas from it. Return the minimum integer k such that she can eat all the bananas within h hours.',
            examples: [
              {
                input: 'piles = [3, 6, 7, 11], h = 8',
                output: '4',
                explanation: 'At speed 4: ceil(3/4)+ceil(6/4)+ceil(7/4)+ceil(11/4) = 1 + 2 + 2 + 3 = 8 hours.'
              }
            ],
            constraints: ['1 <= piles.length <= 10^4', 'piles.length <= h <= 10^9', '1 <= piles[i] <= 10^9'],
            companies: ['Google', 'Airbnb', 'DoorDash', 'Amazon'],
            tags: ['Binary Search on Answer', 'Math'],
            sheet: ['a2z', 'sde-75', 'top-150', 'faang'],
            leetcodeUrl: 'https://leetcode.com/problems/koko-eating-bananas/',
            defaultStarterCode: {
              python: 'class Solution:\n    def minEatingSpeed(self, piles: list[int], h: int) -> int:\n        import math\n        low, high = 1, max(piles)\n        ans = high\n        while low <= high:\n            k = (low + high) // 2\n            total_hours = sum(math.ceil(p / k) for p in piles)\n            if total_hours <= h:\n                ans = k\n                high = k - 1\n            else:\n                low = k + 1\n        return ans',
              cpp: '#include <vector>\n#include <algorithm>\n#include <cmath>\nclass Solution {\npublic:\n    int minEatingSpeed(std::vector<int>& piles, int h) {\n        long long low = 1, high = *std::max_element(piles.begin(), piles.end());\n        long long ans = high;\n        while (low <= high) {\n            long long k = low + (high - low) / 2;\n            long long total = 0;\n            for (int p : piles) total += (p + k - 1) / k;\n            if (total <= h) {\n                ans = k;\n                high = k - 1;\n            } else low = k + 1;\n        }\n        return ans;\n    }\n};',
              java: 'class Solution {\n    public int minEatingSpeed(int[] piles, int h) {\n        int max = 0;\n        for (int p : piles) max = Math.max(max, p);\n        long low = 1, high = max, ans = max;\n        while (low <= high) {\n            long k = low + (high - low) / 2;\n            long hours = 0;\n            for (int p : piles) hours += (p + k - 1) / k;\n            if (hours <= h) {\n                ans = k;\n                high = k - 1;\n            } else low = k + 1;\n        }\n        return (int)ans;\n    }\n}',
              javascript: 'function minEatingSpeed(piles, h) {\n    let low = 1, high = Math.max(...piles);\n    let ans = high;\n    while (low <= high) {\n        const k = Math.floor((low + high) / 2);\n        let hours = 0;\n        for (const p of piles) hours += Math.ceil(p / k);\n        if (hours <= h) {\n            ans = k;\n            high = k - 1;\n        } else {\n            low = k + 1;\n        }\n    }\n    return ans;\n}'
            },
            sampleTestCases: [
              { input: 'piles = [3, 6, 7, 11], h = 8', expectedOutput: '4' },
              { input: 'piles = [30, 11, 23, 4, 20], h = 5', expectedOutput: '30' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'cat-linked-lists',
    number: 4,
    title: 'Step 4: Linked Lists',
    tagline: 'Reverse, Cycle Detection, LRU Cache, Merge K Sorted Lists',
    iconName: 'GitBranch',
    color: 'amber',
    subCategories: [
      {
        id: 'sub-ll-core',
        title: '4.1 Core Operations & Cycles',
        problems: [
          {
            id: 'p-reverse-linked-list',
            title: 'Reverse Linked List',
            difficulty: 'Easy',
            category: 'Linked List',
            subCategory: 'Pointers Manipulation',
            summary: 'Given the head of a singly linked list, reverse the list, and return the reversed list.',
            description: 'Given the head of a singly linked list, reverse the list in-place and return the reversed list. Implement both iteratively and recursively.',
            examples: [
              {
                input: 'head = [1, 2, 3, 4, 5]',
                output: '[5, 4, 3, 2, 1]',
                explanation: 'Reversed node order.'
              }
            ],
            constraints: ['Number of nodes in the list is [0, 5000]', '-5000 <= Node.val <= 5000'],
            companies: ['Amazon', 'Microsoft', 'Apple', 'Meta', 'Google'],
            tags: ['Linked List', 'Recursion'],
            sheet: ['a2z', 'sde-75', 'top-150', 'faang'],
            leetcodeUrl: 'https://leetcode.com/problems/reverse-linked-list/',
            defaultStarterCode: {
              python: '# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\nclass Solution:\n    def reverseList(self, head):\n        prev = None\n        curr = head\n        while curr:\n            nxt = curr.next\n            curr.next = prev\n            prev = curr\n            curr = nxt\n        return prev',
              cpp: 'class Solution {\npublic:\n    ListNode* reverseList(ListNode* head) {\n        ListNode* prev = nullptr;\n        ListNode* curr = head;\n        while (curr) {\n            ListNode* nxt = curr->next;\n            curr->next = prev;\n            prev = curr;\n            curr = nxt;\n        }\n        return prev;\n    }\n};',
              java: 'class Solution {\n    public ListNode reverseList(ListNode head) {\n        ListNode prev = null;\n        ListNode curr = head;\n        while (curr != null) {\n            ListNode nxt = curr.next;\n            curr.next = prev;\n            prev = curr;\n            curr = nxt;\n        }\n        return prev;\n    }\n}',
              javascript: 'function reverseList(head) {\n    let prev = null;\n    let curr = head;\n    while (curr) {\n        const nxt = curr.next;\n        curr.next = prev;\n        prev = curr;\n        curr = nxt;\n    }\n    return prev;\n}'
            },
            sampleTestCases: [
              { input: '[1, 2, 3, 4, 5]', expectedOutput: '[5, 4, 3, 2, 1]' }
            ]
          },
          {
            id: 'p-lru-cache',
            title: 'LRU Cache (Least Recently Used)',
            difficulty: 'Medium',
            category: 'Linked List',
            subCategory: 'Doubly Linked List & Hash Map',
            summary: 'Design a data structure that follows the constraints of a Least Recently Used (LRU) cache with O(1) get and put.',
            description: 'Design a data structure that follows the constraints of a Least Recently Used (LRU) cache.\nImplement the LRUCache class with get(key) and put(key, value) in O(1) average time complexity using a Hash Map and a Doubly Linked List with dummy head and tail.',
            examples: [
              {
                input: 'LRUCache(2); put(1, 1); put(2, 2); get(1); put(3, 3); get(2);',
                output: '[null, null, null, 1, null, -1]',
                explanation: 'Key 2 was evicted because key 1 was accessed and became more recent.'
              }
            ],
            constraints: ['1 <= capacity <= 3000', '0 <= key <= 10^4', '0 <= value <= 10^5', 'At most 2 * 10^5 calls'],
            companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Apple', 'Bloomberg', 'Netflix'],
            tags: ['Hash Map', 'Doubly Linked List', 'Design'],
            sheet: ['a2z', 'sde-75', 'top-150', 'faang'],
            leetcodeUrl: 'https://leetcode.com/problems/lru-cache/',
            defaultStarterCode: {
              python: 'class Node:\n    def __init__(self, key=0, val=0):\n        self.key, self.val = key, val\n        self.prev = self.next = None\n\nclass LRUCache:\n    def __init__(self, capacity: int):\n        self.cap = capacity\n        self.map = {}\n        self.head, self.tail = Node(), Node()\n        self.head.next = self.tail\n        self.tail.prev = self.head\n\n    def get(self, key: int) -> int:\n        if key in self.map:\n            node = self.map[key]\n            self._remove(node)\n            self._insert(node)\n            return node.val\n        return -1\n\n    def put(self, key: int, value: int) -> None:\n        if key in self.map:\n            self._remove(self.map[key])\n        node = Node(key, value)\n        self.map[key] = node\n        self._insert(node)\n        if len(self.map) > self.cap:\n            lru = self.head.next\n            self._remove(lru)\n            del self.map[lru.key]\n\n    def _remove(self, node):\n        node.prev.next = node.next\n        node.next.prev = node.prev\n\n    def _insert(self, node):\n        prev = self.tail.prev\n        prev.next = node\n        node.prev = prev\n        node.next = self.tail\n        self.tail.prev = node',
              cpp: '#include <unordered_map>\n#include <list>\nclass LRUCache {\n    int cap;\n    std::list<std::pair<int, int>> lru;\n    std::unordered_map<int, std::list<std::pair<int, int>>::iterator> map;\npublic:\n    LRUCache(int capacity) : cap(capacity) {}\n    int get(int key) {\n        if (!map.count(key)) return -1;\n        lru.splice(lru.begin(), lru, map[key]);\n        return map[key]->second;\n    }\n    void put(int key, int value) {\n        if (map.count(key)) {\n            lru.splice(lru.begin(), lru, map[key]);\n            map[key]->second = value;\n            return;\n        }\n        if (map.size() == cap) {\n            map.erase(lru.back().first);\n            lru.pop_back();\n        }\n        lru.emplace_front(key, value);\n        map[key] = lru.begin();\n    }\n};',
              java: 'import java.util.*;\nclass LRUCache {\n    private final int capacity;\n    private final LinkedHashMap<Integer, Integer> map;\n    public LRUCache(int capacity) {\n        this.capacity = capacity;\n        this.map = new LinkedHashMap<Integer, Integer>(capacity, 0.75f, true) {\n            protected boolean removeEldestEntry(Map.Entry<Integer, Integer> eldest) {\n                return size() > capacity;\n            }\n        };\n    }\n    public int get(int key) {\n        return map.getOrDefault(key, -1);\n    }\n    public void put(int key, int value) {\n        map.put(key, value);\n    }\n}',
              javascript: 'class LRUCache {\n    constructor(capacity) {\n        this.capacity = capacity;\n        this.map = new Map();\n    }\n    get(key) {\n        if (!this.map.has(key)) return -1;\n        const val = this.map.get(key);\n        this.map.delete(key);\n        this.map.set(key, val);\n        return val;\n    }\n    put(key, value) {\n        if (this.map.has(key)) this.map.delete(key);\n        this.map.set(key, value);\n        if (this.map.size > this.capacity) {\n            const oldestKey = this.map.keys().next().value;\n            this.map.delete(oldestKey);\n        }\n    }\n}'
            },
            sampleTestCases: [
              { input: 'put(1,1), put(2,2), get(1)', expectedOutput: '1' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'cat-trees',
    number: 5,
    title: 'Step 5: Binary Trees & BST',
    tagline: 'Traversals, Diameter, LCA, Max Path Sum, Validate BST, Serialize',
    iconName: 'Network',
    color: 'teal',
    subCategories: [
      {
        id: 'sub-bt-traversals',
        title: '5.1 Traversals & Views',
        problems: [
          {
            id: 'p-binary-tree-level-order',
            title: 'Binary Tree Level Order Traversal (BFS)',
            difficulty: 'Medium',
            category: 'Binary Trees',
            subCategory: 'BFS & Queue',
            summary: 'Given the root of a binary tree, return the level order traversal of its nodes values level-by-level.',
            description: 'Given the root of a binary tree, return the level order traversal of its nodes\' values (i.e., from left to right, level by level) using a standard BFS queue.',
            examples: [
              {
                input: 'root = [3, 9, 20, null, null, 15, 7]',
                output: '[[3], [9, 20], [15, 7]]',
                explanation: 'Root at level 0, its children at level 1, grandchildren at level 2.'
              }
            ],
            constraints: ['The number of nodes in the tree is in the range [0, 2000]', '-1000 <= Node.val <= 1000'],
            companies: ['Amazon', 'Meta', 'Microsoft', 'Google', 'Bloomberg'],
            tags: ['Tree', 'Breadth-First Search'],
            sheet: ['a2z', 'sde-75', 'top-150', 'faang'],
            leetcodeUrl: 'https://leetcode.com/problems/binary-tree-level-order-traversal/',
            defaultStarterCode: {
              python: 'from collections import deque\nclass Solution:\n    def levelOrder(self, root) -> list[list[int]]:\n        if not root: return []\n        q = deque([root])\n        res = []\n        while q:\n            level = []\n            for _ in range(len(q)):\n                node = q.popleft()\n                level.append(node.val)\n                if node.left: q.append(node.left)\n                if node.right: q.append(node.right)\n            res.append(level)\n        return res',
              cpp: '#include <vector>\n#include <queue>\nclass Solution {\npublic:\n    std::vector<std::vector<int>> levelOrder(TreeNode* root) {\n        if (!root) return {};\n        std::vector<std::vector<int>> res;\n        std::queue<TreeNode*> q;\n        q.push(root);\n        while (!q.empty()) {\n            int sz = q.size();\n            std::vector<int> level;\n            for (int i = 0; i < sz; i++) {\n                TreeNode* node = q.front(); q.pop();\n                level.push_back(node->val);\n                if (node->left) q.push(node->left);\n                if (node->right) q.push(node->right);\n            }\n            res.push_back(level);\n        }\n        return res;\n    }\n};',
              java: 'import java.util.*;\nclass Solution {\n    public List<List<Integer>> levelOrder(TreeNode root) {\n        List<List<Integer>> res = new ArrayList<>();\n        if (root == null) return res;\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            int sz = q.size();\n            List<Integer> level = new ArrayList<>();\n            for (int i = 0; i < sz; i++) {\n                TreeNode node = q.poll();\n                level.add(node.val);\n                if (node.left != null) q.add(node.left);\n                if (node.right != null) q.add(node.right);\n            }\n            res.add(level);\n        }\n        return res;\n    }\n}',
              javascript: 'function levelOrder(root) {\n    if (!root) return [];\n    const q = [root];\n    const res = [];\n    while (q.length) {\n        const sz = q.length;\n        const level = [];\n        for (let i = 0; i < sz; i++) {\n            const node = q.shift();\n            level.push(node.val);\n            if (node.left) q.push(node.left);\n            if (node.right) q.push(node.right);\n        }\n        res.push(level);\n    }\n    return res;\n}'
            },
            sampleTestCases: [
              { input: '[3, 9, 20, null, null, 15, 7]', expectedOutput: '[[3], [9, 20], [15, 7]]' }
            ]
          },
          {
            id: 'p-lowest-common-ancestor',
            title: 'Lowest Common Ancestor of a Binary Tree',
            difficulty: 'Medium',
            category: 'Binary Trees',
            subCategory: 'DFS & Tree Properties',
            summary: 'Given a binary tree, find the lowest common ancestor (LCA) of two given nodes p and q.',
            description: 'According to the definition of LCA on Wikipedia: The lowest common ancestor is defined between two nodes p and q as the lowest node in T that has both p and q as descendants (where we allow a node to be a descendant of itself).',
            examples: [
              {
                input: 'root = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], p = 5, q = 1',
                output: '3',
                explanation: 'The LCA of nodes 5 and 1 is 3.'
              }
            ],
            constraints: ['Number of nodes is in range [2, 10^5]', 'All Node.val are unique', 'p != q and both exist in tree'],
            companies: ['Meta', 'Amazon', 'Microsoft', 'Google', 'LinkedIn'],
            tags: ['DFS', 'Tree'],
            sheet: ['a2z', 'sde-75', 'top-150', 'faang'],
            leetcodeUrl: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/',
            defaultStarterCode: {
              python: 'class Solution:\n    def lowestCommonAncestor(self, root, p, q):\n        if not root or root == p or root == q:\n            return root\n        left = self.lowestCommonAncestor(root.left, p, q)\n        right = self.lowestCommonAncestor(root.right, p, q)\n        if left and right:\n            return root\n        return left or right',
              cpp: 'class Solution {\npublic:\n    TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {\n        if (!root || root == p || root == q) return root;\n        TreeNode* left = lowestCommonAncestor(root->left, p, q);\n        TreeNode* right = lowestCommonAncestor(root->right, p, q);\n        if (left && right) return root;\n        return left ? left : right;\n    }\n};',
              java: 'class Solution {\n    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {\n        if (root == null || root == p || root == q) return root;\n        TreeNode left = lowestCommonAncestor(root.left, p, q);\n        TreeNode right = lowestCommonAncestor(root.right, p, q);\n        if (left != null && right != null) return root;\n        return left != null ? left : right;\n    }\n}',
              javascript: 'function lowestCommonAncestor(root, p, q) {\n    if (!root || root === p || root === q) return root;\n    const left = lowestCommonAncestor(root.left, p, q);\n    const right = lowestCommonAncestor(root.right, p, q);\n    if (left && right) return root;\n    return left || right;\n}'
            },
            sampleTestCases: [
              { input: 'p = 5, q = 1 on root [3, 5, 1]', expectedOutput: '3' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'cat-graphs',
    number: 6,
    title: 'Step 6: Graphs',
    tagline: 'BFS, DFS, Dijkstra, Kahn Topological Sort, Disjoint Set Union',
    iconName: 'Share2',
    color: 'purple',
    subCategories: [
      {
        id: 'sub-graph-traversals',
        title: '6.1 Breadth & Depth First Searches',
        problems: [
          {
            id: 'p-number-of-islands',
            title: 'Number of Islands',
            difficulty: 'Medium',
            category: 'Graphs',
            subCategory: 'Matrix BFS/DFS Flood Fill',
            summary: 'Given an m x n 2D binary grid grid which represents a map of 1s (land) and 0s (water), return the number of islands.',
            description: 'An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically. You may assume all four edges of the grid are all surrounded by water.',
            examples: [
              {
                input: 'grid = [["1","1","0"],["1","1","0"],["0","0","1"]]',
                output: '2',
                explanation: 'Top-left land cluster is 1 island, bottom-right single land is the 2nd island.'
              }
            ],
            constraints: ['m == grid.length', 'n == grid[i].length', '1 <= m, n <= 300', 'grid[i][j] is "0" or "1"'],
            companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Bloomberg', 'Uber'],
            tags: ['Depth-First Search', 'Breadth-First Search', 'Union Find'],
            sheet: ['a2z', 'sde-75', 'top-150', 'faang'],
            leetcodeUrl: 'https://leetcode.com/problems/number-of-islands/',
            defaultStarterCode: {
              python: 'class Solution:\n    def numIslands(self, grid: list[list[str]]) -> int:\n        if not grid: return 0\n        rows, cols = len(grid), len(grid[0])\n        count = 0\n        \n        def dfs(r, c):\n            if r < 0 or r >= rows or c < 0 or c >= cols or grid[r][c] != "1":\n                return\n            grid[r][c] = "0" # Sink island in-place\n            dfs(r + 1, c)\n            dfs(r - 1, c)\n            dfs(r, c + 1)\n            dfs(r, c - 1)\n            \n        for r in range(rows):\n            for c in range(cols):\n                if grid[r][c] == "1":\n                    count += 1\n                    dfs(r, c)\n        return count',
              cpp: '#include <vector>\nclass Solution {\n    void dfs(std::vector<std::vector<char>>& grid, int r, int c) {\n        if (r < 0 || r >= (int)grid.size() || c < 0 || c >= (int)grid[0].size() || grid[r][c] != \'1\') return;\n        grid[r][c] = \'0\';\n        dfs(grid, r+1, c); dfs(grid, r-1, c); dfs(grid, r, c+1); dfs(grid, r, c-1);\n    }\npublic:\n    int numIslands(std::vector<std::vector<char>>& grid) {\n        int count = 0;\n        for (int r = 0; r < (int)grid.size(); r++) {\n            for (int c = 0; c < (int)grid[0].size(); c++) {\n                if (grid[r][c] == \'1\') {\n                    count++;\n                    dfs(grid, r, c);\n                }\n            }\n        }\n        return count;\n    }\n};',
              java: 'class Solution {\n    public int numIslands(char[][] grid) {\n        int count = 0;\n        for (int r = 0; r < grid.length; r++) {\n            for (int c = 0; c < grid[0].length; c++) {\n                if (grid[r][c] == \'1\') {\n                    count++;\n                    dfs(grid, r, c);\n                }\n            }\n        }\n        return count;\n    }\n    private void dfs(char[][] grid, int r, int c) {\n        if (r < 0 || r >= grid.length || c < 0 || c >= grid[0].length || grid[r][c] != \'1\') return;\n        grid[r][c] = \'0\';\n        dfs(grid, r + 1, c); dfs(grid, r - 1, c); dfs(grid, r, c + 1); dfs(grid, r, c - 1);\n    }\n}',
              javascript: 'function numIslands(grid) {\n    let count = 0;\n    const rows = grid.length, cols = grid[0].length;\n    function dfs(r, c) {\n        if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] !== "1") return;\n        grid[r][c] = "0";\n        dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1);\n    }\n    for (let r = 0; r < rows; r++) {\n        for (let c = 0; c < cols; c++) {\n            if (grid[r][c] === "1") {\n                count++;\n                dfs(r, c);\n            }\n        }\n    }\n    return count;\n}'
            },
            sampleTestCases: [
              { input: '[["1","1","0"],["1","1","0"],["0","0","1"]]', expectedOutput: '2' }
            ]
          },
          {
            id: 'p-course-schedule',
            title: 'Course Schedule (Cycle Detection & Topo Sort)',
            difficulty: 'Medium',
            category: 'Graphs',
            subCategory: 'Topological Sort / Kahn',
            summary: 'Determine if it is possible to finish all courses given prerequisite pairs without circular dependencies.',
            description: 'There are a total of numCourses courses you have to take, labeled from 0 to numCourses - 1. You are given an array prerequisites where prerequisites[i] = [a_i, b_i] indicates that you must take course b_i first if you want to take course a_i. Return true if you can finish all courses. Otherwise, return false.',
            examples: [
              {
                input: 'numCourses = 2, prerequisites = [[1, 0]]',
                output: 'true',
                explanation: 'To take course 1 you should take course 0 first. So it is possible.'
              },
              {
                input: 'numCourses = 2, prerequisites = [[1, 0], [0, 1]]',
                output: 'false',
                explanation: 'Cycle detected: 0 -> 1 and 1 -> 0.'
              }
            ],
            constraints: ['1 <= numCourses <= 2000', '0 <= prerequisites.length <= 5000'],
            companies: ['Google', 'Meta', 'Amazon', 'Microsoft', 'Uber'],
            tags: ['Graph', 'Topological Sort', 'BFS'],
            sheet: ['a2z', 'sde-75', 'top-150', 'faang'],
            leetcodeUrl: 'https://leetcode.com/problems/course-schedule/',
            defaultStarterCode: {
              python: 'from collections import deque\nclass Solution:\n    def canFinish(self, numCourses: int, prerequisites: list[list[int]]) -> bool:\n        adj = [[] for _ in range(numCourses)]\n        in_degree = [0] * numCourses\n        for dest, src in prerequisites:\n            adj[src].append(dest)\n            in_degree[dest] += 1\n        q = deque([i for i in range(numCourses) if in_degree[i] == 0])\n        visited_count = 0\n        while q:\n            node = q.popleft()\n            visited_count += 1\n            for neighbor in adj[node]:\n                in_degree[neighbor] -= 1\n                if in_degree[neighbor] == 0:\n                    q.append(neighbor)\n        return visited_count == numCourses',
              cpp: '#include <vector>\n#include <queue>\nclass Solution {\npublic:\n    bool canFinish(int numCourses, std::vector<std::vector<int>>& prerequisites) {\n        std::vector<std::vector<int>> adj(numCourses);\n        std::vector<int> inDegree(numCourses, 0);\n        for (auto& p : prerequisites) {\n            adj[p[1]].push_back(p[0]);\n            inDegree[p[0]]++;\n        }\n        std::queue<int> q;\n        for (int i = 0; i < numCourses; i++) if (inDegree[i] == 0) q.push(i);\n        int visited = 0;\n        while (!q.empty()) {\n            int node = q.front(); q.pop();\n            visited++;\n            for (int nxt : adj[node]) {\n                if (--inDegree[nxt] == 0) q.push(nxt);\n            }\n        }\n        return visited == numCourses;\n    }\n};',
              java: 'import java.util.*;\nclass Solution {\n    public boolean canFinish(int numCourses, int[][] prerequisites) {\n        List<List<Integer>> adj = new ArrayList<>();\n        for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>());\n        int[] inDegree = new int[numCourses];\n        for (int[] p : prerequisites) {\n            adj.get(p[1]).add(p[0]);\n            inDegree[p[0]]++;\n        }\n        Queue<Integer> q = new LinkedList<>();\n        for (int i = 0; i < numCourses; i++) if (inDegree[i] == 0) q.add(i);\n        int visited = 0;\n        while (!q.isEmpty()) {\n            int node = q.poll();\n            visited++;\n            for (int nxt : adj.get(node)) {\n                if (--inDegree[nxt] == 0) q.add(nxt);\n            }\n        }\n        return visited == numCourses;\n    }\n}',
              javascript: 'function canFinish(numCourses, prerequisites) {\n    const adj = Array.from({ length: numCourses }, () => []);\n    const inDegree = new Array(numCourses).fill(0);\n    for (const [dest, src] of prerequisites) {\n        adj[src].push(dest);\n        inDegree[dest]++;\n    }\n    const q = [];\n    for (let i = 0; i < numCourses; i++) if (inDegree[i] === 0) q.push(i);\n    let visited = 0;\n    while (q.length) {\n        const node = q.shift();\n        visited++;\n        for (const nxt of adj[node]) {\n            inDegree[nxt]--;\n            if (inDegree[nxt] === 0) q.push(nxt);\n        }\n    }\n    return visited === numCourses;\n}'
            },
            sampleTestCases: [
              { input: 'numCourses = 2, prerequisites = [[1, 0]]', expectedOutput: 'true' },
              { input: 'numCourses = 2, prerequisites = [[1, 0], [0, 1]]', expectedOutput: 'false' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'cat-dp',
    number: 7,
    title: 'Step 7: Dynamic Programming',
    tagline: '1D DP, Grid DP, 0/1 Knapsack, Longest Common Subsequence, LIS',
    iconName: 'Cpu',
    color: 'rose',
    subCategories: [
      {
        id: 'sub-dp-1d',
        title: '7.1 1D Dynamic Programming',
        problems: [
          {
            id: 'p-climbing-stairs',
            title: 'Climbing Stairs',
            difficulty: 'Easy',
            category: 'Dynamic Programming',
            subCategory: 'Fibonacci State Pattern',
            summary: 'You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. How many distinct ways can you climb to the top?',
            description: 'You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?',
            examples: [
              {
                input: 'n = 3',
                output: '3',
                explanation: '1. 1+1+1 step, 2. 1+2 steps, 3. 2+1 steps.'
              }
            ],
            constraints: ['1 <= n <= 45'],
            companies: ['Amazon', 'Google', 'Apple', 'Meta'],
            tags: ['Dynamic Programming', 'Math'],
            sheet: ['a2z', 'sde-75', 'top-150'],
            leetcodeUrl: 'https://leetcode.com/problems/climbing-stairs/',
            defaultStarterCode: {
              python: 'class Solution:\n    def climbStairs(self, n: int) -> int:\n        if n <= 2: return n\n        prev2, prev1 = 1, 2\n        for _ in range(3, n + 1):\n            curr = prev1 + prev2\n            prev2, prev1 = prev1, curr\n        return prev1',
              cpp: 'class Solution {\npublic:\n    int climbStairs(int n) {\n        if (n <= 2) return n;\n        int prev2 = 1, prev1 = 2;\n        for (int i = 3; i <= n; i++) {\n            int curr = prev1 + prev2;\n            prev2 = prev1;\n            prev1 = curr;\n        }\n        return prev1;\n    }\n};',
              java: 'class Solution {\n    public int climbStairs(int n) {\n        if (n <= 2) return n;\n        int prev2 = 1, prev1 = 2;\n        for (int i = 3; i <= n; i++) {\n            int curr = prev1 + prev2;\n            prev2 = prev1;\n            prev1 = curr;\n        }\n        return prev1;\n    }\n}',
              javascript: 'function climbStairs(n) {\n    if (n <= 2) return n;\n    let prev2 = 1, prev1 = 2;\n    for (let i = 3; i <= n; i++) {\n        const curr = prev1 + prev2;\n        prev2 = prev1;\n        prev1 = curr;\n    }\n    return prev1;\n}'
            },
            sampleTestCases: [
              { input: '2', expectedOutput: '2' },
              { input: '3', expectedOutput: '3' }
            ]
          },
          {
            id: 'p-coin-change',
            title: 'Coin Change (Unbounded Knapsack)',
            difficulty: 'Medium',
            category: 'Dynamic Programming',
            subCategory: 'Minimization DP',
            summary: 'Return the fewest number of coins that you need to make up that amount, or -1 if impossible.',
            description: 'You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money. Return the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return -1. You may assume you have an infinite number of each kind of coin.',
            examples: [
              {
                input: 'coins = [1, 2, 5], amount = 11',
                output: '3',
                explanation: '11 = 5 + 5 + 1 (3 coins total).'
              }
            ],
            constraints: ['1 <= coins.length <= 12', '1 <= coins[i] <= 2^31 - 1', '0 <= amount <= 10^4'],
            companies: ['Amazon', 'Google', 'Microsoft', 'Bloomberg', 'Apple'],
            tags: ['Dynamic Programming', 'Knapsack'],
            sheet: ['a2z', 'sde-75', 'top-150', 'faang'],
            leetcodeUrl: 'https://leetcode.com/problems/coin-change/',
            defaultStarterCode: {
              python: 'class Solution:\n    def coinChange(self, coins: list[int], amount: int) -> int:\n        dp = [float("inf")] * (amount + 1)\n        dp[0] = 0\n        for c in coins:\n            for a in range(c, amount + 1):\n                dp[a] = min(dp[a], dp[a - c] + 1)\n        return dp[amount] if dp[amount] != float("inf") else -1',
              cpp: '#include <vector>\n#include <algorithm>\nclass Solution {\npublic:\n    int coinChange(std::vector<int>& coins, int amount) {\n        std::vector<int> dp(amount + 1, amount + 1);\n        dp[0] = 0;\n        for (int c : coins) {\n            for (int a = c; a <= amount; a++) {\n                dp[a] = std::min(dp[a], dp[a - c] + 1);\n            }\n        }\n        return dp[amount] > amount ? -1 : dp[amount];\n    }\n};',
              java: 'import java.util.Arrays;\nclass Solution {\n    public int coinChange(int[] coins, int amount) {\n        int[] dp = new int[amount + 1];\n        Arrays.fill(dp, amount + 1);\n        dp[0] = 0;\n        for (int c : coins) {\n            for (int a = c; a <= amount; a++) {\n                dp[a] = Math.min(dp[a], dp[a - c] + 1);\n            }\n        }\n        return dp[amount] > amount ? -1 : dp[amount];\n    }\n}',
              javascript: 'function coinChange(coins, amount) {\n    const dp = new Array(amount + 1).fill(Infinity);\n    dp[0] = 0;\n    for (const c of coins) {\n        for (let a = c; a <= amount; a++) {\n            dp[a] = Math.min(dp[a], dp[a - c] + 1);\n        }\n    }\n    return dp[amount] === Infinity ? -1 : dp[amount];\n}'
            },
            sampleTestCases: [
              { input: 'coins = [1, 2, 5], amount = 11', expectedOutput: '3' },
              { input: 'coins = [2], amount = 3', expectedOutput: '-1' }
            ]
          },
          {
            id: 'p-longest-increasing-subsequence',
            title: 'Longest Increasing Subsequence (LIS)',
            difficulty: 'Medium',
            category: 'Dynamic Programming',
            subCategory: 'DP & Binary Search Patience Sorting',
            summary: 'Given an integer array nums, return the length of the longest strictly increasing subsequence in O(N log N).',
            description: 'Given an integer array nums, return the length of the longest strictly increasing subsequence.\nA subsequence is an array that can be derived from another array by deleting some or no elements without changing the order of the remaining elements. Can you solve it in O(N log N) using patience sorting / binary search?',
            examples: [
              {
                input: 'nums = [10, 9, 2, 5, 3, 7, 101, 18]',
                output: '4',
                explanation: 'The longest increasing subsequence is [2, 3, 7, 101], therefore the length is 4.'
              }
            ],
            constraints: ['1 <= nums.length <= 2500', '-10^4 <= nums[i] <= 10^4'],
            companies: ['Google', 'Meta', 'Amazon', 'Microsoft'],
            tags: ['Dynamic Programming', 'Binary Search'],
            sheet: ['a2z', 'sde-75', 'top-150', 'faang'],
            leetcodeUrl: 'https://leetcode.com/problems/longest-increasing-subsequence/',
            defaultStarterCode: {
              python: 'import bisect\nclass Solution:\n    def lengthOfLIS(self, nums: list[int]) -> int:\n        tails = []\n        for x in nums:\n            idx = bisect.bisect_left(tails, x)\n            if idx == len(tails):\n                tails.append(x)\n            else:\n                tails[idx] = x\n        return len(tails)',
              cpp: '#include <vector>\n#include <algorithm>\nclass Solution {\npublic:\n    int lengthOfLIS(std::vector<int>& nums) {\n        std::vector<int> tails;\n        for (int x : nums) {\n            auto it = std::lower_bound(tails.begin(), tails.end(), x);\n            if (it == tails.end()) tails.push_back(x);\n            else *it = x;\n        }\n        return tails.size();\n    }\n};',
              java: 'import java.util.*;\nclass Solution {\n    public int lengthOfLIS(int[] nums) {\n        List<Integer> tails = new ArrayList<>();\n        for (int x : nums) {\n            int idx = Collections.binarySearch(tails, x);\n            if (idx < 0) idx = -(idx + 1);\n            if (idx == tails.size()) tails.add(x);\n            else tails.set(idx, x);\n        }\n        return tails.size();\n    }\n}',
              javascript: 'function lengthOfLIS(nums) {\n    const tails = [];\n    for (const x of nums) {\n        let l = 0, r = tails.length;\n        while (l < r) {\n            const mid = Math.floor((l + r) / 2);\n            if (tails[mid] < x) l = mid + 1;\n            else r = mid;\n        }\n        if (l === tails.length) tails.push(x);\n        else tails[l] = x;\n    }\n    return tails.length;\n}'
            },
            sampleTestCases: [
              { input: '[10, 9, 2, 5, 3, 7, 101, 18]', expectedOutput: '4' }
            ]
          }
        ]
      }
    ]
  }
];

// Helper to get flat problem list
export const ALL_PROBLEMS = ROADMAP_CATEGORIES.flatMap(cat =>
  cat.subCategories.flatMap(sub => sub.problems)
);
