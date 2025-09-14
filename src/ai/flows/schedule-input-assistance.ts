'use server';

/**
 * @fileOverview An AI agent that assists teachers in pre-populating schedule data entry forms based on scanned or uploaded schedule files.
 *
 * - assistScheduleInput - A function that handles the schedule input assistance process.
 * - AssistScheduleInputInput - The input type for the assistScheduleInput function.
 * - AssistScheduleInputOutput - The return type for the assistScheduleInput function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssistScheduleInputInputSchema = z.object({
  scheduleFileDataUri: z
    .string()
    .describe(
      "A schedule file (PDF or image), as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AssistScheduleInputInput = z.infer<typeof AssistScheduleInputInputSchema>;

const AssistScheduleInputOutputSchema = z.object({
  subject: z.string().describe('The subject of the class.'),
  semester: z.string().describe('The semester of the class.'),
  date: z.string().describe('The date of the class.'),
  time: z.string().describe('The time of the class.'),
});
export type AssistScheduleInputOutput = z.infer<typeof AssistScheduleInputOutputSchema>;

export async function assistScheduleInput(
  input: AssistScheduleInputInput
): Promise<AssistScheduleInputOutput> {
  return assistScheduleInputFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assistScheduleInputPrompt',
  input: {schema: AssistScheduleInputInputSchema},
  output: {schema: AssistScheduleInputOutputSchema},
  prompt: `You are an AI assistant that helps teachers pre-populate schedule data entry forms.

You will be provided with a schedule file (PDF or image) as a data URI.

Your task is to extract the following information from the schedule file:
- Subject
- Semester
- Date
- Time

Schedule File: {{media url=scheduleFileDataUri}}

Provide the extracted information in the following JSON format:
{
  "subject": "<subject>",
  "semester": "<semester>",
  "date": "<date>",
  "time": "<time>"
}
`,
});

const assistScheduleInputFlow = ai.defineFlow(
  {
    name: 'assistScheduleInputFlow',
    inputSchema: AssistScheduleInputInputSchema,
    outputSchema: AssistScheduleInputOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
