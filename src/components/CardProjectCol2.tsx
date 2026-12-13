import type { Project } from "../data/projects";
import Button from "./Button";
import { Globe, NotebookPen } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

const CardProjectCol2 = (project: Project) => {
  return (
    <article
      key={project.number}
      className="border border-white/10 bg-surface transition-colors duration-300 hover:border-accent/50 px-4 lg:px-8 lg:pb-4 rounded-xl"
    >
      <div className="my-4 overflow-hidden">
        <div>
          <div className="grid">
            <div className="lg:order-2">
              <img
                src={project.image}
                alt={`Captura de tela do projeto ${project.title}`}
                className="rounded-xl bg-white object-contain object-center my-3"
                loading="lazy"
              />
            </div>
            <div className="lg:order-1 mt-6 lg:mt-0 text-center">
              <span className="font-mono text-xs text-accent">
                {project.category}
              </span>
              <h2
                id={`project-title-${project.number}`}
                className="font-display text-3xl font-semibold"
              >
                {project.title}
              </h2>
            </div>
          </div>

          <p className="mt-3 min-h-14 leading-7 text-muted">
            {/* {project.description} */}
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nobis
            eveniet, suscipit culpa nam incidunt illo magni ipsa ipsam libero!
            Aperiam illum molestias veritatis natus. Quae perspiciatis minima a
            consectetur molestias.
          </p>

          <div className="hidden lg:flex mt-3 flex-wrap gap-2 justify-center">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="px-1 py-2 font-mono text-xs text-accent"
              >
                {technology.toUpperCase()}
              </span>
            ))}
          </div>
        </div>

        <div className="hidden lg:flex mt-14 sm:mt-4 flex-wrap justify-center gap-3">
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
    </article>
  );
};

export default CardProjectCol2;
