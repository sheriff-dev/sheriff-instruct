import type { Convention } from '../types';

export const convention: Convention = {
  id: 'component-props-type',
  label: 'React component props type definition',
  category: 'components',
  options: [
    {
      id: 'interface',
      label: 'interface',
      value: `Component props MUST be defined using TypeScript interfaces.

\`\`\`tsx
interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

const Button = ({ label, onClick, disabled }: ButtonProps) => { ... };
\`\`\`

`
    },
    {
      id: 'type',
      label: 'type alias',
      value: `Component props MUST be defined using TypeScript type aliases.

\`\`\`tsx
type ButtonProps = {
  label: string;
  onClick: () => void;
  disabled?: boolean;
};

const Button = ({ label, onClick, disabled }: ButtonProps) => { ... };
\`\`\`

`
    },
  ],
};
