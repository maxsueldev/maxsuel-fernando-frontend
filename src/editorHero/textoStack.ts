type StackCategory =
  | "principal"
  | "fundamentos"
  | "bibliotecas"
  | "ferramentas";

type Stack = {
  name: string;
  category: StackCategory;
};

export const stack: Stack[] = [
  // Principal
  { name: "React", category: "principal" },
  { name: "TypeScript", category: "principal" },
  { name: "Tailwind CSS", category: "principal" },

  // Fundamentos
  { name: "HTML5", category: "fundamentos" },
  { name: "CSS3", category: "fundamentos" },
  { name: "JavaScript", category: "fundamentos" },

  // Bibliotecas e recursos
  { name: "React Router", category: "bibliotecas" },
  { name: "Context API", category: "bibliotecas" },
  { name: "React Hook Form", category: "bibliotecas" },
  { name: "Styled Components", category: "bibliotecas" },
  { name: "CSS Modules", category: "bibliotecas" },
  { name: "Material UI", category: "bibliotecas" },

  // Ferramentas e integração
  { name: "Git", category: "ferramentas" },
  { name: "GitHub", category: "ferramentas" },
  { name: "Vite", category: "ferramentas" },
  { name: "REST APIs", category: "ferramentas" },
  { name: "Firebase", category: "ferramentas" },
];
