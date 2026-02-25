import type { Convention } from '../types';

export const convention: Convention = {
  id: 'components-extraction',
  label: 'Tailwind component extraction threshold',
  category: 'components',
  options: [
    {
      id: 'never',
      label: 'Never extract (utility-first)',
      value: `Never extract Tailwind classes into CSS components. Apply utilities directly in markup.

\`\`\`tsx
// Always use utilities directly
<button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
  Button
</button>

// Even if repeated - keep utilities visible
<button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
  Another Button
</button>
\`\`\`

`
    },
    {
      id: 'repeat-2x',
      label: 'Extract after 2 repetitions',
      value: `Extract component classes when the same utility combination appears 2 or more times.

\`\`\`css
/* components.css */
@layer components {
  .btn-primary {
    @apply bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded;
  }
}
\`\`\`

\`\`\`tsx
<button className="btn-primary">Button</button>
<button className="btn-primary">Another Button</button>
\`\`\`

`
    },
    {
      id: 'repeat-3x',
      label: 'Extract after 3 repetitions',
      value: `Extract component classes when the same utility combination appears 3 or more times.

Keep as utilities for 1-2 uses:
\`\`\`tsx
<button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
  Button
</button>
\`\`\`

Extract after 3+ uses:
\`\`\`css
@layer components {
  .btn-primary {
    @apply bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded;
  }
}
\`\`\`

`
    },
  ],
};
