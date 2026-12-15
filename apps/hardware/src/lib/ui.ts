import { create } from 'zustand'
import type { ComponentId } from '../data/types'

export interface QuotePrefill {
  category?: string
  productName?: string
  spec?: string
}

interface UiState {
  quoteOpen: boolean
  prefill: QuotePrefill | null
  /** Bumps on every openQuote so the form re-applies a new prefill. */
  quoteNonce: number
  drawerId: ComponentId | null
  menuOpen: boolean
  openQuote: (prefill?: QuotePrefill) => void
  closeQuote: () => void
  openDrawer: (id: ComponentId) => void
  closeDrawer: () => void
  setMenuOpen: (v: boolean) => void
}

/** Any button can call useUi.getState().openQuote({ category, productName, spec }). */
export const useUi = create<UiState>((set) => ({
  quoteOpen: false,
  prefill: null,
  quoteNonce: 0,
  drawerId: null,
  menuOpen: false,
  openQuote: (prefill) => set((s) => ({ quoteOpen: true, prefill: prefill ?? null, quoteNonce: s.quoteNonce + 1, menuOpen: false })),
  closeQuote: () => set({ quoteOpen: false }),
  openDrawer: (id) => set({ drawerId: id }),
  closeDrawer: () => set({ drawerId: null }),
  setMenuOpen: (v) => set({ menuOpen: v }),
}))

export const openQuote = (prefill?: QuotePrefill) => useUi.getState().openQuote(prefill)
