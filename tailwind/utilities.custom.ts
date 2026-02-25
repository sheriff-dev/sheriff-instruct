import type { Convention } from '../types';

export const convention: Convention = {
  id: 'custom-utilities',
  label: 'Tailwind custom utilities approach',
  category: 'utilities',
  options: [
    {
      id: 'config-plugins',
      label: 'tailwind.config.js plugins',
      value: `Custom utilities MUST be added via the plugins array in tailwind.config.js.

\`\`\`js
// tailwind.config.js
const plugin = require('tailwindcss/plugin');

module.exports = {
  plugins: [
    plugin(function ({ addUtilities, addComponents, e, config }) {
      addUtilities({
        '.text-shadow': {
          'text-shadow': '2px 2px 4px rgba(0, 0, 0, 0.1)',
        },
        '.text-shadow-lg': {
          'text-shadow': '4px 4px 8px rgba(0, 0, 0, 0.2)',
        },
      });
    }),
  ],
};
\`\`\`

\`\`\`tsx
<h1 className="text-shadow-lg">Shadowed Text</h1>
\`\`\`

`
    },
    {
      id: 'layer-utilities',
      label: '@layer utilities in CSS',
      value: `Custom utilities MUST be defined using @layer utilities in CSS files.

\`\`\`css
/* utilities.css */
@layer utilities {
  .text-shadow {
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
  }
  
  .text-shadow-lg {
    text-shadow: 4px 4px 8px rgba(0, 0, 0, 0.2);
  }
}
\`\`\`

\`\`\`tsx
<h1 className="text-shadow-lg">Shadowed Text</h1>
\`\`\`

`
    },
  ],
};
