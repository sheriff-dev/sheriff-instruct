import type { Convention } from '../types';

export const convention: Convention = {
  id: 'dark-mode-method',
  label: 'Tailwind dark mode implementation',
  category: 'dark-mode',
  options: [
    {
      id: 'class',
      label: 'class strategy',
      value: `Dark mode MUST use the class strategy, toggled by a .dark class on a parent element.

\`\`\`js
// tailwind.config.js
module.exports = {
  darkMode: 'class',
};
\`\`\`

\`\`\`tsx
<html className="dark">
  <body>
    <div className="bg-white dark:bg-gray-900">
      Content
    </div>
  </body>
</html>
\`\`\`

Toggle with:
\`\`\`tsx
document.documentElement.classList.toggle('dark');
\`\`\`

`
    },
    {
      id: 'media',
      label: 'media strategy',
      value: `Dark mode MUST use the media strategy, following system preferences.

\`\`\`js
// tailwind.config.js
module.exports = {
  darkMode: 'media',
};
\`\`\`

\`\`\`tsx
<div className="bg-white dark:bg-gray-900">
  Content
</div>
\`\`\`

Dark mode activates automatically based on user's system preference (prefers-color-scheme).

`
    },
    {
      id: 'custom',
      label: 'Custom selector',
      value: `Dark mode MUST use a custom selector for integration with existing systems.

\`\`\`js
// tailwind.config.js
module.exports = {
  darkMode: ['class', 'theme-dark'],
  // or attribute selector
  darkMode: ['class', '[data-theme="dark"]'],
};
\`\`\`

\`\`\`tsx
<div data-theme="dark">
  <div className="bg-white dark:bg-gray-900">
    Content
  </div>
</div>
\`\`\`

`
    },
  ],
};
