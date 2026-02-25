import type { Convention } from '../types';

export const convention: Convention = {
  id: 'component-definition',
  label: 'React component definition style',
  category: 'components',
  options: [
    {
      id: 'arrow-function',
      label: 'Arrow function components',
      value: `React components MUST be defined as arrow functions.

\`\`\`tsx
const Button: React.FC<ButtonProps> = ({ label }) => {
  return <button>{label}</button>;
};
\`\`\``,
    },
    {
      id: 'function-declaration',
      label: 'Function declaration components',
      value: `React components MUST be defined using function declarations.

\`\`\`tsx
function Button({ label }: ButtonProps) {
  return <button>{label}</button>;
}
\`\`\``,
    },
    {
      id: 'export-default',
      label: 'Default export components',
      value: `React components MUST be defined and exported as default.

\`\`\`tsx
export default function Button({ label }: ButtonProps) {
  return <button>{label}</button>;
}
\`\`\``,
    },
  ],
};
