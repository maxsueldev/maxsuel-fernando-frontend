import { motion, useReducedMotion } from "motion/react";
import type { IIntroSection } from "../interface/IIntroSection";

const IntroSection = ({ description, title, subtitle }: IIntroSection) => {
  const shouldReduceMotion = useReducedMotion();

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
      },
    },
  };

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

  const transition = {
    duration: shouldReduceMotion ? 0 : 0.5,
    ease: "easeOut" as const,
  };

  return (
    <motion.div
      variants={container}
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.span
        variants={fadeUp}
        transition={transition}
        className="text-sm text-accent font-mono"
      >
        {description}
      </motion.span>

      <motion.h2
        variants={fadeUp}
        transition={transition}
        className="mt-3 text-3xl lg:text-4xl font-bold text-foreground"
      >
        {title}
      </motion.h2>

      <motion.p
        variants={fadeUp}
        transition={transition}
        className="mt-2 text-base sm:text-md leading-7 md:mt-1 md:leading-6 max-w-2xl text-muted"
      >
        {subtitle}
      </motion.p>
    </motion.div>
  );
};

export default IntroSection;
