import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";

const navigation = [
  { label: "Projetos", href: "#projetos" },
  { label: "Tecnologias", href: "#tecnologias" },
  { label: "Experiências", href: "#experiencias" },
  { label: "Contato", href: "#contato" },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-surface/40 backdrop-blur-md">
      <nav
        aria-label="Navegação principal"
        className="relative mx-auto flex max-w-7xl items-center justify-between px-8 sm:px-10 md:px-8 lg:px-14 xl:px-16 py-5"
      >
        {/* Logo */}
        <a
          href="#inicio"
          aria-label="Maxsuel - Página inicial"
          onClick={closeMenu}
          className="rounded-sm font-display text-xl font-bold tracking-wider focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          MAXSUEL<span className="text-accent">.</span>
        </a>

        {/* Navegação desktop */}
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

        {/* Botão hamburguer mobile */}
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

        {/* Menu mobile animado */}
        <AnimatePresence initial={false}>
          {isMenuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{
                opacity: 0,
                y: shouldReduceMotion ? 0 : -10,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: shouldReduceMotion ? 0 : -10,
              }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.2,
                ease: "easeOut",
              }}
              className="absolute left-0 top-full z-50 flex w-full flex-col gap-4 border-t border-white/10 bg-[#0b1020] px-6 py-6 shadow-xl md:hidden"
            >
              {navigation.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  initial={{
                    opacity: 0,
                    y: shouldReduceMotion ? 0 : -5,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.2,
                    delay: shouldReduceMotion ? 0 : index * 0.05,
                  }}
                  className="rounded-sm py-2 text-sm text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  {item.label}
                </motion.a>
              ))}

              {/* Botão de contato mobile */}
              <a
                href="#contato"
                onClick={closeMenu}
                className="mt-2 w-fit rounded-sm border border-accent px-4 py-3 font-mono text-xs text-accent transition-colors hover:bg-accent hover:text-bg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                VAMOS CONVERSAR
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Botão de contato desktop */}
        <a
          href="#contato"
          className="hidden rounded-sm border border-accent px-4 py-2 font-mono text-xs text-accent transition-colors hover:bg-accent hover:text-bg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:inline-flex"
        >
          VAMOS CONVERSAR
        </a>
      </nav>
    </header>
  );
}

export default Navbar;
