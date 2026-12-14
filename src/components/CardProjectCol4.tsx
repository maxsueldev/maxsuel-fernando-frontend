import { Globe } from "lucide-react";
import Button from "./Button";
import { FaGithub } from "react-icons/fa6";
import type { IProject } from "../interface/IProject";

const CardProjectCol4 = (project: IProject) => {
  return (
    <article
      key={project.number}
      className="px-4 lg:pb-2 py-4 lg:py-1 h-full bg-surface border border-white/10 transition-colors duration-300 hover:border-accent/50 rounded-xl"
    >
      <div className="overflow-hidden">
        {/* Div Image & Text */}
        <div className="flex flex-col items-center lg:items-start">
          {/* Image */}
          <img
            src={project.image}
            alt={`Captura de tela do projeto ${project.title}`}
            className="my-3 rounded-xl object-contain object-center"
            loading="lazy"
          />

          {/* Title */}
          <div className="mt-6 lg:mt-0">
            <h2
              id={`project-title-${project.number}`}
              className="text-2xl lg:text-base font-display font-semibold"
            >
              {project.title}
            </h2>
          </div>

          {/* Category */}
          <span className="text-xs sm:text-base lg:text-xs text-accent font-mono">
            {project.category}
          </span>
        </div>

        {/* Buttons */}
        <div className="mt-14 sm:mt-4 mb-3 lg:mb-1 hidden lg:flex justify-center gap-3">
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
              Demo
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

export default CardProjectCol4;
