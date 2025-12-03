import { GoogleGenerativeAI } from '@google/generative-ai';
import { decode } from '@toon-format/toon';
import dotenv from 'dotenv';
import path from 'path';

// Explicitly load .env from the server directory
dotenv.config({ path: path.resolve(__dirname, '../.env') });

// Initialize Gemini
const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey || apiKey === 'your_gemini_api_key_here') {
  console.warn('WARNING: GEMINI_API_KEY is not set in server/.env. AI features will fail.');
}

const genAI = new GoogleGenerativeAI(apiKey || '');
const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

export async function generateNextStep(userMood: number, userContext?: any) {
  const prompt = `
    You are a compassionate AI assistant for a mental health check-in app.
    The user just rated their mood as ${userMood}/10.
    
    Based on this mood, generate a configuration for the next screen ("Reflection" step) in JSON format.
    The screen should help them reflect or cope.
    
    Logic:
    - Mood 1-3 (Distress): 
      * Include a 'breathing_exercise' with pattern 'box' (grounding).
      * Suggest "Sentence Starters" about releasing tension or identifying triggers.
    - Mood 4-6 (Neutral/Anxious): 
      * Include a 'breathing_exercise' with pattern '4-7-8' (relaxing).
      * Suggest "Sentence Starters" about self-care or what's on their mind.
    - Mood 7-10 (Good): 
      * Include a 'breathing_exercise' with pattern 'coherence' (balance).
      * Suggest "Sentence Starters" about gratitude or celebrating wins.
    
    The output must follow this JSON schema structure:
    
    id: step-2
    title: Reflection
    components[2]{type,props,children}:
      progress_bar,{"current":2,"total":3}
      card,{},children[4]{type,props}:
        hero_header,{"title":"string","subtitle":"string"}
        breathing_exercise,{"pattern":"box|4-7-8|coherence"}
        journal_input,{"storageKey":"journal","label":"string","placeholder":"string","suggestedPrompts":["string","string"]}
        submit_action,{"title":"Submit Check-In","action":{"type":"network_request","mutation":"submitStep","payload":{"stepId":"step-2"}}}
    
    CRITICAL for "suggestedPrompts":
    - Do NOT generate full questions.
    - Generate "Sentence Starters" (open-ended phrases) that the user can complete.
    - Max 5-7 words per prompt.
    - Examples: "I'm feeling...", "One good thing was...", "I want to let go of..."
    
    Return ONLY the raw JSON data. No markdown formatting.
    `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Clean up potential markdown code blocks if Gemini adds them
    const cleanText = text.replace(/```toon/g, '').replace(/```/g, '').trim();

    return decode(cleanText);
  } catch (error) {
    console.error("AI Generation Failed:", error);

    // Determine fallback pattern based on mood logic
    let fallbackPattern = 'coherence';
    if (userMood <= 3) fallbackPattern = 'box';
    else if (userMood <= 6) fallbackPattern = '4-7-8';

    // Fallback to a generic step
    return {
      id: 'step-2',
      title: 'Reflection',
      components: [
        { type: 'progress_bar', props: { current: 2, total: 3 } },
        {
          type: 'card',
          props: {},
          children: [
            {
              type: 'hero_header',
              props: {
                title: 'Reflection',
                subtitle: 'Take a moment to write down your thoughts.',
              },
            },
            {
              type: 'breathing_exercise',
              props: {
                pattern: fallbackPattern
              }
            },
            {
              type: 'journal_input',
              props: {
                storageKey: 'journal',
                label: 'Journal',
                placeholder: 'Type here...',
                suggestedPrompts: [
                  "I'm feeling...",
                  "Today was...",
                  "I'm grateful for..."
                ]
              },
            },
            {
              type: 'submit_action',
              props: {
                title: 'Submit Check-In',
                action: {
                  type: 'network_request',
                  mutation: 'submitStep',
                  payload: { stepId: 'step-2' }
                },
              },
            },
          ],
        },
      ],
    };
  }
}
