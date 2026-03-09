import { technology as reactTechnology } from "./react/metadata";
import { technology as tailwindTechnology } from "./tailwind/metadata";
import { TechnolgyExport } from "./types";

export * from "./types";

export const technologies = {
  react: reactTechnology,
  tailwind: tailwindTechnology,
};

export type TechnologyName = keyof typeof technologies;

export async function loadTechnology(name: TechnologyName): Promise<TechnolgyExport> {
  const [{ conventions }, { technology }] = await Promise.all([
    import(`./${name}/index.js`),
    import(`./${name}/metadata.js`),
  ]);
  return { technology, conventions };
}
