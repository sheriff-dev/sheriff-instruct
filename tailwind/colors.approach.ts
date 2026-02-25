import type { Convention } from '../types';

export const convention: Convention = {
  id: 'colors-approach',
  label: 'Tailwind color usage approach',
  category: 'colors',
  options: [
    {
      id: 'palette-classes',
      label: 'Tailwind palette classes',
      value: `Colors MUST use Tailwind's built-in palette classes.

\`\`\`tsx
<div className="bg-blue-500 text-gray-900 border-slate-200">
\`\`\`

Use Tailwind's default color palette: slate, gray, zinc, neutral, stone, red, orange, amber, yellow, lime, green, emerald, teal, cyan, sky, blue, indigo, violet, purple, fuchsia, pink, rose.

`
    },
    {
      id: 'custom-colors',
      label: 'Custom colors in config',
      value: `Projects MUST define custom colors in tailwind.config.js.

\`\`\`js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f9ff',
          500: '#3b82f6',
          900: '#1e3a8a',
        },
      },
    },
  },
};
\`\`\`

\`\`\`tsx
<div className="bg-brand-500 text-brand-900">
\`\`\`

`
    },
    {
      id: 'css-variables',
      label: 'CSS variables for theming',
      value: `Colors MUST be defined using CSS variables for dynamic theming.

\`\`\`css
/* globals.css */
:root {
  --color-primary: 59 130 246;
  --color-secondary: 139 92 246;
}

[data-theme="dark"] {
  --color-primary: 96 165 250;
  --color-secondary: 167 139 250;
}
\`\`\`

\`\`\`js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: 'rgb(var(--color-primary) / <alpha-value>)',
        secondary: 'rgb(var(--color-secondary) / <alpha-value>)',
      },
    },
  },
};
\`\`\`

`
    },
  ],
};
