import { motion, useReducedMotion } from "motion/react";
import CountUp from "../components/CountUp";
import CodeEditorHero from "../components/CodeEditorHero";
import Button from "../components/Button";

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

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="pt-30 pb-20 lg:pt-28 lg:pb-18 min-h-dvh"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-12 lg:grid-cols-[0.9fr_1.2fr] lg:gap-8 xl:gap-12 px-8 sm:px-10 lg:px-14 xl:px-16">
        {/* Conteúdo principal */}
        <motion.div
          className="w-full max-w-lg min-w-0 text-left md:mx-auto md:text-center lg:mx-0 lg:text-left"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: shouldReduceMotion ? 0 : 0.12,
              },
            },
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Disponibilidade */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex w-fit items-center gap-2 rounded-xl bg-hero-hire px-3 py-2 text-accent md:mx-auto lg:mx-0"
          >
            <div className="h-2 w-2 rounded-full bg-accent" />
            <p className="text-[12px] xl:text-[10px]">
              DISPONÍVEL PARA OPORTUNIDADES
            </p>
          </motion.div>

          {/* Identificação */}
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="my-4 xl:my-2 text-lg leading-7 text-accent sm:text-sm"
          >
            DESENVOLVEDOR FRONT-END / MACEIÓ, BR
          </motion.p>

          {/* Título */}
          <motion.h1
            id="hero-title"
            variants={fadeUp}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="font-display font-semibold leading-13 sm:leading-14 lg:leading-11 xl:leading-10 tracking-tight mt-8 md:mt-4 text-5xl sm:text-5xl lg:text-4xl"
          >
            Interfaces que unem clareza, código e experiência.
          </motion.h1>

          {/* Descrição */}
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="mt-2 text-base leading-7 text-muted sm:text-lg"
          >
            Desenvolvo produtos digitais responsivos com React e TypeScript,
            transformando desafios de negócio em interfaces acessíveis e bem
            estruturadas.
          </motion.p>

          {/* Botões */}
          <div className="mt-14 sm:mt-10 flex flex-wrap justify-center gap-4 lg:justify-start">
            <Button
              href="#projetos"
              className="bg-accent text-bg transition-transform hover:-translate-y-1"
            >
              Ver projetos
            </Button>

            <Button
              href="/curriculo/Maxsuel-Fernando-Front-End-Junior.pdf"
              download="Maxsuel-Fernando-Front-End.pdf"
              rel="noopener noreferrer"
              aria-label="Baixar meu currículo"
              className="border-white/15 text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Baixar currículo
            </Button>
          </div>

          {/* Indicadores */}
          <div
            className="mt-6 xl:mt-4 flex flex-wrap justify-center lg:justify-start gap-x-12 gap-y-3 font-mono text-xs text-muted md:justify-center"
            aria-label="Principais tecnologias e área de atuação"
          >
            <div>
              <p className="text-3xl font-bold text-white sm:text-4xl">
                <CountUp value={22} />
              </p>
              <p>PROJETOS</p>
            </div>

            <div>
              <p className="text-3xl font-bold text-white sm:text-4xl">
                <CountUp value={6} />
              </p>
              <p>EM DESTAQUE</p>
            </div>

            <div>
              <p className="text-3xl font-bold text-white sm:text-4xl">
                <CountUp value={100} suffix="%" />
              </p>
              <p>RESPONSIVO</p>
            </div>
          </div>
        </motion.div>

        {/* Editor de código */}
        <motion.div
          className="hidden min-w-0 items-center justify-center lg:flex lg:min-w[500px]"
          initial={{
            opacity: 0,
            x: shouldReduceMotion ? 0 : 35,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.8,
            delay: shouldReduceMotion ? 0 : 0.3,
            ease: "easeOut",
          }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <CodeEditorHero />
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
