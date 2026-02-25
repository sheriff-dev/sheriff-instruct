import type { Convention } from '../types';

export const convention: Convention = {
  id: 'classes-grouping',
  label: 'Tailwind multi-line formatting',
  category: 'classes',
  options: [
    {
      id: 'single-line',
      label: 'Single line',
      value: `Tailwind classes MUST be on a single line.

\`\`\`tsx
<button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
  Click me
</button>
\`\`\`

`
    },
    {
      id: 'multi-line-category',
      label: 'Multi-line by category',
      value: `Tailwind classes MUST be split across multiple lines, grouped by category.

\`\`\`tsx
<button className="
  flex items-center justify-center
  py-2 px-4
  h-10 w-auto
  text-white font-bold
  bg-blue-500 rounded-lg
  hover:bg-blue-700
">
  Click me
</button>
\`\`\`

`
    },
    {
      id: 'multi-line-breakpoint',
      label: 'Multi-line by breakpoint',
      value: `Tailwind classes MUST be split across lines, one per breakpoint.

\`\`\`tsx
<div className="
  flex flex-col
  md:flex-row md:items-center
  lg:flex-nowrap lg:justify-between
  xl:gap-8
">
  Content
</div>
\`\`\`

`
    },
  ],
};
