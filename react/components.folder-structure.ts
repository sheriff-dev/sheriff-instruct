import type { Convention } from '../types';

export const convention: Convention = {
  id: 'component-folder-structure',
  label: 'React component folder organization',
  category: 'components',
  options: [
    {
      id: 'flat',
      label: 'Flat structure',
      value: `All component files MUST live in a single flat directory.

\`\`\`
src/
  components/
    Button.tsx
    Card.tsx
    Modal.tsx
    Input.tsx
\`\`\`

`
    },
    {
      id: 'folder-per-component',
      label: 'Folder per component',
      value: `Each component MUST have its own folder containing related files.

\`\`\`
src/
  components/
    Button/
      index.ts
      Button.tsx
      Button.styles.ts
      Button.test.tsx
      Button.types.ts
    Card/
      index.ts
      Card.tsx
      Card.styles.ts
\`\`\`

`
    },
    {
      id: 'by-feature',
      label: 'Organize by feature',
      value: `Components MUST be organized by feature domain, not by type.

\`\`\`
src/
  features/
    auth/
      components/
        LoginForm.tsx
        RegisterForm.tsx
      hooks/
        useAuth.ts
    dashboard/
      components/
        StatsCard.tsx
        RecentActivity.tsx
  components/        # Shared components only
    Button.tsx
    Input.tsx
\`\`\`

`
    },
  ],
};
