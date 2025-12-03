import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { typeDefs } from './schema';
import { generateNextStep } from './ai';
import stepsData from './data/steps.json';

const INITIAL_LAYOUT = {
  screenId: 'daily-check-in-pure',
  steps: [stepsData.moodCheck],
};

// Simple in-memory session store
const sessions: Record<string, any> = {};

const resolvers = {
  Query: {
    startCheckIn: () => {
      console.log('Query: startCheckIn');
      return INITIAL_LAYOUT;
    },
  },
  Mutation: {
    submitStep: async (_: any, args: { sessionId: string; stepId: string; data: any }) => {
      console.log('Mutation: submitStep received:', JSON.stringify(args, null, 2));

      // Initialize or update session
      if (!sessions[args.sessionId]) {
        sessions[args.sessionId] = {};
      }
      // Merge answers into session
      sessions[args.sessionId] = { ...sessions[args.sessionId], ...args.data };

      const sessionData = sessions[args.sessionId];
      console.log('Current Session State:', sessionData);

      if (args.stepId === 'step-1') {
        const mood = sessionData.mood || 5;
        console.log(`AI Trigger: Generating step for mood ${mood}`);

        try {
          const generatedStep = await generateNextStep(mood) as any;
          console.log('AI Generation Success:', JSON.stringify(generatedStep, null, 2));

          return {
            screenId: 'daily-check-in-pure',
            steps: [generatedStep]
          };
        } catch (e) {
          console.error('AI Generation Error:', e);
          // Fallback to standard reflection step
          return {
            screenId: 'daily-check-in-pure',
            steps: [stepsData.reflectionFallback]
          };
        }
      }

      else if (args.stepId === 'step-2') {
        console.log('Reflection submitted:', sessionData.notes);
      }

      // Default / Final Step
      return {
        screenId: 'daily-check-in-pure',
        steps: [stepsData.completion]
      }
    },
  },
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

const start = async () => {
  const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
  });
  console.log(`Server ready at: ${url}`);
};

start();
