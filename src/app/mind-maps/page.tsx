
'use client';

import { motion } from "framer-motion";
import { Share2, BrainCircuit, Code, Component } from 'lucide-react';

const mindMaps = [
  {
    title: 'MERN Stack Ecosystem',
    icon: <Component className="h-6 w-6 text-blue-400" />,
    description: 'Understanding the synergy between MongoDB, Express, React, and Node.js.',
    mapData: {
      center: 'MERN',
      children: [
        { name: 'React', children: ['Components', 'State & Props', 'Hooks', 'Routing'] },
        { name: 'Node.js', children: ['Event Loop', 'NPM', 'Async I/O', 'Modules'] },
        { name: 'Express', children: ['Middleware', 'Routing', 'REST APIs', 'Error Handling'] },
        { name: 'MongoDB', children: ['Documents & Collections', 'Mongoose', 'Aggregation', 'NoSQL'] }
      ]
    }
  },
  {
    title: 'Data Structures',
    icon: <Share2 className="h-6 w-6 text-green-400" />,
    description: 'Visualizing how data is organized, managed, and stored.',
    mapData: {
      center: 'Data Structures',
      children: [
        { name: 'Linear', children: ['Arrays', 'Linked Lists', 'Stacks', 'Queues'] },
        { name: 'Non-Linear', children: ['Trees', 'Graphs', 'Tries', 'Heaps'] },
        { name: 'Hash-Based', children: ['Hash Tables', 'Hash Sets', 'Hash Maps'] },
        { name: 'Interfaces', children: ['List', 'Set', 'Map', 'Queue', 'Deque'] }
      ]
    }
  },
  {
    title: 'Aptitude & Reasoning',
    icon: <BrainCircuit className="h-6 w-6 text-purple-400" />,
    description: 'Connecting the dots between quantitative, logical, and verbal skills.',
    mapData: {
      center: 'Aptitude',
      children: [
        { name: 'Quantitative', children: ['Arithmetic', 'Algebra', 'Geometry', 'Number Theory'] },
        { name: 'Logical', children: ['Deductive', 'Inductive', 'Abductive', 'Puzzles'] },
        { name: 'Verbal', children: ['Comprehension', 'Grammar', 'Vocabulary', 'Sentence Structuring'] },
        { name: 'Data', children: ['Interpretation', 'Sufficiency', 'Analysis'] }
      ]
    }
  }
];

const Node = ({ name, children, isCenter = false, level = 0 }: { name: string, children?: { name: string, children?: any[] }[], isCenter?: boolean, level?: number }) => {
  const nodeVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 260,
        damping: 20,
        delay: level * 0.1,
      }
    }
  };

  const lineVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeInOut",
        delay: level * 0.2 + 0.5,
      }
    }
  };

  if (isCenter) {
    return (
      <motion.div variants={nodeVariants} className="relative flex items-center justify-center">
        <div className="z-10 p-3 px-5 rounded-full bg-primary text-primary-foreground font-bold text-lg shadow-lg">
          {name}
        </div>
        {children && (
          <div className="absolute inset-0 flex items-center justify-center">
            {children.map((child, i) => {
              const angle = (i / children.length) * 2 * Math.PI;
              const x = Math.cos(angle) * (150 + level * 50);
              const y = Math.sin(angle) * (150 + level * 50);
              return (
                <div key={child.name} className="absolute" style={{ transform: `translate(${x}px, ${y}px)` }}>
                  <svg className="absolute overflow-visible" style={{ left: `-${x}px`, top: `-${y}px`, width: 1, height: 1 }}>
                     <motion.line
                        x1={x} y1={y} x2={0} y2={0}
                        stroke="hsl(var(--border))"
                        strokeWidth="2"
                        variants={lineVariants}
                      />
                  </svg>
                  <Node name={child.name} children={child.children} level={level + 1} />
                </div>
              );
            })}
          </div>
        )}
      </motion.div>
    );
  }

  return (
    <motion.div variants={nodeVariants} className="relative flex items-center justify-center">
      <div className="z-10 p-2 px-4 rounded-lg bg-card border text-card-foreground font-semibold text-center shadow-md">
        {name}
      </div>
       {children && (
          <div className="absolute inset-0 flex items-center justify-center">
            {children.map((child, i) => {
              const angle = (i / children.length) * 2 * Math.PI;
              const x = Math.cos(angle) * (80 + level * 20);
              const y = Math.sin(angle) * (80 + level * 20);
              return (
                <div key={child.name} className="absolute" style={{ transform: `translate(${x}px, ${y}px)` }}>
                  <svg className="absolute overflow-visible" style={{ left: `-${x}px`, top: `-${y}px`, width: 1, height: 1 }}>
                     <motion.line
                        x1={x} y1={y} x2={0} y2={0}
                        stroke="hsl(var(--border))"
                        strokeWidth="1"
                        variants={lineVariants}
                      />
                  </svg>
                  <Node name={child.name} level={level + 1} />
                </div>
              );
            })}
          </div>
        )}
    </motion.div>
  );
};


export default function MindMapsPage() {
  return (
    <div className="container mx-auto py-8 px-4">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Concept Mind Maps</h1>
        <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
          Visualize the connections between key topics and build a stronger mental model of each domain.
        </p>
      </motion.div>

      <div className="space-y-24">
        {mindMaps.map((map, index) => (
          <motion.div 
            key={map.title}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.2 }}
            className="p-8 border rounded-xl bg-card/50 shadow-lg"
          >
            <motion.div 
              variants={{ hidden: { opacity: 0, y: -20 }, visible: { opacity: 1, y: 0 } }}
              className="flex flex-col items-center text-center mb-12"
            >
              <div className="mb-3">{map.icon}</div>
              <h2 className="text-2xl font-bold">{map.title}</h2>
              <p className="text-muted-foreground">{map.description}</p>
            </motion.div>
            <div className="relative flex items-center justify-center h-[400px]">
              <Node name={map.mapData.center} children={map.mapData.children} isCenter />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
