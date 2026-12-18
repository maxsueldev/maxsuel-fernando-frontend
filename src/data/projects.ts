import usersRestImage from "../assets/projects/users-rest-api.png";
import wikiMoviesImage from "../assets/projects/wiki-movies.png";
import expensesBankImage from "../assets/projects/expenses-bank.png";
import ecommerceImage from "../assets/projects/ecommerce-products.png";
import portfolioFrontend from "../assets/projects/portfolio-frontend.png";
import gitfolio from "../assets/projects/gitfolio.png";
import pomodoroCRUD from "../assets/projects/pomodoro-crud.png";
import climaTempoAPI from "../assets/projects/clima-tempo-api.png";
import vamosMudarOMundo from "../assets/projects/vamos-mudar-o-mundo.png";
import blogVamosMudarOMundo from "../assets/projects/blog-vamos-mudar-o-mundo.png";
import escolaCreative from "../assets/projects/escola-creative.png";
import parallaxEffect from "../assets/projects/parallax-effect.png";
import relogioDigital from "../assets/projects/relogio-digital.png";
import dominoJS from "../assets/projects/domino-js.png";
import type { IProject } from "../interface/IProject";

export const projects: IProject[] = [
  // Principais
  {
    number: "01",
    title: "Users REST-API",
    category: "Full-Stack / Front-End",
    description:
      "Sistema de gerenciamento de usuários com operações CRUD, integrada a uma API REST desenvolvida para fornecer e manipular os dados. Possui sistema de cadastro, login e autenticação com JWT, além de rotas protegidas no Back-End para controle de acesso. A interface também conta com paginação de usuários e notificações de feedback utilizando Material UI.",
    challenge:
      "Integrar as funcionalidades do Back-End à aplicação Front-End, garantindo uma experiência consistente durante as operações de gerenciamento de usuários.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "React Router",
      "JWT",
      "Material UI",
    ],
    caseStudy: "#studyCase",
    github: "https://github.com/maxsueldev/UsersREST-API",
    demo: "https://users-rest-api.vercel.app/",
    image: usersRestImage,
    filter: ["React", "TypeScript", "Tailwind", "API"],
    relevance: "principal",
  },
  {
    number: "02",
    title: "Expenses Bank",
    category: "Front-End / Firebase",
    description:
      "Aplicação de controle financeiro pessoal que permite acompanhar o saldo total e visualizar as últimas transações por meio de um painel de resumo. Possui funcionalidades para cadastro e gerenciamento de despesas e receitas, além de uma tela de extrato para consulta das movimentações financeiras. Conta com sistema de login e cadastro, autenticação integrada ao Firebase e opção de acesso com conta Google.",
    challenge:
      "Garantir a integração entre os dados armazenados no Firebase e a interface da aplicação, de modo que as operações realizadas pelo usuário fossem persistidas e refletidas corretamente no saldo, no painel de transações e no extrato financeiro.",
    technologies: [
      "React",
      "TypeScript",
      "Firebase",
      "Context API",
      "React Router",
      "CSS Modules",
    ],
    caseStudy: "#studyCase",
    github: "https://github.com/maxsueldev/expenses-bank",
    demo: "https://expenses-bank-max.vercel.app",
    image: expensesBankImage,
    filter: ["React", "TypeScript", "Context API", "CSS Modules"],
    relevance: "principal",
  },

  //Secundários

  {
    number: "03",
    title: "Portfólio Front-End",
    category: "Front-End",
    description:
      "Portfólio pessoal com foco em responsividade, componentização e reutilização de código. Utiliza Motion para criar animações e transições. A exibição dinâmica dos projetos é realizada com map e filter, permitindo organizar e apresentar os conteúdos de acordo com os filtros selecionados.",
    challenge:
      "Desenvolver um editor de código animado para a seção Hero, utilizando IA como apoio na concepção e implementação da solução, além de estruturar a apresentação dos projetos em diferentes layouts de Grid, adaptando a disposição dos cards conforme sua relevância e organização visual.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Motion"],
    caseStudy: "#studyCase",
    github: "https://github.com/maxsueldev/maxsuel-fernando-frontend",
    demo: "https://maxsuel-fernando-frontend.vercel.app/",
    image: portfolioFrontend,
    filter: ["React", "TypeScript", "Tailwind"],
    relevance: "secundario",
  },
  {
    number: "04",
    title: "Gitfolio",
    category: "Front-End",
    description:
      "Aplicação que consome a API do GitHub para consultar e exibir informações de perfis e seus respectivos repositórios. Utiliza Context API para gerenciamento e compartilhamento de estados, permitindo pesquisar e filtrar repositórios por nome, descrição, linguagem de programação e disponibilidade de homepage, além de organizar os resultados por meio de paginação dinâmica.",
    challenge:
      "Implementar uma lógica de filtragem combinada e paginação dos repositórios, garantindo que os resultados fossem atualizados corretamente conforme os critérios selecionados e que a navegação entre páginas acompanhasse as alterações nos filtros. Para a lógica da paginação, contei com o auxílio do ChatGPT na compreensão e implementação das regras de exibição dos números das páginas e das reticências",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Context API",
      "Fetch API",
    ],
    caseStudy: "#studyCase",
    github: "https://github.com/maxsueldev/gitfolio",
    demo: "https://gitfolio-profile.vercel.app/",
    image: gitfolio,
    filter: ["React", "TypeScript", "Tailwind", "Context API"],
    relevance: "secundario",
  },
  {
    number: "05",
    title: "Ecommerce Products",
    category: "Front-End",
    description:
      "Aplicação de e-commerce com catálogo de produtos carregados dinamicamente por meio de uma API REST. Permite explorar os produtos disponíveis e gerenciar o carrinho de compras, com atualização das quantidades e dos itens selecionados. Utiliza Context API para compartilhar e controlar o estado do carrinho entre diferentes componentes da aplicação.",
    challenge:
      "Implementar o gerenciamento global do carrinho de compras utilizando Context API, garantindo que os diferentes componentes da aplicação compartilhassem e atualizassem as informações dos produtos selecionados de forma consistente.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Context API",
      "React Router",
      "Fetch API",
    ],
    caseStudy: "#studyCase",
    github: "https://github.com/maxsueldev/Ecommerce-Products",
    demo: "https://ecommerce-products-max.vercel.app",
    image: ecommerceImage,
    filter: ["React", "TypeScript", "Tailwind", "Context API"],
    relevance: "secundario",
  },
  {
    number: "06",
    title: "WikiMovies",
    category: "Front-End",
    description:
      "Aplicação para explorar e consultar informações sobre filmes, integrada à API do The Movie Database (TMDB). Permite visualizar filmes populares, pesquisar títulos, navegar pelos resultados com paginação e acessar páginas com informações detalhadas de cada filme.",
    challenge:
      "Organizar o consumo e o compartilhamento dos dados da API entre diferentes páginas e componentes, mantendo as informações dos filmes acessíveis de forma consistente, além de implementar busca e paginação dos resultados.",
    technologies: [
      "React",
      "TypeScript",
      "Context API",
      "React Router",
      "CSS Modules",
    ],
    caseStudy: "#studyCase",
    github: "https://github.com/maxsueldev/WikiMovies",
    demo: "https://wiki-movies-max.vercel.app/",
    image: wikiMoviesImage,
    filter: ["React", "TypeScript", "Context API", "API", "CSS Modules"],
    relevance: "secundario",
  },

  // Complementares

  {
    number: "07",
    title: "Pomodoro-CRUD",
    category: "Front-End",
    technologies: ["React", "TypeScript", "Context API", "SASS"],
    github: "https://github.com/maxsueldev/pomodoro-crud",
    demo: "https://pomodoro-crud-max.vercel.app/",
    image: pomodoroCRUD,
    filter: ["React", "TypeScript", "Context API"],
    relevance: "complementar",
  },
  {
    number: "08",
    title: "ClimaTempo-API",
    category: "Front-End",
    technologies: ["React", "Styled Components"],
    github: "https://github.com/maxsueldev/climaTempoAPI",
    demo: "https://clima-tempo-api-max.vercel.app/",
    image: climaTempoAPI,
    filter: ["React", "API"],
    relevance: "complementar",
  },
  {
    number: "09",
    title: "Vamos mudar o mundo",
    category: "Web Design",
    technologies: ["HTML", "CSS", "JavaScript", "Bootstrap", "JQuery"],
    github: "https://github.com/maxsueldev/vamos-mudar-o-mundo",
    demo: "https://vamos-mudar-o-mundo-max.vercel.app/",
    image: vamosMudarOMundo,
    filter: ["JavaScript"],
    relevance: "complementar",
  },
  {
    number: "10",
    title: "Blog - Vamos mudar o mundo",
    category: "Web Design",
    technologies: ["HTML", "CSS", "JavaScript", "Bootstrap", "JQuery"],
    github: "https://github.com/maxsueldev/blog-vamos-mudar-o-mundo",
    demo: "https://blog-vamos-mudar-o-mundo-max.vercel.app/",
    image: blogVamosMudarOMundo,
    filter: ["JavaScript"],
    relevance: "complementar",
  },
  {
    number: "11",
    title: "Escola Creative",
    category: "Web Design",
    technologies: ["HTML", "CSS", "JavaScript", "Bootstrap", "JQuery"],
    github: "https://github.com/maxsueldev/escolaCreative",
    demo: "https://escola-creative-max.vercel.app/",
    image: escolaCreative,
    filter: ["JavaScript"],
    relevance: "complementar",
  },
  {
    number: "12",
    title: "Parallax-Effect",
    category: "Web Design",
    technologies: ["HTML", "CSS", "JavaScript", "JQuery"],
    github: "https://github.com/maxsueldev/parallax-effect",
    demo: "https://parallax-effect-max.vercel.app/",
    image: parallaxEffect,
    filter: ["JavaScript"],
    relevance: "complementar",
  },
  {
    number: "13",
    title: "Relógio digital",
    category: "Front-End",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/maxsueldev/relogioDigital",
    demo: "https://relogio-digital-max.vercel.app/",
    image: relogioDigital,
    filter: ["JavaScript"],
    relevance: "complementar",
  },
  {
    number: "14",
    title: "Domino JS",
    category: "Front-End",
    technologies: ["JavaScript"],
    github: "https://github.com/maxsueldev/dominoJS",
    image: dominoJS,
    filter: ["JavaScript"],
    relevance: "complementar",
  },
];
