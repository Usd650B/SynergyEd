// Implemented the Genkit flow for creating a personalized study plan from a syllabus, including prioritized topics, suggested deadlines, and external resources.

'use server';
/**
 * @fileOverview Generates a personalized study plan from a course syllabus.
 *
 * - generateStudyPlan - A function that generates the study plan.
 * - StudyPlanInput - The input type for the generateStudyPlan function.
 * - StudyPlanOutput - The return type for the generateStudyPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StudyPlanInputSchema = z.object({
  syllabus: z
    .string()
    .describe('The course syllabus as a text string.'),
});
export type StudyPlanInput = z.infer<typeof StudyPlanInputSchema>;

const StudyPlanOutputSchema = z.object({
  studyPlan: z.string().describe('A personalized study plan organized by topics and suggested deadlines.'),
});
export type StudyPlanOutput = z.infer<typeof StudyPlanOutputSchema>;

export async function generateStudyPlan(input: StudyPlanInput): Promise<StudyPlanOutput> {
  return aiStudyPlanFlow(input);
}

const studyPlanPrompt = ai.definePrompt({
  name: 'studyPlanPrompt',
  input: {schema: StudyPlanInputSchema},
  output: {schema: StudyPlanOutputSchema},
  prompt: `You are an AI assistant designed to create personalized study plans for students based on their course syllabus.

  Analyze the provided syllabus and generate a study plan that includes:
  - A prioritized list of topics to study, based on their importance and weight in the course.
  - Suggested deadlines for each topic, taking into account exam dates and the amount of material to cover.
  - Relevant external resources (e.g., websites, articles, videos) that can help the student understand the material.

  Syllabus:
  {{syllabus}}`,
});

const aiStudyPlanFlow = ai.defineFlow(
  {
    name: 'aiStudyPlanFlow',
    inputSchema: StudyPlanInputSchema,
    outputSchema: StudyPlanOutputSchema,
  },
  async input => {
    const {output} = await studyPlanPrompt(input);
    return output!;
  }
);
