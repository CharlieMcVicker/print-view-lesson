# Cherokee Lesson Worksheet Print-View Generator

This project is a React and TypeScript application built with Vite to transform lesson data JSON payloads from an online Cherokee lesson builder into beautifully formatted, high-contrast, print-ready paper worksheets and study guides.

## Features

- **Dual Modes (with Live Toggle)**:
  - 📝 **Student Worksheet**: Generates print sheets with handwriting blank spaces (`_______`) for missing vocabulary in dialogue and empty choice parentheses `(     )` for scramble-matched terms.
  - 🔑 **Answer Key**: Generates identical sheets but automatically fills in the answers (underlining missing words in dialogue and inserting the correct letter choice for matching terms).
- **Print Optimization**: Includes `@media print` CSS configurations to automatically hide screen UI controls, normalize backgrounds to standard white, optimize inks, and format the sheets elegantly for paper printouts.
- **Bilingual Visual System**: Renders Cherokee syllabics prominently on top of phonetic translations, with English definitions left/right aligned for maximum reading ease.

---

## Technical Stack & Configuration

- **Core**: React 19 + TypeScript (Vite bundler)
- **Styling**: Pure vanilla CSS ([src/index.css](file:///Users/charlesmcvicker/code/print-view-lesson/src/index.css)) for high customizability and native `@media print` support.
- **Critical Compilation Flags**: 
  - `verbatimModuleSyntax` is enabled in `tsconfig.json`. All type imports from [src/types/lesson.ts](file:///Users/charlesmcvicker/code/print-view-lesson/src/types/lesson.ts) **must** use type-only imports:
    ```typescript
    import type { LessonFile } from './types/lesson';
    ```

---

## Project Structure

```bash
print-view-lesson/
├── sample-lesson.json    # Original input lesson data
├── src/
│   ├── sample-lesson.json# Copied JSON for import safety in Vite
│   ├── types/
│   │   └── lesson.ts     # Complete TypeScript model of the JSON schema
│   ├── components/
│   │   ├── WorksheetHeader.tsx        # Print header (Name/Date) & Controls
│   │   ├── ContextModuleView.tsx      # Renders reading passages
│   │   ├── ConversationModuleView.tsx # Renders dialogue exercises with blanks
│   │   └── MatchModuleView.tsx        # Renders matching columns (scrambled)
│   ├── App.tsx           # Entry point and layout dispatcher
│   └── index.css         # Print layout rules and typography
```

---

## Getting Started

### Development Server
Run the local Vite development server:
```bash
npm run dev
```

### Production Build
Validate the types and compile the optimized print asset package:
```bash
npm run build
```
