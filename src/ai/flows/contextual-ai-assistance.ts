'use server';

/**
 * @fileOverview An AI agent that provides contextual assistance based on conversation history.
 *
 * - contextualAiAssistance - A function that analyzes conversation history and provides relevant advice.
 * - ContextualAiAssistanceInput - The input type for the contextualAiAssistance function.
 * - ContextualAiAssistanceOutput - The return type for the contextualAiAssistance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContextualAiAssistanceInputSchema = z.object({
  conversationHistory: z
    .array(z.object({
      role: z.enum(['user', 'ai']),
      content: z.string(),
    }))
    .describe('The history of the conversation between the user and the AI.'),
  uploadedData: z
    .string()
    .optional()
    .describe('Optional data uploaded by the user, in string format.'),
});
export type ContextualAiAssistanceInput = z.infer<typeof ContextualAiAssistanceInputSchema>;

const ContextualAiAssistanceOutputSchema = z.object({
  advice: z.string().describe('Relevant advice, examples, or resources to help the user overcome productivity challenges.'),
});
export type ContextualAiAssistanceOutput = z.infer<typeof ContextualAiAssistanceOutputSchema>;

export async function contextualAiAssistance(input: ContextualAiAssistanceInput): Promise<ContextualAiAssistanceOutput> {
  return contextualAiAssistanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'contextualAiAssistancePrompt',
  input: {schema: ContextualAiAssistanceInputSchema},
  output: {schema: ContextualAiAssistanceOutputSchema},
  prompt: `You are a productivity expert AI assistant. Analyze the following conversation history and any uploaded data to identify the user's pain points and provide relevant advice, examples, or resources to help them overcome these challenges.

Conversation History:
{{#each conversationHistory}}
{{this.role}}: {{this.content}}
{{/each}}

{{#if uploadedData}}
Uploaded Data:
{{uploadedData}}
{{/if}}

Based on the conversation history and uploaded data, provide specific and actionable advice to improve the user's productivity.`,
});

const contextualAiAssistanceFlow = ai.defineFlow(
  {
    name: 'contextualAiAssistanceFlow',
    inputSchema: ContextualAiAssistanceInputSchema,
    outputSchema: ContextualAiAssistanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
