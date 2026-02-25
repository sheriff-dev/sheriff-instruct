import type { Convention } from '../types';

export const convention: Convention = {
  id: 'hooks-naming',
  label: 'React custom hook naming',
  category: 'hooks',
  options: [
    {
      id: 'use-prefix-required',
      label: 'use prefix required',
      value: `All custom hooks MUST be named with the "use" prefix.

\`\`\`tsx
// Correct
const useAuth = () => { ... };
const useLocalStorage = () => { ... };
const useFetchUser = () => { ... };

// Incorrect
const auth = () => { ... };
const getLocalStorage = () => { ... };
const fetchUser = () => { ... };
\`\`\`

`
    },
    {
      id: 'relaxed',
      label: 'Relaxed naming',
      value: `Custom hooks SHOULD use the "use" prefix when they use other hooks, but it is not required for utility functions.

\`\`\`tsx
// Hooks that use React hooks - use prefix
const useAuth = () => {
  const [user, setUser] = useState(null);
  return { user, setUser };
};

// Utility functions - no prefix required
const formatDate = (date: Date) => { ... };
const calculateTotal = (items: Item[]) => { ... };
\`\`\`

`
    },
  ],
};
