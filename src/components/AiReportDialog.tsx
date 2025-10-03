'use client';

import { useState } from 'react';
import type { UserProgress, DayPlan } from '@/types';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { getAiReport } from '@/app/actions';
import { Wand2, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface AiReportDialogProps {
  progress: UserProgress;
  allPlans: DayPlan[];
}

export default function AiReportDialog({ progress, allPlans }: AiReportDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [report, setReport] = useState<{ report: string; progress: string } | null>(null);
  const { toast } = useToast();

  const handleGenerateReport = async () => {
    setIsLoading(true);
    setReport(null);
    try {
      const result = await getAiReport(progress, allPlans);
      setReport(result);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate AI report. Please try again.",
      });
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <Button
        onClick={() => {
          setIsOpen(true);
          handleGenerateReport();
        }}
        className="w-full"
      >
        <Wand2 className="mr-2 h-4 w-4" />
        Generate AI Progress Report
      </Button>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="text-3xl">Your A.I. Report</DialogTitle>
          <DialogDescription className="font-bold">
            An analysis of your progress, highlighting strengths and areas for improvement.
          </DialogDescription>
        </DialogHeader>
        <div className="flex-1 overflow-y-auto pr-2">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center gap-4 py-16">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
              <p className="text-muted-foreground font-bold">Analyzing your progress...</p>
            </div>
          ) : report ? (
            <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap rounded-none border-2 border-dashed bg-muted/30 p-4 font-body">
              <p className="font-bold text-primary">{report.progress}</p>
              <hr className="my-2 border-border"/>
              <p className="font-bold">{report.report}</p>
            </div>
          ) : null}
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="secondary">
              Close
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
