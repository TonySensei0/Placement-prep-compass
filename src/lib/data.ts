import type { DayPlan } from "@/types";

export const placementPlan: DayPlan[] = [
  {
    day: 1,
    aptitude: { id: 'apt-1', topic: 'Number System - Basic Concepts', link: 'https://www.indiabix.com/aptitude/numbers/' },
    dsa: [
      { id: 'dsa-1-1', text: 'Two Sum', link: 'https://leetcode.com/problems/two-sum/' },
      { id: 'dsa-1-2', text: 'Valid Parentheses', link: 'https://leetcode.com/problems/valid-parentheses/' },
      { id: 'dsa-1-3', text: 'Merge Two Sorted Lists', link: 'https://leetcode.com/problems/merge-two-sorted-lists/' },
    ],
    mern: [
      { id: 'mern-1-1', text: 'JS Basics: Variables & Data Types', link: 'https://www.youtube.com/watch?v=hdI2bqOjy3c' },
      { id: 'mern-1-2', text: 'Setup Node.js environment', link: 'https://nodejs.org/en/download/package-manager' }
    ],
    timeSlot: 'Morning: Aptitude, Afternoon: DSA, Evening: MERN'
  },
  {
    day: 2,
    aptitude: { id: 'apt-2', topic: 'Percentages', link: 'https://www.indiabix.com/aptitude/percentage/' },
    dsa: [
      { id: 'dsa-2-1', text: 'Best Time to Buy and Sell Stock', link: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/' },
      { id: 'dsa-2-2', text: 'Valid Palindrome', link: 'https://leetcode.com/problems/valid-palindrome/' },
      { id: 'dsa-2-3', text: 'Invert Binary Tree', link: 'https://leetcode.com/problems/invert-binary-tree/' },
    ],
    mern: [
      { id: 'mern-2-1', text: 'JS Basics: Operators & Conditionals', link: 'https://www.youtube.com/watch?v=s9wW2Ppj2wQ' },
      { id: 'mern-2-2', text: 'Create a simple Express server', link: 'https://expressjs.com/en/starter/hello-world.html' }
    ],
    timeSlot: 'Morning: DSA, Afternoon: MERN, Evening: Aptitude'
  },
  {
    day: 3,
    aptitude: { id: 'apt-3', topic: 'Profit and Loss', link: 'https://www.indiabix.com/aptitude/profit-and-loss/' },
    dsa: [
        { id: 'dsa-3-1', text: 'Valid Anagram', link: 'https://leetcode.com/problems/valid-anagram/' },
        { id: 'dsa-3-2', text: 'Binary Search', link: 'https://leetcode.com/problems/binary-search/' },
        { id: 'dsa-3-3', text: 'Flood Fill', link: 'https://leetcode.com/problems/flood-fill/' },
    ],
    mern: [
        { id: 'mern-3-1', text: 'JS Basics: Functions & Scope', link: 'https://www.youtube.com/watch?v=gigtS_5KOo0' },
        { id: 'mern-3-2', text: 'Intro to React: JSX & Components', link: 'https://react.dev/learn' }
    ],
    timeSlot: 'Morning: MERN, Afternoon: Aptitude, Evening: DSA'
  },
  // Add more days up to 60 as needed...
];

// Fill up to 60 days with placeholder data
for (let i = 4; i <= 60; i++) {
  placementPlan.push({
    day: i,
    aptitude: { id: `apt-${i}`, topic: `Aptitude Topic Day ${i}`, link: '#' },
    dsa: [
      { id: `dsa-${i}-1`, text: `DSA Problem ${i}-1`, link: '#' },
      { id: `dsa-${i}-2`, text: `DSA Problem ${i}-2`, link: '#' },
      { id: `dsa-${i}-3`, text: `DSA Problem ${i}-3`, link: '#' },
    ],
    mern: [
      { id: `mern-${i}-1`, text: `MERN Task ${i}-1`, link: '#' },
    ],
    timeSlot: 'Complete tasks as per your schedule.'
  });
}
