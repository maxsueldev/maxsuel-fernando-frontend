import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import { projects } from "../data/projects";
import { filtersProjects } from "../data/filtersProjects";

import type { IFilters } from "../interface/IFilters";

import Button from "../components/Button";
import FilterElement from "../components/FilterElement";
import CardProjectCol1 from "../components/CardProjectCol1";
import CardProjectCol2 from "../components/CardProjectCol2";
import CardProjectCol4 from "../components/CardProjectCol4";
import IntroSection from "../components/IntroSection";
import Container from "../components/Container";

function Projects() {
  const shouldReduceMotion = useReducedMotion();

  const [filterSelected, setFilterSelected] = useState<IFilters>("Todos");
  const [showSecondaryProjects, setShowSecondaryProjects] = useState(false);
  const [showComplementarProjects, setShowComplementarProjects] =
    useState(false);

  const filteredProjects =
    filterSelected === "Todos"
      ? projects
      : projects.filter((project) => project.filter.includes(filterSelected));

  const mainProjects = filteredProjects.filter(
    (project) => project.relevance === "principal",
  );

  const secondaryProjects = filteredProjects.filter(
    (project) => project.relevance === "secundario",
  );

  const complementarProjects = filteredProjects.filter(
    (project) => project.relevance === "complementar",
  );

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 20,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  const staggerContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
      },
    },
  };

  const transition = {
    duration: shouldReduceMotion ? 0 : 0.5,
    ease: "easeOut" as const,
  };

  return (
    <section
      id="projetos"
      aria-label="Meus projetos"
      className="bg-surface/40 py-14 sm:py-15 lg:py-20"
    >
      <Container>
        {/* Header */}
        <div className="lg:flex lg:items-center lg:justify-between">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <IntroSection
              description="01 / MEUS PROJETOS"
              title="Do código à aplicação."
              subtitle="Uma seleção organizada por relevância: estudos de caso completos primeiro e projetos exploratórios em um catálogo compacto."
            />
          </div>

          {/* GitHub Button */}
          <motion.div
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
            className="my-4 sm:my-6 md:my-8"
          >
            <motion.div
              variants={fadeUp}
              transition={transition}
              className="text-center sm:shrink-0"
            >
              <Button
                href="https://github.com/maxsueldev"
                target="_blank"
                rel="noopener noreferrer"
                ariaLabel="Ver todos os projetos no GitHub (abre em nova aba)"
                className="inline-block whitespace-nowrap text-sm text-accent transition-colors hover:border-foreground hover:text-foreground"
              >
                Ver todos no GitHub
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Filters */}
        <div className="overflow-x-auto md:overflow-x-visible">
          <motion.div
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
            className="mt-6 flex w-max snap-x snap-mandatory flex-nowrap justify-start gap-3 px-2 scrollbar-hide sm:mt-10 md:mb-4 md:w-full md:justify-center md:gap-2 lg:mt-12"
          >
            {filtersProjects.map((item) => (
              <motion.div key={item} variants={fadeUp} transition={transition}>
                <FilterElement
                  onClick={() => setFilterSelected(item)}
                  className={
                    filterSelected === item
                      ? "border-accent text-accent"
                      : "border-white/10 text-muted"
                  }
                >
                  {item}
                </FilterElement>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Projects */}
        <div className="mt-8">
          {/* Main Projects */}
          {mainProjects.length > 0 && (
            <div>
              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={transition}
                className="mb-4 text-lg text-muted sm:text-xl md:text-start md:text-2xl sm:text-center"
              >
                Estudos de caso principais
              </motion.p>

              <div className="flex flex-col gap-10">
                {mainProjects.map((project) => (
                  <motion.div
                    key={project.number}
                    initial={shouldReduceMotion ? false : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    variants={fadeUp}
                    transition={transition}
                  >
                    <CardProjectCol1 {...project} />
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Secondary Projects */}
          {secondaryProjects.length > 0 && (
            <div>
              <div className="mt-7 sm:text-center md:mt-14 md:text-start lg:mb-10 lg:flex lg:items-center lg:justify-between">
                <motion.p
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={transition}
                  className="mb-4 text-lg leading-8 text-muted sm:text-xl md:text-2xl"
                >
                  Outros projetos que também merecem destaque
                </motion.p>

                <div className="text-center md:text-start">
                  <Button
                    px="px-16"
                    onClick={() => setShowSecondaryProjects((prev) => !prev)}
                    className="inline-block shrink-0 cursor-pointer whitespace-nowrap text-sm text-accent transition-colors hover:border-foreground hover:text-foreground"
                  >
                    {showSecondaryProjects ? "Ocultar" : "Ver projetos"}
                  </Button>
                </div>
              </div>

              {showSecondaryProjects && (
                <motion.div
                  key={filterSelected}
                  initial={shouldReduceMotion ? false : "hidden"}
                  animate="visible"
                  variants={staggerContainer}
                  className="mt-7"
                >
                  <div className="grid grid-cols-1 items-stretch gap-10 md:grid-cols-2 md:gap-7">
                    {secondaryProjects.map((project) => (
                      <motion.div
                        key={project.number}
                        variants={fadeUp}
                        transition={transition}
                      >
                        <CardProjectCol2 {...project} />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          )}

          {/* Complementary Projects */}
          {complementarProjects.length > 0 && (
            <div>
              <div className="mt-7 sm:text-center md:mt-10 md:text-start lg:mb-10 lg:flex lg:items-center lg:justify-between lg:gap-8">
                <motion.p
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={transition}
                  className="mb-4 text-lg leading-8 text-muted sm:text-xl md:text-2xl lg:mb-0"
                >
                  Projetos menores para explorar experimentos, integrações e
                  diferentes padrões de interface.
                </motion.p>

                <div className="text-center md:text-start">
                  <Button
                    px="px-16"
                    onClick={() => setShowComplementarProjects((prev) => !prev)}
                    className="inline-block shrink-0 cursor-pointer whitespace-nowrap text-sm text-accent transition-colors hover:border-foreground hover:text-foreground"
                  >
                    {showComplementarProjects ? "Ocultar" : "Ver projetos"}
                  </Button>
                </div>
              </div>

              {showComplementarProjects && (
                <motion.div
                  key={filterSelected}
                  initial={shouldReduceMotion ? false : "hidden"}
                  animate="visible"
                  variants={staggerContainer}
                  className="mt-7"
                >
                  <div className="grid grid-cols-1 items-stretch gap-7 sm:gap-9 md:grid-cols-2 md:gap-6 lg:grid-cols-4">
                    {complementarProjects.map((project) => (
                      <motion.div
                        key={project.number}
                        variants={fadeUp}
                        transition={transition}
                      >
                        <CardProjectCol4 {...project} />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

export default Projects;
