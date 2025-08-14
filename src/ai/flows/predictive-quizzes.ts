'use server';

/**
 * @fileOverview AI-powered predictive quizzes flow.
 *
 * - generateQuiz - A function that generates a customized quiz based on the student's performance history.
 * - GenerateQuizInput - The input type for the generateQuiz function.
 * - GenerateQuizOutput - The return type for the generateQuiz function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const QuizQuestionSchema = z.object({
  question: z.string().describe('The quiz question.'),
  options: z.array(z.string()).describe('The possible answers to the question.'),
  correctAnswerIndex: z.number().describe('The index of the correct answer in the options array.'),
  topic: z.string().describe('The topic of the question.'),
});

export type QuizQuestion = z.infer<typeof QuizQuestionSchema>;

const GenerateQuizInputSchema = z.object({
  studentId: z.string().describe('The ID of the student.'),
  courseName: z.string().describe('The name of the course.'),
  performanceHistory: z.string().describe('A string containing the student\'s performance history, including past quiz scores and topics where the student has struggled.'),
  numberOfQuestions: z.number().describe('The number of questions to generate for the quiz.'),
});
export type GenerateQuizInput = z.infer<typeof GenerateQuizInputSchema>;

const GenerateQuizOutputSchema = z.object({
  quiz: z.array(QuizQuestionSchema).describe('The generated quiz questions.'),
});
export type GenerateQuizOutput = z.infer<typeof GenerateQuizOutputSchema>;

export async function generateQuiz(input: GenerateQuizInput): Promise<GenerateQuizOutput> {
  return generateQuizFlow(input);
}

const generateQuizPrompt = ai.definePrompt({
  name: 'generateQuizPrompt',
  input: {schema: GenerateQuizInputSchema},
  output: {schema: GenerateQuizOutputSchema},
  prompt: `You are an AI quiz generator that creates quizzes based on student performance history.

  Given the following student performance history, create a quiz with {{numberOfQuestions}} questions that focuses on the student's weak areas.

  Student ID: {{studentId}}
  Course Name: {{courseName}}
  Performance History: {{performanceHistory}}

  Each question should include the question text, an array of possible answers, the index of the correct answer, and the topic of the question.
  Ensure that the quiz primarily covers topics where the student has struggled, as indicated in their performance history.

  Output the quiz as a JSON array of question objects.
  Follow this QuizQuestionSchema format: {\n    question: string,\n    options: string[],\n    correctAnswerIndex: number,\n    topic: string,\n  }
  Here's an example of how a single quiz question object should look:\n  {
    "question": "What is the capital of France?",
    "options": ["Berlin", "Paris", "Rome", "Madrid"],
    "correctAnswerIndex": 1,
    "topic": "Geography"
  }
  `, // Ensure that the output is valid JSON.
});

const generateQuizFlow = ai.defineFlow(
  {
    name: 'generateQuizFlow',
    inputSchema: GenerateQuizInputSchema,
    outputSchema: GenerateQuizOutputSchema,
  },
  async input => {
    const {output} = await generateQuizPrompt(input);
    return output!;
  }
);
