'use server';

/**
 * @fileOverview Enhanced product search flow with intelligent suggestions.
 *
 * - enhancedProductSearch - A function that handles product search and provides suggestions.
 * - EnhancedProductSearchInput - The input type for the enhancedProductSearch function.
 * - EnhancedProductSearchOutput - The return type for the enhancedProductSearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnhancedProductSearchInputSchema = z.object({
  query: z.string().describe('The user search query.'),
  trendingSearches: z.array(z.string()).optional().describe('List of trending search terms.'),
});
export type EnhancedProductSearchInput = z.infer<
  typeof EnhancedProductSearchInputSchema
>;

const EnhancedProductSearchOutputSchema = z.object({
  correctedQuery: z
    .string() // Corrected for misspellings, or original query.
    .describe('The corrected search query, if applicable.'),
  suggestions: z
    .array(z.string())
    .describe('Suggested search terms based on the query and trending searches.'),
});
export type EnhancedProductSearchOutput = z.infer<
  typeof EnhancedProductSearchOutputSchema
>;

export async function enhancedProductSearch(
  input: EnhancedProductSearchInput
): Promise<EnhancedProductSearchOutput> {
  return enhancedProductSearchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'enhancedProductSearchPrompt',
  input: {schema: EnhancedProductSearchInputSchema},
  output: {schema: EnhancedProductSearchOutputSchema},
  prompt: `You are a search assistant for an e-commerce website.
  Your task is to take a user's search query and provide suggestions for what they might be looking for.
  Correct any misspellings.
  Consider also the current trending searches to make the suggestions more relevant.

  User Query: {{{query}}}

  Trending Searches: {{#each trendingSearches}}{{{this}}}, {{/each}}

  Output a JSON object with "correctedQuery" and "suggestions".  The "correctedQuery" should be the corrected version of the user's query if there were misspellings, or the original query if there were no misspellings.  The "suggestions" should be an array of search terms that the user might be interested in.  Keep the suggestions short.
  `,
});

const enhancedProductSearchFlow = ai.defineFlow(
  {
    name: 'enhancedProductSearchFlow',
    inputSchema: EnhancedProductSearchInputSchema,
    outputSchema: EnhancedProductSearchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
