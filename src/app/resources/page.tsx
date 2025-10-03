'use client';

import { useState, useMemo } from 'react';
import { placementPlan } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, BrainCircuit, Code2, ServerCog } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { DayPlan } from '@/types';

type Resource = {
  day: number;
  category: 'Aptitude' | 'DSA' | 'MERN';
  title: string;
  link: string;
};

const iconMap = {
  Aptitude: <BrainCircuit className="h-5 w-5" />,
  DSA: <Code2 className="h-5 w-5" />,
  MERN: <ServerCog className="h-5 w-5" />,
};

export default function ResourcesPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const allResources = useMemo(() => {
    const resources: Resource[] = [];
    placementPlan.forEach((day: DayPlan) => {
      // Aptitude Resources
      day.aptitude.resources.forEach(r => {
        resources.push({ day: day.day, category: 'Aptitude', title: `${day.aptitude.topic}: ${r.title}`, link: r.link });
      });
      
      // DSA Resources
      day.dsa.problems.forEach(p => {
        resources.push({ day: day.day, category: 'DSA', title: `${p.title} (LeetCode)`, link: p.leetcode });
        resources.push({ day: day.day, category: 'DSA', title: `${p.title} (Solution)`, link: p.solution });
      });

      // MERN Resources
      if (day.mern) {
        day.mern.resources.forEach(r => {
          resources.push({ day: day.day, category: 'MERN', title: `${day.mern.task}: ${r.title}`, link: r.link });
        });
      }
    });
    return resources;
  }, []);

  const filteredResources = useMemo(() => {
    if (!searchTerm) return allResources;
    return allResources.filter(resource => 
      resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      `day ${resource.day}`.includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, allResources]);

  return (
    <div className="container mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight">Resource Library</h1>
        <p className="text-muted-foreground mt-2">
          A centralized hub for all your learning materials.
        </p>
      </div>
      <div className="mb-6 sticky top-0 bg-background/80 backdrop-blur-sm z-10 py-4">
        <Input
          type="text"
          placeholder="Search resources by title, category, or day..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-xl"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredResources.map((resource, index) => (
          <Card key={index} className="flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-start gap-3 text-lg">
                <span className="mt-1 text-primary">{iconMap[resource.category]}</span>
                <div className="flex-1">
                  {resource.title}
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="secondary">Day {resource.day}</Badge>
                    <Badge variant="outline">{resource.category}</Badge>
                  </div>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex items-end">
              <Button asChild variant="secondary" className="w-full">
                <a href={resource.link} target="_blank" rel="noopener noreferrer">
                  Open Resource <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
      {filteredResources.length === 0 && (
        <div className="text-center py-16 text-muted-foreground">
          <p className="text-lg font-medium">No resources found.</p>
          <p>Try adjusting your search term.</p>
        </div>
      )}
    </div>
  );
}
