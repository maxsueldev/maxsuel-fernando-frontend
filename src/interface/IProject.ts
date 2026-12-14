export interface IProject {
  number: string;
  title: string;
  category: string;
  description?: string;
  challenge?: string;
  technologies: string[];
  caseStudy?: string;
  github: string;
  demo?: string;
  image: string;
  filter: string[];
  relevance: string;
}
