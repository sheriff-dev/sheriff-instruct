import type { Convention } from '../types';

export const convention: Convention = {
  id: 'responsive-strategy',
  label: 'Tailwind responsive design approach',
  category: 'responsive',
  options: [
    {
      id: 'mobile-first',
      label: 'Mobile-first',
      value: `Responsive styles MUST follow mobile-first approach using min-width breakpoints.

\`\`\`tsx
<div className="
  text-sm
  md:text-base
  lg:text-lg
  xl:text-xl
">
  Mobile base, then scale up
</div>
\`\`\`

Default styles apply to mobile. Use sm:, md:, lg:, xl:, 2xl: for larger screens.

`
    },
    {
      id: 'desktop-first',
      label: 'Desktop-first',
      value: `Responsive styles MUST follow desktop-first approach using max-width breakpoints.

\`\`\`tsx
<div className="
  text-xl
  max-lg:text-lg
  max-md:text-base
  max-sm:text-sm
">
  Desktop base, then scale down
</div>
\`\`\`

Default styles apply to desktop. Use max-sm:, max-md:, max-lg:, max-xl: for smaller screens.

`
    },
  ],
};
