import React from 'react';
import type { MatchModule, LanguageItem } from '../types/lesson';

interface MatchModuleViewProps {
  module: MatchModule;
  mode: 'worksheet' | 'key';
  vocabList: LanguageItem[];
  isHidden: boolean;
  onToggleVisibility: () => void;
  stripHyphens: boolean;
  dropVowels: boolean;
}

export const MatchModuleView: React.FC<MatchModuleViewProps> = ({
  module,
  mode,
  vocabList,
  isHidden,
  onToggleVisibility,
  stripHyphens,
  dropVowels,
}) => {
  const isKey = mode === 'key';

  const processPhonetic = React.useCallback((text: string) => {
    let result = text;
    if (dropVowels) {
      result = result.replace(/\([a-zA-Z]\)/g, '');
    }
    if (stripHyphens) {
      result = result.replace(/-/g, '');
    }
    return result;
  }, [stripHyphens, dropVowels]);

  // Create a fast lookup map for vocab items
  const vocabMap = React.useMemo(() => {
    return new Map<string, LanguageItem>(vocabList.map(v => [v.id, v]));
  }, [vocabList]);

  // Generate list of matching options (English translations) sorted alphabetically for scrambled stability
  const englishOptions = React.useMemo(() => {
    const rawList = module.data.items.map(item => {
      const vocab = vocabMap.get(item.languageItemId);
      return {
        id: item.languageItemId,
        english: vocab?.english || 'Unknown Translation',
      };
    });

    // Sort alphabetically to scramble stably
    return [...rawList].sort((a, b) => a.english.localeCompare(b.english));
  }, [module.data.items, vocabMap]);

  // Get index map to map a vocab item ID to a letter (A, B, C, D...)
  const letterMap = React.useMemo(() => {
    const map = new Map<string, string>();
    englishOptions.forEach((option, idx) => {
      const letter = String.fromCharCode(65 + idx); // 65 is ASCII 'A'
      map.set(option.id, letter);
    });
    return map;
  }, [englishOptions]);

  return (
    <div className={`module-section match-section ${isHidden ? 'no-print module-hidden' : ''}`}>
      <div className="module-header-controls no-print">
        <span className="module-type-badge">Vocabulary Matching</span>
        <button
          type="button"
          className={`toggle-print-btn ${isHidden ? 'hidden-state' : 'visible-state'}`}
          onClick={onToggleVisibility}
          title={isHidden ? "Show module in print view" : "Hide module from print view"}
        >
          <span className="toggle-icon">{isHidden ? '❌ Hidden from Print' : '✓ Visible in Print'}</span>
        </button>
      </div>
      <h2 className="section-title">Vocabulary Matching</h2>
      <p className="section-instruction no-print">
        {mode === 'worksheet'
          ? 'Draw lines to connect the Cherokee term cards on the left with their correct English translation cards on the right.'
          : 'Answer Key: Correct letters are shown next to the numbers.'}
      </p>


      {/* Flex rows with space-between */}
      <div className="matching-rows-container">
        {module.data.items.map((item, itemIdx) => {
          const vocab = vocabMap.get(item.languageItemId);
          const correctLetter = letterMap.get(item.languageItemId) || '';
          const option = englishOptions[itemIdx];
          const letter = String.fromCharCode(65 + itemIdx);

          return (
            <div key={item.id} className="matching-flex-row">
              <div className="matching-term-card">
                <span className="item-number-key">
                  <strong>{itemIdx + 1}.</strong>
                  {isKey && (
                    <span className="key-letter-indicator"> ({correctLetter})</span>
                  )}
                </span>
                <div className="item-text">
                  <div className="cherokee-text">{vocab?.cherokee || ''}</div>
                  <div className="phonetic-text">
                    {vocab?.phonetic ? processPhonetic(vocab.phonetic) : ''}
                  </div>
                </div>
              </div>

              <div className="matching-option-card">
                <span className="english-text">{option.english}</span>
                <span className="option-letter"><strong>{letter}.</strong></span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
