import { create } from 'zustand';

type CheckInState = {
  answers: Record<string, unknown>;
  currentStepIndex: number;
  totalSteps: number;

  setAnswer: (key: string, value: unknown) => void;
  submitAnswers: () => void;

  setTotalSteps: (count: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  resetFlow: () => void;
};

export const useCheckInStore = create<CheckInState>((set, get) => ({
  answers: {},
  currentStepIndex: 0,
  totalSteps: 3,

  setAnswer: (key, value) =>
    set((state) => ({
      answers: {
        ...state.answers,
        [key]: value,
      },
    })),

  submitAnswers: () => {
    const currentAnswers = get().answers;
    console.log('[DailyCheckIn] Submitted answers:', currentAnswers);
    get().nextStep();
  },

  setTotalSteps: (count) =>
    set((state) => {
      if (state.totalSteps === count) {
        return {};
      }
      return { totalSteps: count };
    }),

  nextStep: () =>
    set((state) => {
      if (state.currentStepIndex < state.totalSteps - 1) {
        return { currentStepIndex: state.currentStepIndex + 1 };
      }
      return {};
    }),

  prevStep: () =>
    set((state) => {
      if (state.currentStepIndex > 0) {
        return { currentStepIndex: state.currentStepIndex - 1 };
      }
      return {};
    }),

  resetFlow: () =>
    set({
      answers: {},
      currentStepIndex: 0,
    }),
}));
