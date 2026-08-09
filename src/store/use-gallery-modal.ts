'use client';

import { create } from 'zustand';

type GalleryModalStore = {
  modalId: string | null;
  slideIndex: number;
  openAt: (modalId: string, index: number) => void;
  reset: () => void;
};

export const useGalleryModal = create<GalleryModalStore>(set => ({
  modalId: null,
  slideIndex: 0,
  openAt: (modalId, index) => set({ modalId, slideIndex: index }),
  reset: () => set({ modalId: null, slideIndex: 0 }),
}));
