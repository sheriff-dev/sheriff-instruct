import type { Convention } from '../types';

export const convention: Convention = {
  id: 'spacing-scale',
  label: 'Tailwind spacing scale usage',
  category: 'spacing',
  options: [
    {
      id: 'tailwind-defaults',
      label: 'Tailwind default scale only',
      value: `Spacing MUST use Tailwind's default scale values only.

Available values: 0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 72, 80, 96

\`\`\`tsx
<div className="p-4 m-2 gap-8">
  Uses 4, 2, and 8 from the scale
</div>
\`\`\`

`
    },
    {
      id: 'custom-scale',
      label: 'Extended custom scale',
      value: `Projects MUST extend the default spacing scale with custom values.

\`\`\`js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
    },
  },
};
\`\`\`

\`\`\`tsx
<div className="p-18 m-128">
  Custom spacing values
</div>
\`\`\`

`
    },
  ],
};
