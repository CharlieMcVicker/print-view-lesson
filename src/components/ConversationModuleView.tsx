import React from 'react';
import type { ConversationModule, LanguageItem, ConversationStep } from '../types/lesson';

interface ConversationModuleViewProps {
  module: ConversationModule;
  mode: 'worksheet' | 'key';
  vocabList: LanguageItem[];
  isHidden: boolean;
  onToggleVisibility: () => void;
  stripHyphens: boolean;
  dropVowels: boolean;
}

export const ConversationModuleView: React.FC<ConversationModuleViewProps> = ({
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

  const renderFieldWithBlanks = (
    text: string,
    maskedIndices: number[],
    isKeyMode: boolean
  ) => {
    if (!maskedIndices || maskedIndices.length === 0) {
      return <span>{text}</span>;
    }

    const words = text.split(/\s+/);
    return (
      <span className="blank-line-container">
        {words.map((word, idx) => {
          const isMasked = maskedIndices.includes(idx);
          const isLast = idx === words.length - 1;

          if (isMasked) {
            if (isKeyMode) {
              return (
                <span key={idx} className="answer-key-word">
                  <strong>{word}</strong>
                  {!isLast && ' '}
                </span>
              );
            } else {
              return (
                <span key={idx} className="blank-space-word">
                  <span className="blank-line">_________________</span>
                  {!isLast && ' '}
                </span>
              );
            }
          }

          return (
            <span key={idx}>
              {word}
              {!isLast && ' '}
            </span>
          );
        })}
      </span>
    );
  };

  // Helper to get paired options for a step, merging and deduping multiple blanks, strictly using JSON distractors
  const getStepOptions = React.useCallback((
    step: ConversationStep,
    cherokeeText: string,
    phoneticText: string,
    maskCher: number[],
    maskPho: number[]
  ) => {
    if (maskCher.length === 0 && maskPho.length === 0) return null;

    const cherWords = cherokeeText.split(/\s+/);
    const phoWords = phoneticText.split(/\s+/);

    const correctPairs: { cher: string; pho: string }[] = [];
    const maxMaskLen = Math.max(maskCher.length, maskPho.length);

    for (let i = 0; i < maxMaskLen; i++) {
      const cherIdx = maskCher[i];
      const phoIdx = maskPho[i];

      const cherWord = cherIdx !== undefined ? (cherWords[cherIdx] || '') : '';
      const phoWord = phoIdx !== undefined ? (phoWords[phoIdx] || '') : '';

      const cleanCher = cherWord.replace(/[?.!,]/g, '').trim();
      const cleanPho = phoWord.replace(/[?.!,]/g, '').trim();

      if (cleanCher || cleanPho) {
        correctPairs.push({ cher: cleanCher, pho: cleanPho });
      }
    }

    const optionsMap = new Map<string, { id: string; text: string; isCorrect: boolean }>();

    correctPairs.forEach((pair) => {
      const matchingItem = vocabList.find(
        (v) =>
          v.cherokee.replace(/[?.!,]/g, '').trim() === pair.cher ||
          v.phonetic.replace(/[?.!,]/g, '').trim() === pair.pho
      );

      if (matchingItem) {
        optionsMap.set(matchingItem.id, {
          id: matchingItem.id,
          text: `${matchingItem.cherokee} (${processPhonetic(matchingItem.phonetic)})`,
          isCorrect: true,
        });
      } else {
        const fallbackId = `correct-${pair.cher}-${pair.pho}`;
        optionsMap.set(fallbackId, {
          id: fallbackId,
          text: `${pair.cher} (${processPhonetic(pair.pho)})`,
          isCorrect: true,
        });
      }
    });

    // Distractors strictly from JSON
    const jsonDistractors = [
      ...(step.distractors || []),
      ...(module.data.globalDistractors || []),
    ];

    jsonDistractors.forEach((d, dIdx) => {
      if (typeof d === 'string') {
        const dItem = vocabList.find((v) => v.id === d);
        if (dItem) {
          optionsMap.set(dItem.id, {
            id: dItem.id,
            text: `${dItem.cherokee} (${processPhonetic(dItem.phonetic)})`,
            isCorrect: false,
          });
        }
      } else if (d && typeof d === 'object') {
        const dCher = d.cherokee || '';
        const dPho = d.phonetic || '';
        if (dCher || dPho) {
          const dId = d.id || `distractor-${dIdx}`;
          optionsMap.set(dId, {
            id: dId,
            text: `${dCher} (${processPhonetic(dPho)})`,
            isCorrect: false,
          });
        }
      }
    });

    // If there are multiple blanks (i.e. correctPairs.length > 1), ensure we have distractors
    if (correctPairs.length > 1) {
      const correctCherokees = new Set(correctPairs.map((p) => p.cher.toLowerCase()));
      const correctPhonetics = new Set(correctPairs.map((p) => p.pho.toLowerCase()));

      const candidates = vocabList.filter((item) => {
        const itemCher = item.cherokee.replace(/[?.!,]/g, '').trim().toLowerCase();
        const itemPho = item.phonetic.replace(/[?.!,]/g, '').trim().toLowerCase();

        if (correctCherokees.has(itemCher) || correctPhonetics.has(itemPho)) {
          return false;
        }
        if (optionsMap.has(item.id)) {
          return false;
        }
        return item.type === 'word';
      });

      // Add up to 2 distractors from the vocabulary list
      const distractorsToAdd = candidates.slice(0, 2);
      distractorsToAdd.forEach((d) => {
        optionsMap.set(d.id, {
          id: d.id,
          text: `${d.cherokee} (${processPhonetic(d.phonetic)})`,
          isCorrect: false,
        });
      });
    }

    return Array.from(optionsMap.values()).sort((a, b) => a.text.localeCompare(b.text));
  }, [vocabList, module.data.globalDistractors, processPhonetic]);

  // Check if every step in this module generates <= 1 option
  const isCopyOnly = React.useMemo(() => {
    return module.data.steps.every((step) => {
      const { cherokee: maskCher, phonetic: maskPho } =
        step.maskedWordIndicesByField || { cherokee: [], phonetic: [] };
      const options = getStepOptions(
        step,
        step.prompt.cherokee,
        step.prompt.phonetic,
        maskCher,
        maskPho
      );
      return !options || options.length <= 1;
    });
  }, [module.data.steps, getStepOptions]);

  return (
    <div className={`module-section conversation-section ${isHidden ? 'no-print module-hidden' : ''}`}>
      <div className="module-header-controls no-print">
        <span className="module-type-badge">Dialogue Practice</span>
        <button
          type="button"
          className={`toggle-print-btn ${isHidden ? 'hidden-state' : 'visible-state'}`}
          onClick={onToggleVisibility}
          title={isHidden ? "Show module in print view" : "Hide module from print view"}
        >
          <span className="toggle-icon">{isHidden ? '❌ Hidden from Print' : '✓ Visible in Print'}</span>
        </button>
      </div>
      <h2 className="section-title">Dialogue Practice</h2>
      <p className="section-instruction no-print">
        {mode === 'worksheet'
          ? isCopyOnly
            ? 'Copy up the new words.'
            : 'Fill in the blanks by copying the correct target word from the options shown below onto the line.'
          : 'Answer Key: Correct answers are checked and underlined below.'}
      </p>

      <div className="conversation-thread">
        {module.data.steps.map((step) => {
          const { cherokee: maskCher, phonetic: maskPho } =
            step.maskedWordIndicesByField || { cherokee: [], phonetic: [] };

          const isUser = step.speaker === 'user';
          const options = getStepOptions(
            step,
            step.prompt.cherokee,
            step.prompt.phonetic,
            maskCher,
            maskPho
          );

          return (
            <div
              key={step.id}
              className={`conversation-bubble-row ${isUser ? 'bubble-right' : 'bubble-left'}`}
            >
              <div className="conversation-bubble-content">
                <div className="cherokee-line">
                  {renderFieldWithBlanks(step.prompt.cherokee, maskCher, isKey)}
                </div>
                <div className="phonetic-line">
                  {renderFieldWithBlanks(
                    processPhonetic(step.prompt.phonetic),
                    maskPho,
                    isKey
                  )}
                </div>
                <div className="english-translation-line">
                  {step.prompt.english}
                </div>

                {options && options.length > 0 && (
                  <div className="bubble-options">
                    <div className="options-list">
                      {options.map((opt) => {
                        const showChecked = isKey && opt.isCorrect;
                        return (
                          <label key={opt.id} className="option-item">
                            <span className={`option-checkbox ${showChecked ? 'checked' : ''}`}>
                              {showChecked ? '☑' : '☐'}
                            </span>
                            <span className={`option-text ${showChecked ? 'correct-highlight' : ''}`}>
                              {opt.text}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
