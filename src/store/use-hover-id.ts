'use client';

import { create } from 'zustand';

type HoverIdStore = {
  hoveredId: string | number | undefined;
  onMouseLeaveHoverId: () => void;
  onMouseEnterHoverId: (elementId: string) => () => void;
};

export const useHoverId = create<HoverIdStore>(set => ({
  hoveredId: undefined,
  onMouseEnterHoverId: (elementId: string | number) => () =>
    set({ hoveredId: elementId }),
  onMouseLeaveHoverId: () => set({ hoveredId: undefined }),
}));
