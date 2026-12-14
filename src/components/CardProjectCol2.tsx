import type { IProject } from "../interface/IProject";
import Button from "./Button";
import { Globe, NotebookPen } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

const CardProjectCol2 = (project: IProject) => {
  return (
    <article
      key={project.number}
      className="px-4 lg:px-6 lg:pb-1 h-full bg-surface border border-white/10 transition-colors duration-300 hover:border-accent/50 rounded-xl"
    >
      <div className="my-4 overflow-hidden">
        <div>
          <div className="grid">
            <div className="lg:order-2">
              {/* Image project */}
              <img
                src={project.image}
                alt={`Captura de tela do projeto ${project.title}`}
                className="my-3 rounded-xl object-contain object-center"
                loading="lazy"
              />
            </div>

            {/* Div Title & Category */}
            <div className="mt-6 lg:mt-0 text-center lg:text-start lg:order-1">
              {/* Category */}
              <span className="text-xs sm:text-base lg:text-xs text-accent font-mono">
                {project.category}
              </span>

              {/* Title */}
              <h2
                id={`project-title-${project.number}`}
                className="text-3xl lg:text-2xl font-display font-semibold"
              >
                {project.title}
              </h2>
            </div>
          </div>

          {/* Text */}
          <p className="mt-3 min-h-14 leading-6 md:text-base md:leading-7 text-muted">
            {project.description}{" "}
            <span className="text-accent">
              Desafio principal: {project.challenge}
            </span>
          </p>

          {/* Technologies */}
          <div className="mt-3 hidden lg:flex flex-wrap gap-2 justify-center">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="px-1 py-2 text-xs text-accent font-mono leading-0"
              >
                {technology.toUpperCase()}
              </span>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-14 sm:mt-4 hidden lg:flex flex-wrap justify-center gap-3">
          {/* Study Case Button */}
          <Button
            href={project.caseStudy}
            px="px-4"
            py="py-2"
            text="text-sm"
            className="text-bg bg-accent transition-transform hover:-translate-y-1"
          >
            Estudo de caso
          </Button>

          {/* Demo Button */}
          {project.demo && (
            <Button
              href={project.demo}
              target="_blank"
              px="px-4"
              py="py-2"
              text="text-sm"
              className="text-foreground border-white/15 transition-colors hover:border-accent hover:text-accent"
            >
              Demonstração
            </Button>
          )}

          {/* GitHub Button */}
          <Button
            href={project.github}
            target="_blank"
            px="px-4"
            py="py-2"
            text="text-sm"
            className="text-foreground border-white/15 transition-colors hover:border-accent hover:text-accent"
          >
            GitHub
          </Button>
        </div>

        {/* Buttons Mobile */}
        <div className="mt-4 lg:hidden flex gap-5 justify-center">
          {/* Study Case Button */}
          <a href={project.caseStudy}>
            <NotebookPen color="#64e6c5" className="w-8 h-8" />
          </a>

          {/* GitHub Button */}
          <a href={project.github}>
            <FaGithub color="#64e6c5" className="w-8 h-8" />
          </a>

          {/* Demo Button */}
          <a href={project.demo}>
            <Globe color="#64e6c5" className="w-8 h-8" />
          </a>
        </div>
      </div>
    </article>
  );
};

export default CardProjectCol2;
