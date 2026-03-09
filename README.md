# sheriff-instruct

A machine-readable registry of coding conventions that can be composed into an AGENTS.md file.

- One file = one convention = one decision point
- Data-only, no execution logic
- Conventions are mutually exclusive options

## Installation

```bash
npm install @sheriff-dev/instruct
pnpm install @sheriff-dev/instruct
yarn add @sheriff-dev/instruct
```

## Usage

To use the library, import the `technologies` object to see available technologies and the `loadTechnology` function to load a technology's conventions:

```typescript
import { technologies, loadTechnology } from "@sheriff-dev/instruct";

// List available technologies
console.log(Object.keys(technologies)); // ['react', 'tailwind']

// Load a technology's conventions
const { technology, conventions } = await loadTechnology("react");

console.log(technology);
// { name: 'React', description: '...', categories: [...] }

console.log(conventions);
// { componentFilenames: { id, label, options: [...] }, ... }
```

We currently host a version at [https://sheriff.dev/instruct](https://sheriff.dev/instruct) that can be used directly in the browser or via fetch.

You can use this package to implement your own interface for selecting conventions and generating an AGENTS.md file, or to build tools that integrate with the conventions registry.

## Convention Structure

Each convention has mutually exclusive options:

```typescript
interface Convention {
  id: string; // Unique kebab-case identifier
  label: string; // Human-readable label
  category?: string; // Grouping category
  options: ConventionOption[];
}

interface ConventionOption {
  id: string; // Option identifier
  label: string; // Human-readable label
  value: string; // Convention text for AGENTS.md
}
```

## Available Technologies

- **react** - React-specific conventions
- **tailwind** - Tailwind CSS conventions

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines on adding conventions or new technologies.

## License

MIT
