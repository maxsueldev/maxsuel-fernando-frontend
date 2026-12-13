import { motion, useReducedMotion } from "motion/react";

type ButtonProps = {
  children: React.ReactNode;
  className?: string;
  href?: string;
  target?: string;
  download?: string;
  rel?: string;
  ariaLabel?: string;
  px?: string;
  py?: string;
  text?: string;
  onClick?: () => void;
};

const Button = ({
  children,
  className = "",
  href,
  target,
  download,
  rel,
  ariaLabel,
  px = "px-5",
  py = "py-4",
  text = "",
  onClick,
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
      target={target}
      download={download}
      rel={rel}
      aria-label={ariaLabel}
      onClick={onClick}
      className={`rounded-sm border ${px} ${py} ${text} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${className}`}
    >
      {children}
    </motion.a>
  );
};

export default Button;
