import type { DayPlan } from "@/types";

export const placementPlan: DayPlan[] = [
    {
      "day": 1,
      "aptitude": {
        "topic": "Percentages",
        "description": "Learn percentage calculations, increase/decrease, conversions.",
        "resources": [
          {"title": "IndiaBix Percentages", "link": "https://www.indiabix.com/aptitude/percentages/"},
          {"title": "PrepInsta Percentages", "link": "https://prepinsta.com/aptitude/percentages/"}
        ]
      },
      "dsa": {
        "problems": [
          {"title": "Maximum Subarray", "leetcode": "https://leetcode.com/problems/maximum-subarray/", "solution": "https://www.youtube.com/watch?v=2MmGzdiKR9Y"},
          {"title": "Best Time to Buy and Sell Stock", "leetcode": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/", "solution": "https://www.youtube.com/watch?v=1pkOgXD63yU"},
          {"title": "Reverse Array", "leetcode": "https://leetcode.com/problems/reverse-string/", "solution": "https://www.geeksforgeeks.org/write-a-program-to-reverse-an-array-or-string/"}
        ]
      },
      "mern": {
        "id": "mern-1",
        "task": "JavaScript basics: variables, loops, functions, arrays",
        "resources": [
          {"title": "FreeCodeCamp JS Full Course", "link": "https://www.youtube.com/watch?v=PkZNo7MFNFg"},
          {"title": "Namaste JavaScript", "link": "https://www.youtube.com/watch?v=pN6jk0uUrD8"}
        ]
      }
    },
    {
      "day": 2,
      "aptitude": {
        "topic": "Ratios & Proportions",
        "description": "Solve problems using ratios, proportion formulas.",
        "resources": [
          {"title": "IndiaBix Ratios", "link": "https://www.indiabix.com/aptitude/ratios-and-proportion/"},
          {"title": "PrepInsta Ratios", "link": "https://prepinsta.com/aptitude/ratios-and-proportion/"}
        ]
      },
      "dsa": {
        "problems": [
          {"title": "Two Sum", "leetcode": "https://leetcode.com/problems/two-sum/", "solution": "https://www.youtube.com/watch?v=KLlXCFG5TnA"},
          {"title": "3Sum", "leetcode": "https://leetcode.com/problems/3sum/", "solution": "https://www.youtube.com/watch?v=09T9ly1hgzs"},
          {"title": "Valid Palindrome", "leetcode": "https://leetcode.com/problems/valid-palindrome/", "solution": "https://www.youtube.com/watch?v=8f1t6Sg1a7Y"}
        ]
      },
      "mern": {
        "id": "mern-2",
        "task": "JavaScript: DOM manipulation mini project",
        "resources": [
          {"title": "FreeCodeCamp DOM Tutorial", "link": "https://www.youtube.com/watch?v=0ik6X4DJKCc"},
          {"title": "JavaScript DOM Manipulation Guide", "link": "https://www.geeksforgeeks.org/dom-in-javascript/"}
        ]
      }
    },
    {
      "day": 3,
      "aptitude": {
        "topic": "Profit and Loss",
        "description": "Master concepts of cost price, selling price, profit, and loss.",
        "resources": [
          {"title": "IndiaBix Profit and Loss", "link": "https://www.indiabix.com/aptitude/profit-and-loss/"},
          {"title": "PrepInsta Profit and Loss", "link": "https://prepinsta.com/aptitude/profit-and-loss/"}
        ]
      },
      "dsa": {
        "problems": [
          {"title": "Contains Duplicate", "leetcode": "https://leetcode.com/problems/contains-duplicate/", "solution": "https://www.youtube.com/watch?v=3OamzN90kPg"},
          {"title": "Product of Array Except Self", "leetcode": "https://leetcode.com/problems/product-of-array-except-self/", "solution": "https://www.youtube.com/watch?v=bNvIQI2wAjk"},
          {"title": "Valid Anagram", "leetcode": "https://leetcode.com/problems/valid-anagram/", "solution": "https://www.youtube.com/watch?v=9UtInBqnCgA"}
        ]
      },
      "mern": {
        "id": "mern-3",
        "task": "React Basics: Components, Props, State",
        "resources": [
          {"title": "React Official Tutorial", "link": "https://react.dev/learn"},
          {"title": "Codevolution React Tutorial", "link": "https://www.youtube.com/watch?v=QFaFIcGhPoM&list=PLC3y8-rFHvwgg3vaYJgHGnModB54rxOk3"}
        ]
      }
    }
];

// Fill up to 60 days with placeholder data
for (let i = 4; i <= 60; i++) {
  placementPlan.push({
    day: i,
    aptitude: {
      topic: `Aptitude Topic Day ${i}`,
      description: `Placeholder description for day ${i} aptitude.`,
      resources: [{ title: 'Placeholder Resource', link: '#' }],
    },
    dsa: {
      problems: [
        { title: `DSA Problem ${i}-1`, leetcode: '#', solution: '#' },
        { title: `DSA Problem ${i}-2`, leetcode: '#', solution: '#' },
        { title: `DSA Problem ${i}-3`, leetcode: '#', solution: '#' },
      ],
    },
    mern: {
      id: `mern-${i}`,
      task: `MERN Task Day ${i}`,
      resources: [{ title: 'Placeholder Resource', link: '#' }],
    },
  });
}
