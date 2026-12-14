import type { IProject } from "../interface/IProject";
import Button from "./Button";
import { Globe, NotebookPen } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

const CardProjectCol1 = (project: IProject) => {
  return (
    <article
      key={project.number}
      className="px-4 md:px-6 lg:px-8 py-1 border border-white/10 bg-surface transition-colors duration-300 hover:border-accent/50 rounded-xl"
    >
      <div className="my-5 md:my-7 lg:my-5 overflow-hidden grid lg:grid-cols-[1fr_1.2fr] items-start">
        {/* image & buttons div */}
        <div className="lg:p-6 lg:order-2 rounded-2xl">
          {/* image */}
          <img
            src={project.image}
            alt={`Captura de tela do projeto ${project.title}`}
            className="rounded-xl bg-white object-contain object-center"
            loading="lazy"
          />

          {/* buttons */}
          <div className="mt-14 sm:mt-4 hidden lg:flex flex-wrap items-center justify-center gap-4">
            {/* Study case button */}
            <Button
              href={project.caseStudy}
              px="px-4"
              py="py-2"
              text="text-sm"
              className="text-bg bg-accent transition-transform hover:-translate-y-1"
            >
              Estudo de caso
            </Button>

            {/* Demo button */}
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

            {/* GitHub button */}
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
        </div>

        {/* text div */}
        <div className="mt-6 lg:mt-0 lg:pr-6 lg:order-1">
          <div className="text-center lg:text-start">
            {/* category */}
            <span className="text-xs sm:text-base lg:text-xs text-accent font-mono">
              {project.category}
            </span>

            {/* title */}
            <h2
              id={`project-title-${project.number}`}
              className="text-3xl lg:text-2xl font-display font-semibold"
            >
              {project.title}
            </h2>
          </div>

          {/* description */}
          <p className="mt-3 text-sm md:text-base text-muted leading-6 md:leading-7">
            {project.description}
          </p>

          {/* challenge */}
          <div className="p-4 my-4 leading-7 bg-white/5 hidden lg:block border border-white/10 rounded-2xl">
            <p className="text-sm md:text-base leading-6 md:leading-7 text-accent font-mono">
              DESAFIO PRINCIPAL:{" "}
              <span className="text-muted">{project.challenge}</span>
            </p>
          </div>

          {/* technologies */}
          <div className="mt-5 hidden lg:flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="px-1 py-2 text-xs text-accent font-mono leading-0"
              >
                {technology.toUpperCase()}
              </span>
            ))}
          </div>

          {/* Buttons action mobile */}
          <div className="mt-4 lg:hidden flex gap-5 justify-center">
            {/* Study Case Button */}
            <a href={project.caseStudy}>
              <NotebookPen
                color="#64e6c5"
                className="w-8 h-8 sm:w-10 sm:h-10"
              />
            </a>

            {/* GitHub button */}
            <a href={project.github}>
              <FaGithub color="#64e6c5" className="w-8 h-8 sm:w-10 sm:h-10" />
            </a>

            {/* Demo Button */}
            <a href={project.demo}>
              <Globe color="#64e6c5" className="w-8 h-8 sm:w-10 sm:h-10" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};

export default CardProjectCol1;
