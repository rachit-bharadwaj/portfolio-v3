export type DSAProblem = {
  id: string;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  category: string;
  tags: string[];
  description: string;
  code: string;
  language: string;
  platform?: string;
  link?: string;
  problemUrl?: string;
};
