import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { journeySections } from "../data/journey";

import IntroSection from "../components/IntroSection";
import Container from "../components/Container";

export default function Journey() {
  const [activeSection, setActiveSection] = useState("skills");
  const [activeItem, setActiveItem] = useState("frontend");

  const shouldReduceMotion = useReducedMotion();

  const selectedSection = journeySections.find(
    (section) => section.id === activeSection,
  );

  const selectedItem = selectedSection?.items.find(
    (item) => item.id === activeItem,
  );

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 12,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  const fadeLeft = {
    hidden: {
      opacity: 0,
      x: shouldReduceMotion ? 0 : -8,
    },
    visible: {
      opacity: 1,
      x: 0,
    },
  };

  const staggerContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.05,
      },
    },
  };

  const transition = {
    duration: shouldReduceMotion ? 0 : 0.3,
    ease: "easeOut" as const,
  };

  function handleSectionChange(sectionId: string) {
    const section = journeySections.find((item) => item.id === sectionId);

    if (!section) return;

    setActiveSection(sectionId);
    setActiveItem(section.items[0]?.id ?? "");
  }

  return (
    <section
      id="experiencias"
      aria-label="Minha trajetória profissional"
      className="bg-surface/40 py-14 sm:py-15 lg:py-20"
    >
      <Container>
        {/* Header */}
        <div className="mb-8 md:mb-11">
          <IntroSection
            description="03 / EXPERIÊNCIAS"
            title="Minha trajetória profissional."
            subtitle="Conheça minhas competências, experiências, formações e conhecimentos desenvolvidos ao longo da minha trajetória."
          />
        </div>

        {/* Journey Panel */}
        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeUp}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.6,
            ease: "easeOut",
          }}
          className="grid w-full min-w-0 grid-cols-1 overflow-hidden rounded-2xl border border-white/10 bg-surface md:grid-cols-[260px_minmax(0,1fr)]"
        >
          {/* Lateral Menu */}
          <aside className="min-w-0 border-b border-white/10 p-4 md:border-r md:border-b-0 md:p-6">
            <p className="mb-4 px-3 font-mono text-xs uppercase tracking-wider text-[#64748B]">
              Navegação
            </p>

            <nav
              aria-label="Categorias da minha trajetória"
              className="flex min-w-0 gap-2 overflow-x-auto pb-2 md:flex-col md:overflow-visible md:pb-0"
            >
              {journeySections.map((section) => {
                const isActive = activeSection === section.id;

                return (
                  <motion.button
                    key={section.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleSectionChange(section.id)}
                    whileHover={shouldReduceMotion ? undefined : { x: 3 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className={`cursor-pointer shrink-0 rounded-lg px-4 py-3 text-left text-sm transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:w-full ${
                      isActive
                        ? "bg-accent/10 font-medium text-accent"
                        : "text-muted hover:bg-white/5 hover:text-foreground"
                    }`}
                  >
                    {section.label}
                  </motion.button>
                );
              })}
            </nav>
          </aside>

          {/* Dynamic Content */}
          <div className="min-w-0 p-5 md:p-8">
            <AnimatePresence mode="wait">
              {selectedSection && (
                <motion.div
                  key={selectedSection.id}
                  role="region"
                  aria-labelledby="journey-section-title"
                  aria-live="polite"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={transition}
                >
                  {/* Section Header */}
                  <div className="mb-7">
                    <h3
                      id="journey-section-title"
                      className="text-xl font-semibold text-foreground md:text-2xl"
                    >
                      {selectedSection.label}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {selectedSection.description}
                    </p>
                  </div>

                  {/* Items Buttons */}
                  <div
                    role="group"
                    aria-label={`Itens de ${selectedSection.label}`}
                    className="flex min-w-0 flex-nowrap gap-2 overflow-x-auto border-b border-white/10 pb-6 md:flex-wrap md:overflow-visible"
                  >
                    {selectedSection.items.map((item) => {
                      const isActive = activeItem === item.id;

                      return (
                        <motion.button
                          key={item.id}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => setActiveItem(item.id)}
                          whileHover={
                            shouldReduceMotion ? undefined : { y: -2 }
                          }
                          whileTap={
                            shouldReduceMotion ? undefined : { scale: 0.97 }
                          }
                          transition={{ duration: 0.2 }}
                          className={`cursor-pointer shrink-0 rounded-lg border px-4 py-2.5 text-sm whitespace-nowrap transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                            isActive
                              ? "border-accent/40 bg-accent/10 text-accent"
                              : "border-white/10 text-muted hover:border-white/20 hover:text-foreground"
                          }`}
                        >
                          {item.label}
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Selected Item Details */}
                  <AnimatePresence mode="wait">
                    {selectedItem && (
                      <motion.div
                        key={selectedItem.id}
                        initial={
                          shouldReduceMotion ? false : { opacity: 0, y: 12 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={
                          shouldReduceMotion ? undefined : { opacity: 0, y: -6 }
                        }
                        transition={transition}
                        className="pt-7"
                      >
                        <div className="mb-1">
                          <span className="font-mono text-xs uppercase tracking-wider text-accent">
                            Detalhes
                          </span>

                          <h4 className="mt-2 text-xl font-semibold text-foreground">
                            {selectedItem.title}
                          </h4>

                          {selectedItem.subtitle && (
                            <p className="mt-1 text-sm text-[#64748B]">
                              {selectedItem.subtitle}
                            </p>
                          )}
                        </div>

                        <p className="max-w-3xl text-sm leading-7 text-muted">
                          {selectedItem.description}
                        </p>

                        {/* Details */}
                        {selectedItem.details && (
                          <motion.ul
                            initial={shouldReduceMotion ? false : "hidden"}
                            animate="visible"
                            variants={staggerContainer}
                            className="mt-5 space-y-2"
                          >
                            {selectedItem.details.map((detail, index) => (
                              <motion.li
                                key={index}
                                variants={fadeLeft}
                                transition={transition}
                                className="flex gap-3 text-sm leading-relaxed text-[#CBD5E1]"
                              >
                                <span className="mt-1 text-accent">
                                  <span aria-hidden="true">▹</span>
                                </span>

                                {detail}
                              </motion.li>
                            ))}
                          </motion.ul>
                        )}

                        {/* Tags */}
                        {selectedItem.tags && selectedItem.tags.length > 0 && (
                          <motion.div
                            initial={shouldReduceMotion ? false : "hidden"}
                            animate="visible"
                            variants={staggerContainer}
                            aria-label="Tecnologias e conhecimentos relacionados"
                            className="mt-3 flex flex-wrap gap-2"
                          >
                            {selectedItem.tags.map((tag) => (
                              <motion.span
                                key={tag}
                                variants={fadeUp}
                                transition={transition}
                                className="mt-2 rounded-md border border-white/10 bg-bg px-4.5 py-2 font-mono text-xs text-muted"
                              >
                                {tag}
                              </motion.span>
                            ))}
                          </motion.div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
