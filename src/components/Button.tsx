import { motion, useReducedMotion } from "motion/react";

type ButtonProps = {
  children: React.ReactNode;
  className?: string;
  href: string;
  download?: string;
  rel?: string;
  ariaLabel?: string;
};

const Button = ({
  children,
  className = "",
  href,
  download,
  rel,
  ariaLabel,
}: ButtonProps) => {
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
    <motion.a
      variants={fadeUp}
      transition={{ duration: 0.5, ease: "easeOut" }}
      href={href}
      download={download}
      rel={rel}
      aria-label={ariaLabel}
      className={`rounded-sm border px-5 py-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${className}`}
    >
      {children}
    </motion.a>
  );
};

export default Button;
