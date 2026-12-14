import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { MdContentPaste, MdCheck } from "react-icons/md";

import IntroSection from "../components/IntroSection";
import Container from "../components/Container";
import { contactLinks } from "../data/contactLinks";

const EMAIL = "maxsuel.dev@gmail.com";

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Não foi possível copiar o e-mail:", error);
    }
  };

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 25,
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
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
      },
    },
  };

  return (
    <section
      id="contato"
      aria-label="Entre em contato"
      className="border-y border-white/10 py-14 sm:py-15 lg:py-20"
    >
      <Container>
        <div className="mb-8">
          <IntroSection
            description="04 / CONTATO"
            title="Vamos conversar?"
            subtitle="Estou aberto a oportunidades profissionais e conexões na área de tecnologia. Entre em contato pelos canais abaixo."
          />
        </div>

        <motion.div
          variants={staggerContainer}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {contactLinks.map((link) => {
            const isEmail = link.label === "E-mail";

            if (isEmail) {
              return (
                <motion.div
                  key={link.label}
                  variants={fadeUp}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.5,
                    ease: "easeOut",
                  }}
                  className="group flex min-w-0 items-center justify-between gap-4 rounded-xl border border-white/10 bg-surface p-5 transition-colors hover:border-accent/50 hover:bg-accent/5"
                >
                  <a href={link.href} className="min-w-0 flex-1">
                    <span className="block text-sm text-muted">
                      {link.label}
                    </span>

                    <span className="mt-1 block truncate font-medium text-foreground">
                      {EMAIL}
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={copied ? "E-mail copiado" : "Copiar e-mail"}
                    className="cursor-pointer flex shrink-0 items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm text-muted transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {copied ? (
                      <>
                        <MdCheck aria-hidden="true" size={18} />
                        <span>Copiado!</span>
                      </>
                    ) : (
                      <>
                        <MdContentPaste aria-hidden="true" size={18} />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </motion.div>
              );
            }

            return (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                variants={fadeUp}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.5,
                  ease: "easeOut",
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                className="group flex min-w-0 items-center justify-between gap-4 rounded-xl border border-white/10 bg-surface p-5 transition-colors hover:border-accent/50 hover:bg-accent/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <div className="min-w-0">
                  <span className="block text-sm text-muted">{link.label}</span>

                  <span className="mt-1 block truncate font-medium text-foreground">
                    {link.href}
                  </span>
                </div>
              </motion.a>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
