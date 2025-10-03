'use server';

/**
 * @fileOverview Generates a personalized study plan based on user's skill level and career goals.
 *
 * - generatePersonalizedStudyPlan - A function that generates the study plan.
 * - StudyPlanInput - The input type for the generatePersonalizedStudyPlan function.
 * - StudyPlanOutput - The return type for the generatePersonalizedStudyPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StudyPlanInputSchema = z.object({
  skillLevel: z
    .string()
    .describe('The user\'s current skill level (e.g., beginner, intermediate, advanced).'),
  careerGoals: z
    .string()
    .describe('The user\'s career goals (e.g., specific job roles or industries).'),
});
export type StudyPlanInput = z.infer<typeof StudyPlanInputSchema>;

const StudyPlanOutputSchema = z.object({
  studyPlan: z
    .string()
    .describe(
      'A personalized study plan outlining topics, resources, and a timeline for the user to follow.'
    ),
});
export type StudyPlanOutput = z.infer<typeof StudyPlanOutputSchema>;

export async function generatePersonalizedStudyPlan(
  input: StudyPlanInput
): Promise<StudyPlanOutput> {
  return generatePersonalizedStudyPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedStudyPlanPrompt',
  input: {schema: StudyPlanInputSchema},
  output: {schema: StudyPlanOutputSchema},
  prompt: `You are an AI career coach specializing in helping people pass their placement exams.

  Based on the user's current skill level and career goals, generate a personalized study plan that includes:
  - Relevant topics to study
  - Resources (e.g., links to IndiaBix, PrepInsta, LeetCode, tutorial videos)
  - A suggested timeline

  Skill Level: {{{skillLevel}}}
  Career Goals: {{{careerGoals}}}

  Study Plan:`,
});

const generatePersonalizedStudyPlanFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedStudyPlanFlow',
    inputSchema: StudyPlanInputSchema,
    outputSchema: StudyPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
