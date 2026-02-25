import type { Convention } from '../types';

export const convention: Convention = {
  id: 'error-boundaries',
  label: 'React error boundary usage',
  category: 'error-handling',
  options: [
    {
      id: 'required-route-level',
      label: 'Required at route level',
      value: `Error boundaries MUST wrap each route-level component.

\`\`\`tsx
// App.tsx
<Route path="/dashboard" element={
  <ErrorBoundary fallback={<DashboardError />}>
    <Dashboard />
  </ErrorBoundary>
} />

<Route path="/settings" element={
  <ErrorBoundary fallback={<SettingsError />}>
    <Settings />
  </ErrorBoundary>
} />
\`\`\`

`
    },
    {
      id: 'optional',
      label: 'Optional placement',
      value: `Error boundaries MAY be placed at any level where error recovery makes sense.

\`\`\`tsx
// Optional - use where appropriate
<ErrorBoundary fallback={<WidgetError />}>
  <ComplexWidget />
</ErrorBoundary>

// Not required at route level
<Route path="/dashboard" element={<Dashboard />} />
\`\`\`

Use error boundaries around components that might fail independently: data fetching, third-party integrations, complex rendering logic.`,
    },
  ],
};
