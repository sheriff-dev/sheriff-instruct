export * from './types';

export const technologies = {
  react: {
    label: 'React',
    description: 'React component and hook conventions',
    categories: ['components', 'hooks', 'state', 'effects', 'context', 'files', 'error-handling']
  },
  tailwind: {
    label: 'Tailwind CSS',
    description: 'Tailwind utility class conventions',
    categories: ['classes', 'colors', 'responsive', 'dark-mode', 'components', 'utilities', 'spacing']
  }
} as const;

export type TechnologyName = keyof typeof technologies;

export function loadTechnology(name: TechnologyName) {
  return import(`./${name}/index.js`);
}
