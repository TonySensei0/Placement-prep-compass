'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { Share2, BrainCircuit, Component, PlusCircle, MinusCircle } from 'lucide-react';

const mindMapsData = [
  {
    title: 'MERN Stack Ecosystem',
    icon: <Component className="h-8 w-8 text-blue-400" />,
    description: 'Understanding the synergy between MongoDB, Express, React, and Node.js.',
    mapData: {
      name: 'MERN Full Stack Developer',
      children: [
        { 
          name: 'Basics', 
          children: [
            { name: 'HTML' }, 
            { name: 'CSS' },
            { name: 'JavaScript' },
            { name: 'TypeScript' }
          ] 
        },
        { 
          name: 'Back End', 
          children: [
            { name: 'Node.js with Express' },
            { name: 'MongoDB' },
            { name: 'Mongoose' }
          ] 
        },
        { 
          name: 'Front End', 
          children: [
            { name: 'Frontend Intermediate', children: [{name: 'JavaScript'}, {name: 'DOM Manipulation'}, {name: 'Tailwind'}] },
            { name: 'React', children: [{name: 'React Complete Course'}, {name: 'React in TypeScript'}, {name: 'Redux'}] },
          ] 
        },
        {
          name: 'Advanced',
          children: [
            { name: 'Next.js' }
          ]
        },
        {
          name: 'Most Asked Interview Questions',
          children: [
            { name: 'Async behaviour' },
            { name: 'Normal vs Arrow functions' },
            { name: 'Promises' },
            { name: 'async/await' },
            { name: 'Callback function' },
            { name: 'Closure' },
            { name: 'Array methods' },
            { name: 'Currying' },
            { name: 'Composition' },
            { name: 'JavaScript code run' },
            { name: 'Debouncing and throttling' },
            { name: 'Prototypal inheritance' },
            { name: 'Tricky JS questions' },
            { name: 'React questions' }
          ]
        },
        {
          name: 'MERN Practice Project'
        }
      ]
    }
  },
  {
    title: 'Data Structures & Algorithms',
    icon: <Share2 className="h-8 w-8 text-green-400" />,
    description: 'Visualizing how data is organized, managed, and stored for efficient problem-solving.',
    mapData: {
      name: 'DSA',
      children: [
        {
          name: 'Arrays & Hashing',
          children: [
            { name: 'Two Sum' },
            { name: 'Contains Duplicate' },
            { name: 'Valid Anagram' },
            { name: 'Group Anagrams' },
            { name: 'Top K Frequent Elements' },
            { name: 'Product of Array Except Self' },
          ],
        },
        {
          name: 'Two Pointers',
          children: [
            { name: 'Valid Palindrome' },
            { name: '3Sum' },
            { name: 'Container With Most Water' },
          ],
        },
        {
          name: 'Sliding Window',
          children: [
            { name: 'Best Time to Buy and Sell Stock' },
            { name: 'Longest Substring Without Repeating Characters' },
            { name: 'Minimum Window Substring' },
          ],
        },
        {
          name: 'Stack',
          children: [
            { name: 'Valid Parentheses' },
            { name: 'Min Stack' },
            { name: 'Daily Temperatures' },
          ],
        },
        {
          name: 'Binary Search',
          children: [
            { name: 'Search Rotated Sorted Array' },
            { name: 'Find Minimum in Rotated Sorted Array' },
            { name: 'Time Based Key-Value Store' },
          ],
        },
        {
          name: 'Linked List',
          children: [
            { name: 'Reverse Linked List' },
            { name: 'Merge Two Sorted Lists' },
            { name: 'Linked List Cycle' },
            { name: 'Remove Nth Node From End of List' },
          ],
        },
        {
          name: 'Trees',
          children: [
            { name: 'Invert Binary Tree' },
            { name: 'Maximum Depth of Binary Tree' },
            { name: 'Same Tree' },
            { name: 'Subtree of Another Tree' },
            { name: 'Lowest Common Ancestor of a BST' },
            { name: 'Binary Tree Level Order Traversal' },
            { name: 'Validate Binary Search Tree' },
            { name: 'Kth Smallest Element in a BST' },
          ],
        },
        {
          name: 'Graphs',
          children: [
            { name: 'Number of Islands' },
            { name: 'Clone Graph' },
            { name: 'Course Schedule' },
            { name: 'Pacific Atlantic Water Flow' },
          ],
        },
        {
          name: 'Dynamic Programming',
          children: [
            { name: 'Climbing Stairs' },
            { name: 'Coin Change' },
            { name: 'Longest Increasing Subsequence' },
            { name: 'House Robber' },
            { name: 'Word Break' },
          ],
        },
      ],
    },
  },
  {
    title: 'Aptitude & Reasoning',
    icon: <BrainCircuit className="h-8 w-8 text-purple-400" />,
    description: 'Connecting the dots between quantitative, logical, and verbal skills.',
    mapData: {
      name: 'Aptitude',
      children: [
        { 
          name: 'Quantitative', 
          children: [
            { name: 'Number System' }, 
            { name: 'Percentages' }, 
            { name: 'Profit & Loss' },
            { name: 'Ratio & Proportion' },
            { name: 'Time, Speed & Distance' },
            { name: 'Time & Work' },
            { name: 'Averages' },
            { name: 'Mixtures & Alligations' },
            { name: 'Permutations & Combinations' },
            { name: 'Probability' }
          ] 
        },
        { 
          name: 'Logical Reasoning', 
          children: [
            { name: 'Series & Patterns' }, 
            { name: 'Blood Relations' }, 
            { name: 'Coding-Decoding' },
            { name: 'Seating Arrangement' },
            { name: 'Puzzles' },
            { name: 'Syllogism' },
            { name: 'Direction Sense' },
            { name: 'Data Sufficiency' }
          ] 
        },
        { 
          name: 'Verbal Ability', 
          children: [
            { name: 'Reading Comprehension' },
            { name: 'Sentence Completion' },
            { name: 'Synonyms & Antonyms' },
            { name: 'Grammar' }
          ]
        },
        { 
          name: 'Data Interpretation', 
          children: [
            { name: 'Tables' },
            { name: 'Bar Graphs' },
            { name: 'Pie Charts' },
            { name: 'Line Graphs' },
          ]
        }
      ]
    }
  }
];

const Node = ({ node, level = 0 }: { node: any, level?: number }) => {
  const [isOpen, setIsOpen] = useState(level < 1);
  const hasChildren = node.children && node.children.length > 0;

  const toggleOpen = () => {
    if (hasChildren) {
      setIsOpen(!isOpen);
    }
  };

  const nodeVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        delay: level * 0.05,
      },
    },
    exit: { opacity: 0, y: 10, transition: { duration: 0.2 } },
  };

  const isCenter = level === 0;

  return (
    <motion.div
      variants={nodeVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className={`relative flex flex-col items-center gap-2 ${isCenter ? '' : 'ml-8'}`}
    >
      <div
        onClick={toggleOpen}
        className={`flex items-center gap-2 p-2 px-4 rounded-lg cursor-pointer transition-colors duration-200
        ${isCenter
            ? 'bg-primary/10 border-2 border-primary/20 text-primary text-lg font-bold shadow-lg'
            : `bg-card border text-card-foreground font-medium shadow-sm hover:bg-accent`
        }`}
      >
        {node.name}
        {hasChildren && (
          <span className="ml-2">
            {isOpen ? <MinusCircle size={16} /> : <PlusCircle size={16} />}
          </span>
        )}
      </div>

      <AnimatePresence>
        {isOpen && hasChildren && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="relative flex flex-col items-start gap-4 pl-8 border-l-2 border-dashed border-border"
          >
            {node.children.map((child: any, index: number) => (
              <Node key={child.name + index} node={child} level={level + 1} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};


export default function MindMapsPage() {
  return (
    <div className="container mx-auto py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Concept Mind Maps</h1>
        <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
          Visualize the connections between key topics and build a stronger mental model of each domain. Click on a node to expand or collapse it.
        </p>
      </motion.div>

      <div className="space-y-20">
        {mindMapsData.map((map) => (
          <motion.div
            key={map.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            className="p-6 md:p-8 border rounded-xl bg-card/50 shadow-xl"
          >
            <div
              className="flex flex-col items-center text-center mb-10"
            >
              <div className="mb-4">{map.icon}</div>
              <h2 className="text-2xl md:text-3xl font-bold">{map.title}</h2>
              <p className="text-muted-foreground mt-2">{map.description}</p>
            </div >
            <div className="flex justify-center">
              <Node node={map.mapData} />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

    