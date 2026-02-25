import type { Convention } from '../types';

export const convention: Convention = {
  id: 'component-filenames',
  label: 'React component filename convention',
  category: 'components',
  options: [
    {
      id: 'title-case',
      label: 'TitleCase filenames',
      value: `React component files MUST be named using TitleCase.

Examples:
- Button.tsx
- UserProfile.tsx`,
    },
    {
      id: 'kebab-case',
      label: 'kebab-case filenames',
      value: `React component files MUST be named using kebab-case.

Examples:
- button.tsx
- user-profile.tsx`,
    },
  ],
};
