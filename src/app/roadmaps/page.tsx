
'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { GitMerge, Code2, BrainCircuit, Rocket, Database, Server, Component, Palette, Workflow } from "lucide-react";
import { motion } from "framer-motion";

const roadmaps = [
  {
    title: "MERN Stack Roadmap",
    icon: <Rocket className="h-8 w-8 mb-4 text-primary" />,
    description: "From fundamentals to deploying full-stack applications.",
    sections: [
      { title: "Frontend Foundations", icon: <Palette className="h-5 w-5 text-sky-500" />, topics: ["HTML5", "CSS3 & Flexbox/Grid", "Responsive Design", "JavaScript Fundamentals (ES6+)", "DOM Manipulation"] },
      { title: "React Deep Dive", icon: <Component className="h-5 w-5 text-blue-500" />, topics: ["JSX & Components", "State & Props", "Hooks (useState, useEffect, useContext)", "React Router", "State Management (Redux/Zustand)"] },
      { title: "Backend with Node.js & Express", icon: <Server className="h-5 w-5 text-green-500" />, topics: ["Node.js Basics", "Express Server Setup", "REST API Design", "Middleware", "Authentication (JWT)"] },
      { title: "Database with MongoDB", icon: <Database className="h-5 w-5 text-emerald-500" />, topics: ["NoSQL Concepts", "Mongoose Schemas & Models", "CRUD Operations", "Data Validation", "Aggregation Pipeline"] },
      { title: "Full-Stack Projects", icon: <Workflow className="h-5 w-5 text-purple-500" />, topics: ["E-commerce Platform", "Real-time Chat App", "Project Management Tool", "Deployment (Vercel, AWS, Docker)"] },
    ]
  },
  {
    title: "Data Structures & Algorithms Roadmap",
    icon: <Code2 className="h-8 w-8 mb-4 text-primary" />,
    description: "Mastering the core concepts for technical interviews.",
    sections: [
      { title: "Core Data Structures", icon: <Code2 className="h-5 w-5 text-rose-500"/>, topics: ["Arrays & Strings", "Linked Lists (Singly, Doubly)", "Stacks & Queues", "Hash Tables", "Trees (BST, Tries)", "Heaps", "Graphs"] },
      { title: "Essential Algorithms", icon: <GitMerge className="h-5 w-5 text-orange-500"/>, topics: ["Sorting (Merge, Quick)", "Searching (Binary Search)", "Recursion & Backtracking", "Graph Traversal (BFS, DFS)", "Dynamic Programming", "Greedy Algorithms", "Sliding Window"] },
      { title: "Advanced Topics", icon: <GitMerge className="h-5 w-5 text-indigo-500"/>, topics: ["Advanced DP", "Trie Problems", "Segment Trees", "Shortest Path Algorithms (Dijkstra's, Bellman-Ford)"] },
    ]
  },
  {
    title: "Aptitude Roadmap",
    icon: <BrainCircuit className="h-8 w-8 mb-4 text-primary" />,
    description: "Sharpening your quantitative and logical reasoning skills.",
    sections: [
       { title: "Quantitative Aptitude", icon: <BrainCircuit className="h-5 w-5 text-amber-500"/>, topics: ["Number System", "Percentages, Profit & Loss", "Time, Speed & Distance", "Time & Work", "Averages, Ratios", "Permutations & Combinations", "Probability"] },
       { title: "Logical Reasoning", icon: <BrainCircuit className="h-5 w-5 text-violet-500"/>, topics: ["Series & Patterns", "Blood Relations", "Coding-Decoding", "Seating Arrangement", "Syllogism", "Data Sufficiency"] },
       { title: "Data Interpretation", icon: <BrainCircuit className="h-5 w-5 text-lime-500"/>, topics: ["Tables", "Bar Graphs", "Pie Charts", "Line Graphs", "Caselets"] },
    ]
  }
];

export default function RoadmapsPage() {
  return (
    <div className="container mx-auto py-8 px-4">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Your Learning Roadmaps</h1>
        <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
          A strategic guide to mastering each domain, from fundamental concepts to advanced applications.
        </p>
      </motion.div>

      <div className="grid gap-8">
        {roadmaps.map((roadmap, i) => (
          <motion.div
            key={roadmap.title}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <Card className="overflow-hidden border-2 shadow-lg hover:shadow-primary/20 transition-shadow duration-300">
              <CardHeader className="bg-muted/30 p-6">
                <div className="flex items-center gap-4">
                  {roadmap.icon}
                  <div>
                    <CardTitle className="text-2xl font-bold">{roadmap.title}</CardTitle>
                    <CardDescription className="text-base">{roadmap.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {roadmap.sections.map((section) => (
                    <div key={section.title} className="flex-1">
                      <h3 className="flex items-center gap-2 font-semibold text-lg mb-3">
                        {section.icon}
                        {section.title}
                      </h3>
                      <ul className="space-y-2 text-muted-foreground">
                        {section.topics.map(topic => (
                          <li key={topic} className="flex items-start gap-2">
                            <span className="text-primary mt-1.5">&rarr;</span> 
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
