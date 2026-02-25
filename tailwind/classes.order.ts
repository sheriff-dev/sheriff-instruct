import type { Convention } from '../types';

export const convention: Convention = {
  id: 'classes-order',
  label: 'Tailwind class ordering strategy',
  category: 'classes',
  options: [
    {
      id: 'alphabetical',
      label: 'Alphabetical order',
      value: `Tailwind classes MUST be ordered alphabetically.

\`\`\`tsx
<div className="bg-blue-500 flex h-10 p-4 text-white w-full">
\`\`\`

`
    },
    {
      id: 'by-category',
      label: 'By category (layout → visual)',
      value: `Tailwind classes MUST be ordered by category: layout → spacing → sizing → typography → visual.

\`\`\`tsx
<div className="
  flex items-center justify-center
  p-4 m-2
  h-10 w-full
  text-white text-lg font-bold
  bg-blue-500 rounded-lg shadow-md
">
\`\`\`

Category order:
1. Layout (flex, grid, position, display)
2. Flexbox/Grid alignment
3. Spacing (padding, margin)
4. Sizing (width, height)
5. Typography (font, text)
6. Visual (background, border, shadow)
7. Transforms/Animation
8. States (hover, focus)

`
    },
    {
      id: 'prettier-plugin',
      label: 'prettier-plugin-tailwindcss enforced',
      value: `Projects MUST use prettier-plugin-tailwindcss for automatic class ordering.

\`\`\`json
// .prettierrc
{
  "plugins": ["prettier-plugin-tailwindcss"]
}
\`\`\`

Do not manually order classes. The plugin handles ordering automatically.

`
    },
  ],
};
