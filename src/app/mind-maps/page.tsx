
'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { Share2, BrainCircuit, Component, PlusCircle, MinusCircle, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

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
            { name: 'HTML', link: 'https://www.geeksforgeeks.org/html/' }, 
            { name: 'CSS', link: 'https://www.geeksforgeeks.org/css/' },
            { name: 'JavaScript', link: 'https://www.geeksforgeeks.org/javascript/' },
            { name: 'TypeScript', link: 'https://www.geeksforgeeks.org/typescript/' }
          ] 
        },
        { 
          name: 'Back End', 
          children: [
            { name: 'Node.js with Express', link: 'https://www.geeksforgeeks.org/nodejs/' },
            { name: 'MongoDB', link: 'https://www.geeksforgeeks.org/mongodb/' },
            { name: 'Mongoose', link: 'https://www.geeksforgeeks.org/introduction-to-mongoose-for-mongodb/' }
          ] 
        },
        { 
          name: 'Front End', 
          children: [
            { name: 'Frontend Intermediate', children: [{name: 'JavaScript', link: 'https://www.geeksforgeeks.org/javascript/'}, {name: 'DOM Manipulation', link: 'https://www.geeksforgeeks.org/dom-document-object-model/'}, {name: 'Tailwind', link: 'https://www.geeksforgeeks.org/tailwind-css/'}] },
            { name: 'React', link: 'https://www.geeksforgeeks.org/reactjs-tutorials/', children: [{name: 'React Complete Course'}, {name: 'React in TypeScript'}, {name: 'Redux'}] },
            { name: 'Blog Posts', children: [
                { name: 'GfG: ReactJS', link: 'https://www.geeksforgeeks.org/reactjs-tutorials/' },
              ]
            },
          ] 
        },
        {
          name: 'Advanced',
          children: [
            { name: 'Next.js', link: 'https://www.geeksforgeeks.org/next-js/' }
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
      name: 'Data Structures & Algorithms',
      link: 'https://www.geeksforgeeks.org/data-structures/',
      children: [
        {
          name: 'Data Structures',
          link: 'https://www.geeksforgeeks.org/data-structures/',
          children: [
            {
              name: 'Arrays',
              link: 'https://www.geeksforgeeks.org/array-data-structure/',
              children: [
                { name: 'Basic Operations' },
                { name: 'Dynamic Arrays' },
              ],
            },
            {
              name: 'Strings',
              link: 'https://www.geeksforgeeks.org/string-data-structure/',
              children: [
                { name: 'String Manipulation' },
                { name: 'Pattern Searching (KMP)', link: 'https://www.geeksforgeeks.org/kmp-algorithm-for-pattern-searching/' },
              ],
            },
            {
              name: 'Linked List',
              link: 'https://www.geeksforgeeks.org/data-structures/linked-list/',
              children: [
                { name: 'Singly Linked List' },
                { name: 'Doubly Linked List' },
                { name: 'Circular Linked List' },
              ],
            },
            {
              name: 'Stack',
              link: 'https://www.geeksforgeeks.org/stack-data-structure/',
              children: [
                { name: 'LIFO Principle' },
                { name: 'Implementation (Array, LL)' },
              ],
            },
            {
              name: 'Queue',
              link: 'https://www.geeksforgeeks.org/queue-data-structure/',
              children: [
                { name: 'FIFO Principle' },
                { name: 'Implementation (Array, LL)' },
                { name: 'Priority Queue' },
                { name: 'Deque' },
              ],
            },
            {
              name: 'Trees',
              link: 'https://www.geeksforgeeks.org/binary-tree-data-structure/',
              children: [
                { name: 'Binary Tree' },
                { name: 'Binary Search Tree (BST)', link: 'https://www.geeksforgeeks.org/binary-search-tree-data-structure/' },
                { name: 'AVL Tree', link: 'https://www.geeksforgeeks.org/avl-tree-set-1-insertion/' },
                { name: 'Red-Black Tree', link: 'https://www.geeksforgeeks.org/red-black-tree-set-1-introduction-2/' },
                { name: 'Heap', children: [{ name: 'Min-Heap' }, { name: 'Max-Heap' }] },
                { name: 'Trie', link: 'https://www.geeksforgeeks.org/trie-insert-and-search/' },
              ],
            },
            {
              name: 'Graphs',
              link: 'https://www.geeksforgeeks.org/graph-data-structure-and-algorithms/',
              children: [
                { name: 'Representation', children: [{ name: 'Adjacency Matrix' }, { name: 'Adjacency List' }] },
                { name: 'Traversal', children: [{ name: 'Breadth-First Search (BFS)' }, { name: 'Depth-First Search (DFS)' }] },
                { name: 'Shortest Path', children: [{ name: 'Dijkstra\'s Algorithm' }, { name: 'Bellman-Ford' }] },
                { name: 'Minimum Spanning Tree', children: [{ name: 'Prim\'s Algorithm' }, { name: 'Kruskal\'s Algorithm' }] },
              ],
            },
            {
              name: 'Hashing',
              link: 'https://www.geeksforgeeks.org/hashing-data-structure/',
              children: [
                { name: 'Hash Functions' },
                { name: 'Collision Handling' },
              ],
            },
          ],
        },
        {
          name: 'Algorithms',
          link: 'https://www.geeksforgeeks.org/fundamentals-of-algorithms/',
          children: [
            { 
              name: 'Sorting', 
              link: 'https://www.geeksforgeeks.org/sorting-algorithms/',
              children: [
                { name: 'Quicksort' },
                { name: 'Mergesort' },
                { name: 'Heapsort' },
                { name: 'Timsort' },
                { name: 'Counting Sort' },
                { name: 'Radix Sort' },
              ]
            },
            {
              name: 'Searching',
              link: 'https://www.geeksforgeeks.org/searching-algorithms/',
              children: [
                { name: 'Linear Search' },
                { name: 'Binary Search' },
                { name: 'Jump Search' },
              ]
            },
            {
              name: 'Dynamic Programming',
              link: 'https://www.geeksforgeeks.org/dynamic-programming/',
              children: [
                { name: 'Memoization' },
                { name: 'Tabulation' },
              ]
            },
            { name: 'Greedy Algorithms', link: 'https://www.geeksforgeeks.org/greedy-algorithms/' },
            { name: 'Backtracking', link: 'https://www.geeksforgeeks.org/backtracking-algorithms/' },
            { name: 'Divide and Conquer', link: 'https://www.geeksforgeeks.org/divide-and-conquer-algorithm/' },
             { name: 'Blog Posts', children: [
                { name: 'GfG: DSA', link: 'https://www.geeksforgeeks.org/data-structures/' },
              ]
            },
          ]
        }
      ],
    },
  },
  {
    title: 'Aptitude & Reasoning',
    icon: <BrainCircuit className="h-8 w-8 text-purple-400" />,
    description: 'Connecting the dots between quantitative, logical, and verbal skills.',
    mapData: {
      name: 'Aptitude & Reasoning',
      link: 'https://www.indiabix.com/aptitude/questions-and-answers/',
      children: [
        {
          name: 'Core Pillars',
          children: [
            { name: 'Speed & Accuracy' },
            { name: 'Conceptual Clarity' },
            { name: 'Problem Identification' },
          ],
        },
        { 
          name: 'Quantitative Aptitude', 
          link: 'https://www.indiabix.com/aptitude/questions-and-answers/',
          children: [
            { name: 'Number System', link: 'https://www.indiabix.com/aptitude/number-system/', children: [
              { name: 'Tips', children: [{name: 'Master divisibility rules'}, {name: 'Understand unit digits'}] },
              { name: 'Formulas', children: [{name: 'Sum of n numbers: n(n+1)/2'}, {name: 'Sum of squares: n(n+1)(2n+1)/6'}] }
            ]},
            { name: 'Percentages', link: 'https://www.indiabix.com/aptitude/percentage/', children: [
              { name: 'Tips', children: [{name: 'Memorize fraction to % conversion'}, {name: 'Use successive percentage change formula'}] },
              { name: 'Identify', children: [{name: 'Look for words like "increase by", "reduction", "% of"'}] },
              { name: 'Formulas', children: [{name: 'x is what % of y: (x/y)*100'}]}
            ]},
            { name: 'Profit & Loss', link: 'https://www.indiabix.com/aptitude/profit-and-loss/', children: [
              { name: 'Tips', children: [{name: 'Always calculate on CP unless specified'}, {name: 'Understand markup vs discount'}] },
              { name: 'Formulas', children: [{name: 'Profit % = (Profit/CP)*100'}, {name: 'Loss % = (Loss/CP)*100'}, {name: 'SP = CP * (1 + P%)'}] }
            ]},
            { name: 'Time, Speed & Distance', link: 'https://www.indiabix.com/aptitude/time-and-distance/', children: [
              { name: 'Tips', children: [{name: 'Ensure units are consistent'}, {name: 'Average speed formula is tricky'}] },
              { name: 'Shortcuts', children: [{name: 'Relative speed for trains/boats'}] },
              { name: 'Formulas', children: [{name: 'Speed = Distance / Time'}]}
            ]},
            { name: 'Time & Work', link: 'https://www.indiabix.com/aptitude/time-and-work/', children: [
              { name: 'Tips', children: [{name: 'Use the LCM method for efficiency'}, {name: 'Relate work to wages'}] },
              { name: 'Formulas', children: [{name: 'Work = Rate x Time'}, {name: 'M1*D1*H1/W1 = M2*D2*H2/W2'}] }
            ]},
            { name: 'Permutations & Combinations', link: 'https://www.indiabix.com/aptitude/permutation-and-combination/', children: [
              { name: 'Identify', children: [{name: 'Permutation = Arrangement (order matters)'}, {name: 'Combination = Selection (order doesn\'t matter)'}] },
              { name: 'Formulas', children: [{name: 'nPr = n!/(n-r)!' }, {name: 'nCr = n!/(r!(n-r)!)'}] }
            ]},
          ] 
        },
        { 
          name: 'Logical Reasoning',
          link: 'https://www.indiabix.com/logical-reasoning/questions-and-answers/',
          children: [
            { name: 'Blood Relations', link: 'https://www.indiabix.com/logical-reasoning/blood-relation-test/', children: [
              { name: 'Tips', children: [{name: 'Draw a family tree diagram'}] },
              { name: 'Identify', children: [{name: 'Keywords: "son of", "pointing to a photograph"'}] }
            ]},
            { name: 'Coding-Decoding', link: 'https://www.indiabix.com/general-intelligence/coding-decoding/', children: [
              { name: 'Tricks', children: [{name: 'Write A-Z with numbers 1-26'}, {name: 'Look for patterns: shift, reverse, opposite letters'}] }
            ]},
            { name: 'Seating Arrangement', link: 'https://www.indiabix.com/logical-reasoning/seating-arrangement/', children: [
              { name: 'Tips', children: [{name: 'Start with the most definitive clue'}, {name: 'Handle "left/right" carefully in circular vs linear'}] }
            ]},
            { name: 'Syllogism', link: 'https://www.indiabix.com/logical-reasoning/syllogism/', children: [
              { name: 'Tricks', children: [{name: 'Use Venn diagrams'}, {name: 'Understand "Some", "All", "No", "Some not"'}] }
            ]},
          ] 
        },
        { 
          name: 'Verbal Ability', 
          link: 'https://www.indiabix.com/verbal-ability/questions-and-answers/',
          children: [
            { name: 'Reading Comprehension', link: 'https://www.indiabix.com/verbal-ability/reading-comprehension/', children: [
              { name: 'Tips', children: [{name: 'Read the questions first'}, {name: 'Identify the main idea and tone of the passage'}] }
            ]},
            { name: 'Sentence Completion', link: 'https://www.indiabix.com/verbal-ability/sentence-completion/', children: [
              { name: 'Tricks', children: [{name: 'Look for keyword clues (e.g., "although", "because")'}, {name: 'Check for grammatical fit'}] }
            ]},
            { name: 'Synonyms & Antonyms', link: 'https://www.indiabix.com/verbal-ability/synonyms/', children: [
              { name: 'Tips', children: [{name: 'Use elimination based on sentence context'}, {name: 'Learn common root words'}] }
            ]},
          ]
        },
        { 
          name: 'Data Interpretation', 
          link: 'https://www.indiabix.com/data-interpretation/questions-and-answers/',
          children: [
            { name: 'Approach', children: [{name: 'Scan the entire graph/table first'}, {name: 'Approximate calculations to save time'}, {name: 'Pay close attention to units'}] },
            { name: 'Types', children: [
              { name: 'Tables', link: 'https://www.indiabix.com/data-interpretation/table-charts/' }, 
              { name: 'Bar Graphs', link: 'https://www.indiabix.com/data-interpretation/bar-charts/' }, 
              { name: 'Pie Charts', link: 'https://www.indiabix.com/data-interpretation/pie-charts/' }, 
              { name: 'Line Graphs', link: 'https://www.indiabix.com/data-interpretation/line-charts/' }
            ] }
          ]
        }
      ]
    }
  }
];

const Node = ({ node, level = 0 }: { node: any, level?: number }) => {
  const [isOpen, setIsOpen] = useState(level < 1);
  const hasChildren = node.children && node.children.length > 0;

  const handleNodeClick = () => {
    if (hasChildren) {
      setIsOpen(!isOpen);
    } else if (node.link) {
      window.open(node.link, '_blank');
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

  const cursorStyle = hasChildren ? 'cursor-pointer' : (node.link ? 'cursor-pointer' : 'cursor-default');

  return (
    <motion.div
      variants={nodeVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className={`relative flex flex-col items-start gap-2 ${isCenter ? '' : 'ml-8'}`}
    >
      <div
        onClick={handleNodeClick}
        className={`flex items-center gap-2 p-2 px-4 rounded-lg transition-colors duration-200
        ${isCenter
            ? 'bg-primary/10 border-2 border-primary/20 text-primary text-lg font-bold shadow-lg'
            : `bg-card border text-card-foreground font-medium shadow-sm hover:bg-accent`
        } ${cursorStyle}`}
      >
        {node.name}
        {node.link && !hasChildren && <ExternalLink className="ml-1.5 h-3.5 w-3.5" />}
        {hasChildren && (
          <span className="ml-2">
            {isOpen ? <MinusCircle size={16} /> : <PlusCircle size={16} />}
          </span>
        )}
        {node.link && hasChildren && (
            <a href={node.link} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="ml-2 text-muted-foreground hover:text-primary">
                <ExternalLink className="h-4 w-4" />
            </a>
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

    