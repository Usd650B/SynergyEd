
'use server';
/**
 * @fileOverview A Q&A flow that answers user questions, potentially based on provided text content.
 *
 * - answerQuestion - A function that answers a user's question.
 * - AnswerQuestionInput - The input type for the answerQuestion function.
 * - AnswerQuestionOutput - The return type for the answerQuestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerQuestionInputSchema = z.object({
  query: z.string().describe("The user's question."),
  fileContent: z.string().optional().describe("The content of a file to use as context for answering the question."),
});
export type AnswerQuestionInput = z.infer<typeof AnswerQuestionInputSchema>;

const AnswerQuestionOutputSchema = z.object({
  answer: z.string().describe('The answer to the user\'s question.'),
});
export type AnswerQuestionOutput = z.infer<typeof AnswerQuestionOutputSchema>;

export async function answerQuestion(input: AnswerQuestionInput): Promise<AnswerQuestionOutput> {
  return qAndAFlow(input);
}

const qAndAPrompt = ai.definePrompt({
  name: 'qAndAPrompt',
  input: {schema: AnswerQuestionInputSchema},
  output: {schema: AnswerQuestionOutputSchema},
  prompt: `You are an expert Q&A assistant. Your goal is to provide accurate and helpful answers to user questions.
  
  {{#if fileContent}}
  Use the following document as the primary source of information to answer the question.
  Document:
  ---
  {{{fileContent}}}
  ---
  {{/if}}

  Question:
  {{query}}`,
});

const qAndAFlow = ai.defineFlow(
  {
    name: 'qAndAFlow',
    inputSchema: AnswerQuestionInputSchema,
    outputSchema: AnswerQuestionOutputSchema,
  },
  async input => {
    const {output} = await qAndAPrompt(input);
    return output!;
  }
);
