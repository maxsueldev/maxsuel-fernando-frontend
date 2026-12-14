import type { IButton } from "../interface/IButton";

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
}: IButton) => {
  return (
    <a
      href={href}
      target={target}
      download={download}
      rel={rel}
      aria-label={ariaLabel}
      onClick={onClick}
      className={`${px} ${py} ${text} rounded-sm border focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${className}`}
    >
      {children}
    </a>
  );
};

export default Button;
