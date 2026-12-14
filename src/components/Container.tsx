import type { IContainer } from "../interface/IContainer";

// Define o padding lateral de todas as sections
const Container = ({ children, className = "" }: IContainer) => {
  return (
    <div
      className={`px-8 sm:px-10 md:px-14 lg:px-18 mx-auto w-full max-w-7xl ${className}`}
    >
      {children}
    </div>
  );
};

export default Container;
