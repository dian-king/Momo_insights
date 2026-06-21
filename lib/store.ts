import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Lang = 'en' | 'rw' | 'fr';
export type Tab = 'home' | 'history' | 'categories' | 'settings';
export type Sub = 'recipients' | 'byweek' | null;

export type MerchantTags = Record<string, string>;

interface AppState {
  // Onboarding
  selectedLang: Lang;
  onbStep: number;

  // Scan
  scanProgress: number;
  rawSmsText: string | null; // null = use sample data

  // Tagging
  chatStep: number;
  chatAnswers: string[];
  chatSomethingElse: boolean;
  chatInput: string;
  merchantTags: MerchantTags;

  // Paywall
  unlocked: boolean;

  // Main app nav
  tab: Tab;
  sub: Sub;

  // Actions
  setLang: (lang: Lang) => void;
  setOnbStep: (step: number) => void;
  nextOnbStep: () => void;
  setScanProgress: (p: number) => void;
  setRawSmsText: (text: string | null) => void;
  setChatStep: (step: number) => void;
  tagMerchant: (index: number, tag: string) => void;
  setChatSomethingElse: (v: boolean) => void;
  setChatInput: (v: string) => void;
  confirmCustomInput: () => void;
  setUnlocked: (v: boolean) => void;
  setTab: (t: Tab) => void;
  setSub: (s: Sub) => void;
  loadMerchantTags: () => Promise<void>;
  saveMerchantTag: (name: string, tag: string) => Promise<void>;
  reset: () => void;
}

const TAGS_KEY = 'momo_merchant_tags';

export const useStore = create<AppState>((set, get) => ({
  selectedLang: 'en',
  onbStep: 0,
  scanProgress: 0,
  rawSmsText: null,
  chatStep: 0,
  chatAnswers: [],
  chatSomethingElse: false,
  chatInput: '',
  merchantTags: {},
  unlocked: false,
  tab: 'home',
  sub: null,

  setLang: (lang) => set({ selectedLang: lang, onbStep: 1 }),
  setOnbStep: (step) => set({ onbStep: step }),
  nextOnbStep: () => set((s) => ({ onbStep: Math.min(3, s.onbStep + 1) })),

  setScanProgress: (p) => set({ scanProgress: p }),
  setRawSmsText: (text) => set({ rawSmsText: text }),

  setChatStep: (step) => set({ chatStep: step }),

  tagMerchant: (index, tag) => {
    if (tag === 'Something else') {
      set({ chatSomethingElse: true, chatInput: '' });
      return;
    }
    set((s) => {
      const answers = [...s.chatAnswers];
      answers[index] = tag;
      return { chatAnswers: answers, chatStep: Math.max(s.chatStep, index + 1), chatSomethingElse: false };
    });
  },

  setChatSomethingElse: (v) => set({ chatSomethingElse: v }),
  setChatInput: (v) => set({ chatInput: v }),

  confirmCustomInput: () => {
    const { chatInput, chatStep, chatAnswers } = get();
    const tag = chatInput.trim() || 'Other';
    const answers = [...chatAnswers];
    answers[chatStep] = tag;
    set({ chatAnswers: answers, chatStep: chatStep + 1, chatSomethingElse: false, chatInput: '' });
  },

  setUnlocked: (v) => set({ unlocked: v }),
  setTab: (t) => set({ tab: t, sub: null }),
  setSub: (s) => set({ sub: s }),

  loadMerchantTags: async () => {
    try {
      const raw = await AsyncStorage.getItem(TAGS_KEY);
      if (raw) set({ merchantTags: JSON.parse(raw) });
    } catch {
      // ignore
    }
  },

  saveMerchantTag: async (name, tag) => {
    const tags = { ...get().merchantTags, [name]: tag };
    set({ merchantTags: tags });
    try {
      await AsyncStorage.setItem(TAGS_KEY, JSON.stringify(tags));
    } catch {
      // ignore
    }
  },

  reset: () =>
    set({
      onbStep: 0,
      scanProgress: 0,
      chatStep: 0,
      chatAnswers: [],
      chatSomethingElse: false,
      chatInput: '',
      unlocked: false,
      tab: 'home',
      sub: null,
      rawSmsText: null,
    }),
}));
