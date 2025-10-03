'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a user's progress report based on their task completion and notes.
 *
 * - generateProgressReport - A function that generates a progress report.
 * - GenerateProgressReportInput - The input type for the generateProgressReport function.
 * - GenerateProgressReportOutput - The output type for the generateProgressReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProgressReportInputSchema = z.object({
  taskCompletionData: z
    .string()
    .describe(
      'A string containing task completion data for the user, including completed and missed tasks for Aptitude, DSA, and MERN modules.'
    ),
  notes: z
    .string()
    .describe('A string containing the user notes on concepts and revisions.'),
});
export type GenerateProgressReportInput = z.infer<typeof GenerateProgressReportInputSchema>;

const GenerateProgressReportOutputSchema = z.object({
  report: z.string().describe('A detailed progress report.'),
  progress: z.string().describe('A short summary of the generated report.')
});
export type GenerateProgressReportOutput = z.infer<typeof GenerateProgressReportOutputSchema>;

export async function generateProgressReport(
  input: GenerateProgressReportInput
): Promise<GenerateProgressReportOutput> {
  return generateProgressReportFlow(input);
}

const progressReportPrompt = ai.definePrompt({
  name: 'progressReportPrompt',
  input: {schema: GenerateProgressReportInputSchema},
  output: {schema: GenerateProgressReportOutputSchema},
  prompt: `You are an AI assistant designed to provide personalized progress reports for users engaged in a 60-day placement preparation program. The progress report should distill insights from the user's task completion data and their personal notes to highlight areas of strength and areas needing more attention.

Task Completion Data: {{{taskCompletionData}}}
Notes: {{{notes}}}

Generate a detailed report including:
- An overview of completed vs. missed tasks for Aptitude, DSA, and MERN modules.
- Identification of the user's strong areas based on task completion and notes.
- Identification of the user's weak areas based on task completion and notes.
- Specific suggestions for improvement based on the identified weaknesses.
- Actionable advice.

Ensure the report is easy to understand and provides actionable insights for the user.

Output the report in a coherent and readable format.
Also include a one-sentence summary of the report in the 'progress' field.
`,
});

const generateProgressReportFlow = ai.defineFlow(
  {
    name: 'generateProgressReportFlow',
    inputSchema: GenerateProgressReportInputSchema,
    outputSchema: GenerateProgressReportOutputSchema,
  },
  async input => {
    const {output} = await progressReportPrompt(input);
    return output!;
  }
);
