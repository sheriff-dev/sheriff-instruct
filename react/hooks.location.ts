import type { Convention } from '../types';

export const convention: Convention = {
  id: 'hooks-location',
  label: 'React custom hook file location',
  category: 'hooks',
  options: [
    {
      id: 'hooks-folder',
      label: 'Dedicated hooks folder',
      value: `All custom hooks MUST be placed in a dedicated hooks directory.

\`\`\`
src/
  hooks/
    useAuth.ts
    useLocalStorage.ts
    useFetch.ts
    index.ts
\`\`\`

`
    },
    {
      id: 'colocated',
      label: 'Co-located with component',
      value: `Custom hooks MUST be placed in the same file or folder as the component that uses them.

\`\`\`
src/
  components/
    UserProfile/
      UserProfile.tsx
      useUserProfile.ts    # Hook only used here
      index.ts
\`\`\`

`
    },
    {
      id: 'by-feature',
      label: 'Organize by feature',
      value: `Custom hooks MUST be placed within their corresponding feature directory.

\`\`\`
src/
  features/
    auth/
      hooks/
        useAuth.ts
        useLogin.ts
      components/
        LoginForm.tsx
    dashboard/
      hooks/
        useDashboardStats.ts
      components/
        Dashboard.tsx
\`\`\`

`
    },
  ],
};
