import type { Convention } from '../types';

export const convention: Convention = {
  id: 'effects-dependencies',
  label: 'React useEffect dependency discipline',
  category: 'effects',
  options: [
    {
      id: 'exhaustive',
      label: 'Exhaustive dependencies',
      value: `All useEffect hooks MUST include exhaustive dependencies.

\`\`\`tsx
// Correct - all dependencies listed
useEffect(() => {
  fetchUser(userId);
}, [userId]);

// Correct - stable references
const fetchUser = useCallback((id: string) => { ... }, []);
useEffect(() => {
  fetchUser(userId);
}, [fetchUser, userId]);
\`\`\`

Never omit dependencies to achieve a behavior. Refactor the code instead.`,
    },
    {
      id: 'eslint-plugin',
      label: 'eslint-plugin-react-hooks enforced',
      value: `Projects MUST use eslint-plugin-react-hooks to enforce exhaustive dependencies.

\`\`\`json
// .eslintrc
{
  "plugins": ["react-hooks"],
  "rules": {
    "react-hooks/exhaustive-deps": "error"
  }
}
\`\`\`

This rule MUST be treated as an error, not a warning. All reported issues MUST be fixed before merge.`,
    },
  ],
};
