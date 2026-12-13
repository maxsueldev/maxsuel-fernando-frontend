import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";

import { projects } from "../data/projects";
import Button from "../components/Button";
import FilterElement from "../components/FilterElement";
import CardProjectCol1 from "../components/CardProjectCol1";
import CardProjectCol2 from "../components/CardProjectCol2";
import CardProjectCol4 from "../components/CardProjectCol4";

type Filters =
  | "Todos"
  | "React"
  | "TypeScript"
  | "Tailwind"
  | "Context API"
  | "APIs"
  | "React Router"
  | "CSS Modules";

function Projects() {
  const shouldReduceMotion = useReducedMotion();

  const filters: Filters[] = [
    "Todos",
    "React",
    "TypeScript",
    "Tailwind",
    "Context API",
    "APIs",
    "React Router",
    "CSS Modules",
  ];

  const [filterSelected, setFilterSelected] = useState<Filters>("Todos");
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

  // Animação padrão de entrada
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

  // Animação sequencial dos elementos
  const staggerContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
      },
    },
  };

  console.log("Movimento reduzido:", shouldReduceMotion);

  return (
    <section
      id="projetos"
      aria-labelledby="projects-title"
      className="bg-surface/40 py-14 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-8 sm:px-10 md:px-8 lg:px-14 xl:px-16">
        {/* Cabeçalho */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-center"
        >
          <div className="flex flex-col">
            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="font-mono text-sm uppercase tracking-[0.2em] text-accent"
            >
              01 / Meus projetos
            </motion.p>

            <motion.h2
              id="projects-title"
              variants={fadeUp}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="mt-1 max-w-2xl font-display text-4xl font-semibold leading-11"
            >
              Do código à aplicação.
            </motion.h2>
          </div>
        </motion.div>

        {/* Descrição e GitHub */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
          className="my-2 lg:my-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-center"
        >
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="mb-3 lg:mb-0 max-w-4xl text-base leading-7 text-muted sm:text-lg"
          >
            Uma seleção organizada por relevância: estudos de caso completos
            primeiro e projetos exploratórios em um catálogo compacto.
          </motion.p>

          <motion.div variants={fadeUp} className="text-center">
            <Button
              href="https://github.com/maxsueldev"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ver todos os projetos no GitHub (abre em nova aba)"
              className="text-sm text-accent transition-colors hover:border-foreground hover:text-foreground"
            >
              Ver todos no GitHub
            </Button>
          </motion.div>
        </motion.div>

        {/* Filtros */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
          className="mt-12 flex flex-wrap justify-center gap-3"
        >
          {filters.map((item) => (
            <motion.div
              key={item}
              variants={fadeUp}
              transition={{ duration: 0.4 }}
            >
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

        {/* Projetos */}
        <div className="mt-8">
          {/* Projetos principais */}
          {mainProjects.length > 0 && (
            <div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.5,
                  ease: "easeOut",
                }}
                className="mb-6 text-2xl lg:text-base text-muted"
              >
                Estudos de caso principais
              </motion.p>

              <div className="flex flex-col gap-8">
                {mainProjects.map((project) => (
                  <motion.div
                    key={project.number}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.6,
                      ease: "easeOut",
                    }}
                  >
                    <CardProjectCol1 {...project} />
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Projetos secundários */}
          {secondaryProjects.length > 0 && (
            <div>
              <div className="my-12">
                <p className="my-8 text-2xl lg:text-base text-muted sm:text-lg">
                  Outros projetos em destaque
                </p>
                <div className="text-center">
                  <Button
                    px="px-16"
                    onClick={() => setShowSecondaryProjects((prev) => !prev)}
                    className="text-sm text-accent transition-colors hover:border-foreground hover:text-foreground"
                  >
                    {showSecondaryProjects ? "Ocultar" : "Ver projetos"}
                  </Button>
                </div>
              </div>
              {showSecondaryProjects && (
                <div>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.5,
                      ease: "easeOut",
                    }}
                    className="mb-6 text-base text-muted sm:text-lg"
                  ></motion.p>

                  <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                    {secondaryProjects.map((project) => (
                      <motion.div
                        key={project.number}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{
                          duration: shouldReduceMotion ? 0 : 0.6,
                          ease: "easeOut",
                        }}
                      >
                        <CardProjectCol2 {...project} />
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Projetos complementares */}
          {complementarProjects.length > 0 && (
            <div>
              <div className="my-12">
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.5,
                    ease: "easeOut",
                  }}
                  className="mb-6 text-base text-muted sm:text-lg"
                >
                  <p className="my-8 text-2xl lg:text-base text-muted sm:text-lg">
                    Projetos menores para explorar experimentos, integrações e
                    diferentes padrões de interface.
                  </p>
                </motion.p>
                <div className="text-center">
                  <Button
                    px="px-16"
                    onClick={() => setShowComplementarProjects((prev) => !prev)}
                    className="text-sm text-accent transition-colors hover:border-foreground hover:text-foreground"
                  >
                    {showComplementarProjects ? "Ocultar" : "Ver projetos"}
                  </Button>
                </div>
              </div>
              {showComplementarProjects && (
                <div>
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {complementarProjects.map((project) => (
                      <motion.div
                        key={project.number}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{
                          duration: shouldReduceMotion ? 0 : 0.6,
                          ease: "easeOut",
                        }}
                      >
                        <CardProjectCol4 {...project} />
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Projects;
