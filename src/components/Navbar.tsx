import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";

import Container from "./Container";
import { navigation } from "../data/navigation";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const closeMenu = () => setIsMenuOpen(false);

  const menuVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : -10,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.2,
        ease: "easeOut" as const,
        staggerChildren: shouldReduceMotion ? 0 : 0.05,
      },
    },
    exit: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : -10,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.15,
        ease: "easeIn" as const,
      },
    },
  };

  const linkVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : -5,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  const linkTransition = {
    duration: shouldReduceMotion ? 0 : 0.2,
    ease: "easeOut" as const,
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-surface/40 backdrop-blur-md">
      <nav aria-label="Navegação principal">
        <Container className="relative flex items-center justify-between py-5">
          {/* Logo */}
          <a
            href="#inicio"
            aria-label="Maxsuel - Página inicial"
            onClick={closeMenu}
            className="rounded-sm font-display text-xl font-bold tracking-wider focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            MAXSUEL<span className="text-accent">.</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-sm py-2 text-sm text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className="rounded-sm p-1 text-accent transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:hidden"
          >
            {isMenuOpen ? (
              <X size={34} strokeWidth={1.7} />
            ) : (
              <Menu size={34} strokeWidth={1.7} />
            )}
          </button>

          {/* Mobile Navigation */}
          <AnimatePresence initial={false}>
            {isMenuOpen && (
              <motion.div
                id="mobile-menu"
                variants={menuVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="absolute left-0 top-full z-50 flex w-full flex-col gap-4 border-t border-white/10 bg-bg px-6 py-6 shadow-xl md:hidden"
              >
                {navigation.map((item) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    variants={linkVariants}
                    transition={linkTransition}
                    className="rounded-sm py-2 text-sm text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  >
                    {item.label}
                  </motion.a>
                ))}

                {/* Mobile Contact Button */}
                <motion.a
                  href="#contato"
                  onClick={closeMenu}
                  variants={linkVariants}
                  transition={linkTransition}
                  className="mt-2 w-fit rounded-sm border border-accent px-4 py-3 font-mono text-xs text-accent transition-colors hover:bg-accent hover:text-bg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  VAMOS CONVERSAR
                </motion.a>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Desktop Contact Button */}
          <a
            href="#contato"
            className="hidden rounded-sm border border-accent px-4 py-2 font-mono text-xs text-accent transition-colors hover:bg-accent hover:text-bg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:inline-flex"
          >
            VAMOS CONVERSAR
          </a>
        </Container>
      </nav>
    </header>
  );
}

export default Navbar;
