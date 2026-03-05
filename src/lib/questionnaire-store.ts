import { create } from 'zustand';
import type { QuestionnaireData } from '@/types';

interface QuestionnaireState {
  data: Partial<QuestionnaireData>;
  currentStep: number;
  sessionId: string;
  leadId: string | null; // Track the lead ID for partial updates
  isCompleted: boolean;
  setData: (data: Partial<QuestionnaireData>) => void;
  updateData: (data: Partial<QuestionnaireData>) => void;
  setCurrentStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  reset: () => void;
  complete: () => void;
  setLeadId: (id: string) => void;
}

export const useQuestionnaireStore = create<QuestionnaireState>((set) => ({
  data: {},
  currentStep: 0,
  sessionId: `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
  leadId: null,
  isCompleted: false,
  setData: (data) => set({ data }),
  updateData: (newData) => set((state) => ({ data: { ...state.data, ...newData } })),
  setCurrentStep: (step) => set({ currentStep: step }),
  nextStep: () => set((state) => ({ currentStep: state.currentStep + 1 })),
  prevStep: () => set((state) => ({ currentStep: Math.max(0, state.currentStep - 1) })),
  reset: () => set({
    data: {},
    currentStep: 0,
    sessionId: `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    leadId: null,
    isCompleted: false,
  }),
  complete: () => set({ isCompleted: true }),
  setLeadId: (id) => set({ leadId: id }),
}));
