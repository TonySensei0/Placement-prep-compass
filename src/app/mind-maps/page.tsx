'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { Share2, BrainCircuit, Code, Component, PlusCircle, MinusCircle } from 'lucide-react';

const mindMapsData = [
  {
    title: 'MERN Stack Ecosystem',
    icon: <Component className="h-8 w-8 text-blue-400" />,
    description: 'Understanding the synergy between MongoDB, Express, React, and Node.js.',
    mapData: {
      name: 'MERN',
      children: [
        { name: 'React', children: [{name: 'Components'}, {name: 'State & Props'}, {name: 'Hooks'}, {name: 'Routing'}] },
        { name: 'Node.js', children: [{name: 'Event Loop'}, {name: 'NPM'}, {name: 'Async I/O'}, {name: 'Modules'}] },
        { name: 'Express', children: [{name: 'Middleware'}, {name: 'Routing'}, {name: 'REST APIs'}, {name: 'Error Handling'}] },
        { name: 'MongoDB', children: [{name: 'Documents & Collections'}, {name: 'Mongoose'}, {name: 'Aggregation'}, {name: 'NoSQL'}] }
      ]
    }
  },
  {
    title: 'Data Structures',
    icon: <Share2 className="h-8 w-8 text-green-400" />,
    description: 'Visualizing how data is organized, managed, and stored.',
    mapData: {
      name: 'Data Structures',
      children: [
        { name: 'Linear', children: [{name: 'Arrays'}, {name: 'Linked Lists'}, {name: 'Stacks'}, {name: 'Queues'}] },
        { name: 'Non-Linear', children: [{name: 'Trees'}, {name: 'Graphs'}, {name: 'Tries'}, {name: 'Heaps'}] },
        { name: 'Hash-Based', children: [{name: 'Hash Tables'}, {name: 'Hash Sets'}, {name: 'Hash Maps'}] },
        { name: 'Interfaces', children: [{name: 'List'}, {name: 'Set'}, {name: 'Map'}, {name: 'Queue'}, {name: 'Deque'}] }
      ]
    }
  },
  {
    title: 'Aptitude & Reasoning',
    icon: <BrainCircuit className="h-8 w-8 text-purple-400" />,
    description: 'Connecting the dots between quantitative, logical, and verbal skills.',
    mapData: {
      name: 'Aptitude',
      children: [
        { name: 'Quantitative', children: [{name: 'Arithmetic'}, {name: 'Algebra'}, {name: 'Geometry'}, {name: 'Number Theory'}] },
        { name: 'Logical', children: [{name: 'Deductive'}, {name: 'Inductive'}, {name: 'Abductive'}, {name: 'Puzzles'}] },
        { name: 'Verbal', children: [{name: 'Comprehension'}, {name: 'Grammar'}, {name: 'Vocabulary'}, {name: 'Sentence Structuring'}] },
        { name: 'Data', children: [{name: 'Interpretation'}, {name: 'Sufficiency'}, {name: 'Analysis'}] }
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
            ? 'bg-primary text-primary-foreground text-lg font-bold shadow-lg'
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
            {node.children.map((child: any) => (
              <Node key={child.name} node={child} level={level + 1} />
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
