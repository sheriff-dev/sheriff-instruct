import type { Convention } from '../types';

export const convention: Convention = {
  id: 'component-children-prop',
  label: 'React children prop typing',
  category: 'components',
  options: [
    {
      id: 'reactnode',
      label: 'ReactNode type',
      value: `Components accepting children MUST use ReactNode type.

\`\`\`tsx
interface CardProps {
  children: React.ReactNode;
  title: string;
}

const Card = ({ children, title }: CardProps) => { ... };
\`\`\`

`
    },
    {
      id: 'propswithchildren',
      label: 'PropsWithChildren utility',
      value: `Components accepting children MUST use PropsWithChildren utility type.

\`\`\`tsx
interface CardProps {
  title: string;
}

const Card = ({ children, title }: PropsWithChildren<CardProps>) => { ... };
\`\`\`

`
    },
    {
      id: 'fc',
      label: 'FC with generic',
      value: `Components MUST be typed using FC or FunctionComponent generic.

\`\`\`tsx
interface CardProps {
  title: string;
}

const Card: FC<CardProps> = ({ children, title }) => { ... };
\`\`\`

`
    },
  ],
};
