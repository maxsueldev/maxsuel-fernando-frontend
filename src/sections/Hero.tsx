import { motion, useReducedMotion } from "motion/react";
import CodeEditorHero from "../components/CodeEditorHero";
import Button from "../components/Button";
import Container from "../components/Container";
import IndicatorCounter from "../components/IndicatorCounter";

function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 24,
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
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  };

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="flex min-h-dvh items-center pt-30 pb-14"
    >
      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.7fr_1.2fr] xl:grid-cols-[1.2fr_1.4fr] lg:gap-4 xl:gap-10">
        {/* Main Content */}
        <motion.div
          className="w-full max-w-lg min-w-0 text-left md:mx-auto md:text-center lg:mx-0 lg:text-left"
          variants={staggerContainer}
          initial={shouldReduceMotion ? false : "hidden"}
          animate="visible"
        >
          {/* Availability */}
          <motion.div
            variants={fadeUp}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.45,
              ease: "easeOut",
            }}
            className="flex w-fit items-center gap-2 rounded-xl bg-hero-hire px-3 py-2 text-accent md:mx-auto lg:mx-0"
          >
            <div className="h-2 w-2 rounded-full bg-accent" />
            <p className="text-[10px] xl:text-[9px]">
              DISPONÍVEL PARA OPORTUNIDADES
            </p>
          </motion.div>

          {/* Role */}
          <motion.p
            variants={fadeUp}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.45,
              ease: "easeOut",
            }}
            className="my-3 text-sm leading-7 text-accent xl:my-2"
          >
            DESENVOLVEDOR FRONT-END / MACEIÓ, BR
          </motion.p>

          {/* Title */}
          <motion.h1
            id="hero-title"
            variants={fadeUp}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.5,
              ease: "easeOut",
            }}
            className="mt-8 text-5xl font-display font-semibold leading-13 tracking-tight md:mt-4 sm:leading-14 lg:text-4xl lg:leading-11 xl:leading-10"
          >
            Interfaces que unem clareza, código e experiência.
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={fadeUp}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.45,
              ease: "easeOut",
            }}
            className="mt-2 text-base leading-7 text-muted sm:text-md"
          >
            Desenvolvo produtos digitais responsivos com React e TypeScript,
            transformando desafios de negócio em interfaces acessíveis e bem
            estruturadas.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={fadeUp}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.45,
              ease: "easeOut",
            }}
            className="mt-18 flex flex-wrap justify-center gap-4 sm:mt-10 lg:justify-start"
          >
            {/* Project Button */}
            <Button
              href="#projetos"
              className="bg-accent text-bg transition-transform hover:-translate-y-1"
            >
              Ver projetos
            </Button>

            {/* Curriculum Button */}
            <Button
              href="/curriculo/Maxsuel-Fernando-Front-End-Junior.pdf"
              download="Maxsuel-Fernando-Front-End.pdf"
              rel="noopener noreferrer"
              aria-label="Baixar meu currículo"
              className="border-white/15 text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Baixar currículo
            </Button>
          </motion.div>

          {/* Indicators */}
          <motion.div
            variants={fadeUp}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.45,
              ease: "easeOut",
            }}
            className="mt-6 flex flex-wrap justify-center gap-x-12 lg:gap-4 xl:gap-8 xl:gap-x-12 gap-y-3 font-mono text-xs text-muted xl:mt-4 lg:justify-start"
            aria-label="Principais tecnologias e área de atuação"
          >
            <IndicatorCounter value={22} indicatorName="PROJETOS" />

            <IndicatorCounter value={6} indicatorName="EM DESTAQUE" />

            <IndicatorCounter
              value={100}
              suffix="%"
              indicatorName="RESPONSIVO"
            />
          </motion.div>
        </motion.div>

        {/* Animated Code Editor */}
        <motion.div
          className="hidden min-w-0 items-center justify-center lg:flex"
          initial={
            shouldReduceMotion
              ? false
              : {
                  opacity: 0,
                  x: 35,
                }
          }
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.7,
            delay: shouldReduceMotion ? 0 : 0.25,
            ease: "easeOut",
          }}
        >
          <CodeEditorHero />
        </motion.div>
      </Container>
    </section>
  );
}

export default Hero;
