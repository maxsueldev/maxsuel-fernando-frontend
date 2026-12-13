import usersRestImage from "../assets/users-rest-api.png";
import wikiMoviesImage from "../assets/wiki-movies.png";
import expensesBankImage from "../assets/expenses-bank.png";
import ecommerceImage from "../assets/ecommerce-products.png";

export interface Project {
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  github: string;
  demo?: string;
  image: string;
  filter: string[];
  relevance: string;
}

export const projects: Project[] = [
  // Principais
  {
    number: "01",
    title: "Users REST-API",
    category: "Full-Stack / Front-End",
    description:
      "Sistema web com autenticação JWT, consumo de API REST, gerenciamento de usuários e rotas protegidas.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "JWT"],
    github: "https://github.com/maxsueldev/UsersREST-API",
    demo: "https://users-rest-api.vercel.app/",
    image: usersRestImage,
    filter: ["React", "TypeScript", "Tailwind", "APIs", "React Router"],
    relevance: "principal",
  },
  {
    number: "02",
    title: "Expenses Bank",
    category: "Front-End / Firebase",
    description:
      "Aplicação com autenticação e armazenamento de dados utilizando Firebase.",
    technologies: ["React", "TypeScript", "Firebase", "Context API"],
    github: "https://github.com/maxsueldev/expenses-bank",
    demo: "https://expenses-bank-max.vercel.app",
    image: expensesBankImage,
    filter: ["React", "TypeScript", "Context API", "React Router"],
    relevance: "principal",
  },

  //Secundários

  {
    number: "03",
    title: "Ecommerce Products",
    category: "Front-End",
    description:
      "Aplicação de e-commerce com catálogo de produtos e gerenciamento de carrinho.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Context API",
      "Fetch API",
    ],
    github: "https://github.com/maxsueldev/Ecommerce-Products",
    demo: "https://ecommerce-products-max.vercel.app",
    image: ecommerceImage,
    filter: ["React", "TypeScript", "Tailwind", "Context API", "React Router"],
    relevance: "secundario",
  },
  {
    number: "04",
    title: "WikiMovies",
    category: "Front-End",
    description:
      "Aplicação de consulta de filmes com integração à TMDB API, pesquisa e paginação de resultados.",
    technologies: [
      "React",
      "TypeScript",
      "Context API",
      "React Router",
      "CSS Modules",
    ],
    github: "https://github.com/maxsueldev/WikiMovies",
    demo: "https://wiki-movies-max.vercel.app/",
    image: wikiMoviesImage,
    filter: [
      "React",
      "TypeScript",
      "Context API",
      "React Router",
      "CSS Modules",
    ],
    relevance: "secundario",
  },
  {
    number: "05",
    title: "Ecommerce Products",
    category: "Front-End",
    description:
      "Aplicação de e-commerce com catálogo de produtos e gerenciamento de carrinho.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Context API",
      "Fetch API",
    ],
    github: "https://github.com/maxsueldev/Ecommerce-Products",
    demo: "https://ecommerce-products-max.vercel.app",
    image: ecommerceImage,
    filter: ["React", "TypeScript", "Tailwind", "Context API", "React Router"],
    relevance: "secundario",
  },
  {
    number: "06",
    title: "WikiMovies",
    category: "Front-End",
    description:
      "Aplicação de consulta de filmes com integração à TMDB API, pesquisa e paginação de resultados.",
    technologies: [
      "React",
      "TypeScript",
      "Context API",
      "React Router",
      "CSS Modules",
    ],
    github: "https://github.com/maxsueldev/WikiMovies",
    demo: "https://wiki-movies-max.vercel.app/",
    image: wikiMoviesImage,
    filter: [
      "React",
      "TypeScript",
      "Context API",
      "React Router",
      "CSS Modules",
    ],
    relevance: "secundario",
  },

  // Complementares

  {
    number: "07",
    title: "Users REST-API",
    category: "Full-Stack / Front-End",
    description:
      "Sistema web com autenticação JWT, consumo de API REST, gerenciamento de usuários e rotas protegidas.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "JWT"],
    github: "https://github.com/maxsueldev/UsersREST-API",
    demo: "https://users-rest-api.vercel.app/",
    image: usersRestImage,
    filter: ["React", "TypeScript", "Tailwind", "APIs", "React Router"],
    relevance: "complementar",
  },
  {
    number: "08",
    title: "Expenses Bank",
    category: "Front-End / Firebase",
    description:
      "Aplicação com autenticação e armazenamento de dados utilizando Firebase.",
    technologies: ["React", "TypeScript", "Firebase", "Context API"],
    github: "https://github.com/maxsueldev/expenses-bank",
    demo: "https://expenses-bank-max.vercel.app",
    image: expensesBankImage,
    filter: ["React", "TypeScript", "Context API", "React Router"],
    relevance: "complementar",
  },
  {
    number: "09",
    title: "Products",
    category: "Front-End",
    description:
      "Aplicação de e-commerce com catálogo de produtos e gerenciamento de carrinho.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Context API",
      "Fetch API",
    ],
    github: "https://github.com/maxsueldev/Ecommerce-Products",
    demo: "https://ecommerce-products-max.vercel.app",
    image: ecommerceImage,
    filter: ["React", "TypeScript", "Tailwind", "Context API", "React Router"],
    relevance: "complementar",
  },
  {
    number: "10",
    title: "WikiMovies",
    category: "Front-End",
    description:
      "Aplicação de consulta de filmes com integração à TMDB API, pesquisa e paginação de resultados.",
    technologies: [
      "React",
      "TypeScript",
      "Context API",
      "React Router",
      "CSS Modules",
    ],
    github: "https://github.com/maxsueldev/WikiMovies",
    demo: "https://wiki-movies-max.vercel.app/",
    image: wikiMoviesImage,
    filter: [
      "React",
      "TypeScript",
      "Context API",
      "React Router",
      "CSS Modules",
    ],
    relevance: "complementar",
  },
  {
    number: "11",
    title: "Products",
    category: "Front-End",
    description:
      "Aplicação de e-commerce com catálogo de produtos e gerenciamento de carrinho.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Context API",
      "Fetch API",
    ],
    github: "https://github.com/maxsueldev/Ecommerce-Products",
    demo: "https://ecommerce-products-max.vercel.app",
    image: ecommerceImage,
    filter: ["React", "TypeScript", "Tailwind", "Context API", "React Router"],
    relevance: "complementar",
  },
  {
    number: "12",
    title: "WikiMovies",
    category: "Front-End",
    description:
      "Aplicação de consulta de filmes com integração à TMDB API, pesquisa e paginação de resultados.",
    technologies: [
      "React",
      "TypeScript",
      "Context API",
      "React Router",
      "CSS Modules",
    ],
    github: "https://github.com/maxsueldev/WikiMovies",
    demo: "https://wiki-movies-max.vercel.app/",
    image: wikiMoviesImage,
    filter: [
      "React",
      "TypeScript",
      "Context API",
      "React Router",
      "CSS Modules",
    ],
    relevance: "complementar",
  },
  {
    number: "13",
    title: "Users REST-API",
    category: "Full-Stack / Front-End",
    description:
      "Sistema web com autenticação JWT, consumo de API REST, gerenciamento de usuários e rotas protegidas.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "JWT"],
    github: "https://github.com/maxsueldev/UsersREST-API",
    demo: "https://users-rest-api.vercel.app/",
    image: usersRestImage,
    filter: ["React", "TypeScript", "Tailwind", "APIs", "React Router"],
    relevance: "complementar",
  },
  {
    number: "14",
    title: "Expenses Bank",
    category: "Front-End / Firebase",
    description:
      "Aplicação com autenticação e armazenamento de dados utilizando Firebase.",
    technologies: ["React", "TypeScript", "Firebase", "Context API"],
    github: "https://github.com/maxsueldev/expenses-bank",
    demo: "https://expenses-bank-max.vercel.app",
    image: expensesBankImage,
    filter: ["React", "TypeScript", "Context API", "React Router"],
    relevance: "complementar",
  },
];
