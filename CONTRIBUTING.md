# Contributing to sheriff-instruct

## What This Project Is

A machine-readable registry of coding conventions that can be composed into an AGENTS.md file.

- One file = one convention = one decision point
- Data-only, no execution logic
- Conventions are mutually exclusive options

---

## Adding a Convention

### 1. Choose the Technology Directory

Add your convention file to the appropriate technology directory:

- `react/` - React-specific conventions
- `tailwind/` - Tailwind CSS conventions
- Create a new directory if adding a new technology

### 2. Name the File

Pattern: `{category}.{convention-detail}.ts`

Examples:
- `components.filenames.ts` → category: `components`
- `hooks.naming.ts` → category: `hooks`
- `classes.order.ts` → category: `classes`

### 3. Create the Convention File

```typescript
import type { Convention } from '../types';

export const convention: Convention = {
  id: 'unique-kebab-case-id',
  label: 'Human readable label for the UI',
  category: 'category-name',
  options: [
    {
      id: 'option-id',
      label: 'Option Label',
      value: `Convention text emitted verbatim into AGENTS.md.

Use MUST/SHOULD for normative language.`,
    },
    {
      id: 'another-option',
      label: 'Another Option',
      value: `Alternative convention text.`,
    },
  ],
};
```

### 4. Update the Index

Add your convention to `{technology}/index.ts`:

```typescript
// Add export
export { convention as myConvention } from './category.my-convention';

// Add import
import { convention as myConvention } from './category.my-convention';

// Add to conventions object
export const reactConventions = {
  // ...existing
  myConvention,
};
```

### 5. Build and Verify

```bash
npm run build
```

---

## Adding a New Technology

### 1. Create the Directory

```bash
mkdir typescript
```

### 2. Create Convention Files

Add at least one convention file following the naming pattern.

### 3. Create the Index

`typescript/index.ts`:

```typescript
export { convention as namingConventions } from './naming.conventions';
// ...other exports

import { convention as namingConventions } from './naming.conventions';

export const typescriptConventions = {
  namingConventions,
};
```

### 4. Update Root Metadata

Edit `index.ts` to add your technology:

```typescript
export const technologies = {
  react: { ... },
  tailwind: { ... },
  typescript: {
    label: 'TypeScript',
    description: 'TypeScript language conventions',
    categories: ['naming', 'types', 'functions']
  }
} as const;
```

### 5. Update package.json Exports

Add your technology to the exports field:

```json
"exports": {
  ".": { ... },
  "./typescript": {
    "types": "./dist/typescript/index.d.ts",
    "import": "./dist/typescript/index.js"
  }
}
```

---

## Pull Request Guidelines

### Before Submitting

- [ ] Run `npm run build` successfully
- [ ] Follow the file naming convention: `category.detail.ts`
- [ ] Category in filename matches `category` field in convention
- [ ] Convention uses normative language (MUST, SHOULD)
- [ ] No subjective phrasing or "Benefits" sections
- [ ] Options are mutually exclusive

### PR Requirements

- **One convention per PR** - keep changes focused
- **Descriptive title** - e.g., "Add React component filenames convention"
- **Description** - briefly explain what convention this covers and why it's needed

### What Gets Merged

Conventions that represent:

- Real, commonly used practices
- Enforceable rules (not preferences)
- Clear, unambiguous requirements

### What Won't Be Merged

- Subjective or opinionated conventions
- Conventions with templating or variables
- Execution/validation logic
- Duplicate conventions

---

## Convention Writing Guidelines

### Use Normative Language

| Keyword | Meaning |
|---------|---------|
| MUST | Absolute requirement |
| MUST NOT | Absolute prohibition |
| SHOULD | Recommended but exceptions exist |
| SHOULD NOT | Not recommended but exceptions exist |

### Be Enforceable

Write conventions that an automated agent or linter could check:

✅ Good:

```
React component files MUST be named using TitleCase.
```

❌ Bad:

```
React component files should have clean names.
```

### Avoid Subjectivity

✅ Good:

```
Files MUST use .tsx extension for components.
```

❌ Bad:

```
Files should use .tsx for better clarity.
```

### No "Benefits" Sections

Keep conventions factual. Don't include persuasion.

✅ Good:

```
Components MUST use named exports.
```

❌ Bad:

```
Components MUST use named exports.

Benefits: Better tree-shaking, easier refactoring.
```

---

## Questions?

Open an issue for discussion before starting work on a new technology or complex convention.
