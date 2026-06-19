export interface LanguageItem {
  id: string;
  type: 'word' | 'sentence';
  origin: string;
  english: string;
  subtype: string | null;
  cherokee: string;
  phonetic: string;
  includeInLanguageBank: boolean;
}

export interface ContextModule {
  id: string;
  type: 'context';
  data: {
    title: string;
    body: string;
  };
}

export interface ConversationStep {
  id: string;
  mode: 'question' | 'dialogue';
  prompt: {
    english: string;
    cherokee: string;
    phonetic: string;
  };
  speaker: 'user' | 'npc';
  answerField: string;
  distractors: any[];
  sentenceBankId: string;
  bankDistractorIds: any[];
  maskedWordIndicesByField: {
    english: number[];
    cherokee: number[];
    phonetic: number[];
  };
}

export interface ConversationModule {
  id: string;
  type: 'conversation';
  data: {
    steps: ConversationStep[];
    config: {
      visibleFields: string[];
      showPhoneticWithCherokeeAnswers: boolean;
    };
    globalDistractors: any[];
    globalBankDistractorIds: any[];
  };
}

export interface MatchItem {
  id: string;
  bankId: string;
  english: string;
  cherokee: string;
  phonetic: string;
  languageItemId: string;
}

export interface MatchModule {
  id: string;
  type: 'match';
  data: {
    items: MatchItem[];
    config: {
      backFields: string[];
      frontFields: string[];
    };
  };
}

export type LessonModule = ContextModule | ConversationModule | MatchModule;

export interface LessonData {
  id: string;
  level: number;
  title: string;
  vocab: LanguageItem[];
  modules: LessonModule[];
  description: string;
  languageItems: LanguageItem[];
  schemaVersion: number;
  learningTargets: any[];
  estimatedMinutes: number;
  languageUseAreaId: string;
}

export interface LessonFile {
  id: string;
  title: string;
  description: string;
  lesson_json: LessonData;
  created_by?: string;
  created_at?: string;
  updated_at?: string;
  is_published?: boolean;
  published_at?: string | null;
  status?: string;
  assigned_to?: string;
  updated_by?: string;
  editing_by?: string | null;
  editing_at?: string | null;
  level?: number;
  review_note?: string | null;
  reviewed_by?: string | null;
  reviewed_at?: string | null;
  language_use_area_id?: string;
  estimated_minutes?: number;
  curriculum_order?: number;
  version?: number;
  lesson_set_id?: string;
  lesson_set_order?: number;
  editing_profile?: any | null;
  has_active_published_snapshot?: boolean;
}
