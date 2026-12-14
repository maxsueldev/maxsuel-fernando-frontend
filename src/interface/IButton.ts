export interface IButton {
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
}
