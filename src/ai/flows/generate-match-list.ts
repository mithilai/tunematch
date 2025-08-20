'use server';

/**
 * @fileOverview AI flow for generating a personalized list of potential matches based on shared musical interests.
 *
 * - generateMatchList - A function that generates a personalized list of potential matches.
 * - GenerateMatchListInput - The input type for the generateMatchList function.
 * - GenerateMatchListOutput - The return type for the generateMatchList function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMatchListInputSchema = z.object({
  userMusicTaste: z.string().describe('A summary of the user music taste.'),
  potentialMatches: z
    .array(z.string())
    .describe(
      'A list of potential match profiles, each as a stringified JSON object.'
    ),
});
export type GenerateMatchListInput = z.infer<typeof GenerateMatchListInputSchema>;

const GenerateMatchListOutputSchema = z.object({
  matchList: z
    .array(z.string())
    .describe(
      'A list of potential match profiles, ordered by compatibility, each as a stringified JSON object.'
    ),
});
export type GenerateMatchListOutput = z.infer<typeof GenerateMatchListOutputSchema>;

export async function generateMatchList(
  input: GenerateMatchListInput
): Promise<GenerateMatchListOutput> {
  return generateMatchListFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMatchListPrompt',
  input: {schema: GenerateMatchListInputSchema},
  output: {schema: GenerateMatchListOutputSchema},
  prompt: `You are a dating app matchmaker. Given a user's music taste and a list of potential matches, rank the potential matches by music taste compatibility.

User Music Taste: {{{userMusicTaste}}}

Potential Matches: {{#each potentialMatches}}{{{this}}}\n{{/each}}

Return a list of potential matches, ordered by compatibility with the user's music taste. Most compatible match should be first.
Return only valid JSON.
`,
});

const generateMatchListFlow = ai.defineFlow(
  {
    name: 'generateMatchListFlow',
    inputSchema: GenerateMatchListInputSchema,
    outputSchema: GenerateMatchListOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
