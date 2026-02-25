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
}
