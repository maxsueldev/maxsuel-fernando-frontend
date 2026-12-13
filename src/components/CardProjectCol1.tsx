import type { Project } from "../data/projects";
import Button from "./Button";
import { Globe, NotebookPen } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

const CardProjectCol1 = (project: Project) => {
  return (
    <article
      key={project.number}
      className="border border-white/10 bg-surface transition-colors duration-300 hover:border-accent/50 px-4 lg:px-8 py-1 lg:pb-4 rounded-xl"
    >
      <div className="my-5 overflow-hidden grid lg:grid-cols-[1fr_1.2fr] items-start">
        {/* image div */}
        <div className="lg:order-2 lg:p-6 lg:bg-project rounded-2xl">
          {/* image */}
          <img
            src={project.image}
            alt={`Captura de tela do projeto ${project.title}`}
            className="rounded-xl bg-white object-contain object-center"
            loading="lazy"
          />

          {/* buttons */}
          <div className="hidden mt-14 sm:mt-4 lg:flex flex-wrap items-center justify-center gap-4">
            <Button
              href="#"
              px="px-4"
              py="py-2"
              text="text-sm"
              className="bg-accent text-bg transition-transform hover:-translate-y-1"
            >
              Ver estudo de caso
            </Button>

            {project.demo && (
              <Button
                href={project.demo}
                target="_blank"
                px="px-4"
                py="py-2"
                text="text-sm"
                className="border-white/15 text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                Demonstração
              </Button>
            )}

            <Button
              href={project.github}
              target="_blank"
              px="px-4"
              py="py-2"
              text="text-sm"
              className="border-white/15 text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              GitHub
            </Button>
          </div>
        </div>

        {/* text div */}
        <div className="mt-6 lg:mt-0 lg:order-1 pr-6">
          <div className="text-center">
            {/* category */}
            <span className="font-mono text-xs text-accent">
              {project.category}
            </span>

            {/* titulo */}
            <h2
              id={`project-title-${project.number}`}
              className="font-display text-3xl font-semibold"
            >
              {project.title}
            </h2>
          </div>

          {/* description */}
          <p className="mt-3 min-h-14 leading-7 text-muted">
            {/* {project.description} */}
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nobis
            eveniet, suscipit culpa nam incidunt illo magni ipsa ipsam libero!
            Aperiam illum molestias veritatis natus. Quae perspiciatis minima a
            consectetur molestias.
          </p>

          {/* desafio */}
          <div className="hidden lg:block border border-white/10 bg-white/5 my-4 p-4 rounded-2xl">
            <p className="text-accent font-mono">DESAFIO PRINCIPAL</p>
            <p className="mt-2 text-muted">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Tempore
              perspiciatis nam libero ut voluptatum eaque quod sunt autem
              aliquid accusamus.
            </p>
          </div>

          {/* tecnologias */}
          <div className="hidden lg:flex mt-3 flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="px-1 py-2 font-mono text-xs text-accent"
              >
                {technology.toUpperCase()}
              </span>
            ))}
          </div>

          {/* Buttons action mobile */}
          <div className="mt-4 lg:hidden flex gap-5 justify-center">
            {/* Estudo de caso */}
            <a href="#">
              <NotebookPen size={38} color="#64e6c5" />
            </a>
            <a href={project.github}>
              <FaGithub size={38} color="#64e6c5" />
            </a>
            <a href={project.demo}>
              <Globe size={38} color="#64e6c5" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};

export default CardProjectCol1;
