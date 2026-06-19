# Guidelines for AI Coding Agents (`agents.md`)

Welcome! This document provides context, style guidelines, and mandatory technical constraints for any AI coding agent modifying or expanding this codebase.

## ⚠️ Mandatory Technical Constraints

### 1. Verbatim Module Syntax (`verbatimModuleSyntax`)
This TypeScript compiler option is **strict** in this project.
* **Rule**: When importing a TypeScript type or interface, you **MUST** use the type-only import syntax.
* **Incorrect**:
  ```typescript
  import { MatchModule, LanguageItem } from '../types/lesson';
  ```
* **Correct**:
  ```typescript
  import type { MatchModule, LanguageItem } from '../types/lesson';
  ```
Failure to follow this rule will cause Vite to attempt compilation of types as runtime exports, resulting in browser `SyntaxError`s and a blank white page.

### 2. Print-View Styles (`@media print`)
When modifying typography, borders, or layout spacings:
* **Rule**: Always maintain `@media print` rules in [src/index.css](file:///Users/charlesmcvicker/code/print-view-lesson/src/index.css).
* Ensure any interactive menus, headers, or buttons are decorated with the `.no-print` class to hide them from the printer.
* Keep print backgrounds pure white (`#ffffff`) and print text high-contrast dark/black (`#000000`) to save user printer ink.

---

## 🎨 Layout and Render Design Principles

### 1. Language Hierarchy
For all Cherokee vocabulary and sentence renderings:
* **Syllabics** must be on **top** (in a larger, bold font).
* **Phonetic** pronunciation must be directly **underneath** (in a smaller, italic font).
* **English Translation** should be styled as supplemental text (either left/right aligned or clearly distinguished in columns).

### 2. Blank Spaces (`___`)
* When rendering fill-in-the-blank items for dialogues, represent the blank spaces with full underscores (e.g. `_________________`).
* Ensure they match the surrounding layout height so sentences do not break jaggedly onto new lines.

### 3. Match Module Scrambling
* To keep matching exercises challenging on paper, the English translation column is sorted alphabetically.
* This sort **must** remain stable and deterministic (use `React.useMemo` to sort based on the props rather than shuffling on every state change or print render).
