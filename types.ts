export interface ConventionOption {
  id: string;
  label: string;
  value: string;
}

export interface Convention {
  id: string;
  label: string;
  category?: string;
  options: ConventionOption[];
  multiple?: boolean;
}

export interface ConventionMap {
  [key: string]: Convention;
}

export interface TechnolgyExport {
  technology: Technology;
  conventions: ConventionMap;
}

export interface Technology {
  name: string;
  description: string;
  categories: string[];
}
