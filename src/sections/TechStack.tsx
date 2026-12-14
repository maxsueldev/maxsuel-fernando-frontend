import { useState } from "react";
import { useReducedMotion } from "motion/react";

import IntroSection from "../components/IntroSection";
import Container from "../components/Container";
import { technologiesStack } from "../data/technologiesStack";

function TechStack() {
  const shouldReduceMotion = useReducedMotion();

  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const isPaused = isHovered || isFocused;

  return (
    <section
      id="tecnologias"
      aria-labelledby="tech-stack-title"
      className="overflow-hidden border-y border-white/10 py-14 sm:py-15 lg:py-20"
    >
      <Container>
        <IntroSection
          description="02 / TECNOLOGIAS"
          title="Minha stack de desenvolvimento."
          subtitle="Tecnologias, bibliotecas e ferramentas que fazem parte do meu processo de desenvolvimento Front-End, da estruturação à construção de interfaces."
        />
      </Container>

      {/* Technologies carousel */}
      <div
        role="region"
        aria-label="Tecnologias utilizadas"
        tabIndex={0}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocusCapture={() => setIsFocused(true)}
        onBlurCapture={(event) => {
          if (
            !event.currentTarget.contains(event.relatedTarget as Node | null)
          ) {
            setIsFocused(false);
          }
        }}
        className="mt-8 overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset"
      >
        <div
          className={`flex w-max gap-16 ${
            shouldReduceMotion ? "" : "animate-tech-scroll"
          }`}
          style={{
            animationPlayState: isPaused ? "paused" : "running",
          }}
        >
          {[0, 1].map((group) => (
            <div
              key={group}
              className="flex shrink-0 items-center gap-16"
              aria-hidden={group === 1}
            >
              {technologiesStack.map(({ name, icon: Icon }) => (
                <div
                  key={`${group}-${name}`}
                  className="flex min-w-20 flex-col items-center gap-3 text-muted transition-colors duration-300 hover:text-accent"
                  title={name}
                >
                  <Icon
                    aria-hidden="true"
                    className="text-5xl"
                    focusable="false"
                  />

                  <span className="font-mono text-xs">{name}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TechStack;
