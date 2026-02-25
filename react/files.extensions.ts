import type { Convention } from '../types';

export const convention: Convention = {
  id: 'file-extensions',
  label: 'React file extension convention',
  category: 'files',
  options: [
    {
      id: 'tsx-only',
      label: '.tsx for all component files',
      value: `All React component files MUST use .tsx extension regardless of JSX content.

\`\`\`
components/
  Button.tsx
  Card.tsx
  utils.ts        # Non-component utilities
  types.ts        # Type definitions
\`\`\`

`
    },
    {
      id: 'tsx-ts-split',
      label: '.tsx for JSX, .ts for logic',
      value: `Files MUST use .tsx only when they contain JSX, .ts otherwise.

\`\`\`
components/
  Button.tsx      # Contains JSX
  Card.tsx        # Contains JSX
  buttonUtils.ts  # No JSX - helper functions
  card.types.ts   # No JSX - type definitions
\`\`\`

`
    },
  ],
};
