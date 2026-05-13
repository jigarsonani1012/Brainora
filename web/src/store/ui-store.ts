"use client";

import { create } from "zustand";

interface UiState {
  assistantOpen: boolean;
  commandOpen: boolean;
  toggleAssistant: () => void;
  setAssistantOpen: (open: boolean) => void;
  setCommandOpen: (open: boolean) => void;
}

export const useUiStore = create<UiState>((set) => ({
  assistantOpen: true,
  commandOpen: false,
  toggleAssistant: () => set((state) => ({ assistantOpen: !state.assistantOpen })),
  setAssistantOpen: (open) => set({ assistantOpen: open }),
  setCommandOpen: (open) => set({ commandOpen: open }),
}));
