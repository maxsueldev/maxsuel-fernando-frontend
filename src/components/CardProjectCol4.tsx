import { Globe, NotebookPen } from "lucide-react";
import type { Project } from "../data/projects";
import Button from "./Button";
import { FaGithub } from "react-icons/fa6";

const CardProjectCol4 = (project: Project) => {
  return (
    <article
      key={project.number}
      className="border border-white/10 bg-surface transition-colors duration-300 hover:border-accent/50 px-4 lg:px-8 py-4 lg:pb-4 rounded-xl"
    >
      <div className="overflow-hidden">
        <div className="flex flex-col items-center">
          <img
            src={project.image}
            alt={`Captura de tela do projeto ${project.title}`}
            className="rounded-xl bg-white object-contain object-center my-3"
            loading="lazy"
          />

          <div className="mt-6 lg:mt-0">
            <h2
              id={`project-title-${project.number}`}
              className="font-display text-2xl lg:text-xl font-semibold"
            >
              {project.title}
            </h2>
          </div>

          <span className="font-mono text-xs text-accent">
            {project.category}
          </span>

          <p className="mt-3 lg:text-sm leading-7 text-muted">
            {/* {project.description} */}
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nobis
            eveniet, suscipit culpa nam incidunt illo magni.
          </p>

          {/* <div className="mt-3 flex flex-wrap gap-3 justify-center">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="font-mono text-xs text-accent leading-3"
              >
                {technology.toUpperCase()}
              </span>
            ))}
          </div> */}
        </div>

        <div className="hidden lg:flex mt-14 sm:mt-4 justify-center gap-3">
          {project.demo && (
            <Button
              href={project.demo}
              target="_blank"
              px="px-4"
              py="py-2"
              text="text-sm"
              className="border-white/15 text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Demo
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

export default CardProjectCol4;
