import Container from "./Container";
import { FaArrowCircleUp } from "react-icons/fa";

function Footer() {
  return (
    <footer className="py-6 border-t border-white/10">
      <Container className="flex flex-wrap flex-col gap-1 sm:items-center md:flex-row md:justify-between">
        <span className="text-xs text-muted font-mono">
          MAXSUEL / FRONT-END DEVELOPER
        </span>

        <div className="flex items-center gap-4">
          <span className="text-xs text-accent font-mono">
            Código, aprendizado e evolução contínua
          </span>
          <a href="#inicio">
            <FaArrowCircleUp href="#projects" className="text-2xl" />
          </a>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
