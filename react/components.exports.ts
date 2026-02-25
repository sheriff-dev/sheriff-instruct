import type { Convention } from '../types';

export const convention: Convention = {
  id: 'component-exports',
  label: 'React component export style',
  category: 'components',
  options: [
    {
      id: 'named',
      label: 'Named exports only',
      value: `React components MUST use named exports.

\`\`\`tsx
export const Button = () => { ... };
// or
export function Button() { ... }
\`\`\`

`
    },
    {
      id: 'default',
      label: 'Default exports only',
      value: `React components MUST use default exports.

\`\`\`tsx
export default function Button() { ... }
// or
const Button = () => { ... };
export default Button;
\`\`\`

`
    },
    {
      id: 'both-barrel',
      label: 'Both with barrel exports',
      value: `React components MUST export both named and default, with barrel file re-exports.

\`\`\`tsx
// Button.tsx
export function Button() { ... }
export default Button;

// components/index.ts
export { Button } from './Button';
export { Card } from './Card';
\`\`\`

`
    },
  ],
};
