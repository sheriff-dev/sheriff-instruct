import type { Convention } from '../types';

export const convention: Convention = {
  id: 'context-structure',
  label: 'React Context file organization',
  category: 'context',
  options: [
    {
      id: 'single-file',
      label: 'Single file',
      value: `Context definition, provider, and hook MUST be in a single file.

\`\`\`tsx
// AuthContext.tsx
const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const [user, setUser] = useState<User | null>(null);
  // ... provider logic
  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
\`\`\`

`
    },
    {
      id: 'provider-hook-split',
      label: 'Provider and hook split',
      value: `Context MUST be split into separate files for provider and hook exports.

\`\`\`
context/
  Auth/
    AuthContext.ts        # Context definition
    AuthProvider.tsx      # Provider component
    useAuth.ts            # Hook export
    index.ts              # Public exports
\`\`\`

\`\`\`tsx
// index.ts
export { AuthProvider } from './AuthProvider';
export { useAuth } from './useAuth';
// Context not exported - internal only
\`\`\`

`
    },
  ],
};
