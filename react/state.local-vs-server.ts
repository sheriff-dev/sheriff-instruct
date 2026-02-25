import type { Convention } from '../types';

export const convention: Convention = {
  id: 'state-local-vs-server',
  label: 'React state management split',
  category: 'state',
  options: [
    {
      id: 'react-state-for-local',
      label: 'React state for local, external for server',
      value: `State MUST be split between React primitives for local UI state and external libraries for server state.

\`\`\`
Local UI State (useState, useReducer):
- Form inputs
- Modal open/closed
- Toggle states
- Temporary UI selections

Server State (React Query, SWR, Apollo):
- API data
- Cached responses
- Optimistic updates
- Real-time data
\`\`\`

`
    },
    {
      id: 'global-store-for-all',
      label: 'Global store for all state',
      value: `All application state MUST be managed through a global store (Redux, Zustand, etc.).

\`\`\`tsx
// All state goes through the store
const { user, modalOpen, formData } = useAppStore();

// Even local UI state
const setModalOpen = useAppStore(state => state.setModalOpen);
\`\`\`

`
    },
  ],
};
