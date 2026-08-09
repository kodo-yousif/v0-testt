'use client';

import { create } from 'zustand';

type BlackNavigationStore = {
  blackRequests: number;
  forceBlack: boolean;
  setToBlack: () => void;
  setToWhite: () => void;
  setForceBlack: (value: boolean) => void;
  isBlackNavigation: () => boolean;
};

export const useBlackNavigation = create<BlackNavigationStore>((set, get) => ({
  blackRequests: 0,
  forceBlack: false,

  setToBlack: () =>
    set(state => ({
      blackRequests: state.blackRequests + 1,
    })),

  setToWhite: () =>
    set(state => ({
      blackRequests: Math.max(0, state.blackRequests - 1),
    })),

  setForceBlack: (value: boolean) =>
    set({
      forceBlack: value,
    }),

  isBlackNavigation: () => {
    const { forceBlack, blackRequests } = get();
    return forceBlack || blackRequests > 0;
  },
}));
