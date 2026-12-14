import type { IFilterElement } from "../interface/IFilterElement";

const FilterElement = ({
  children,
  className = "",
  onClick,
}: IFilterElement) => {
  return (
    <button
      onClick={onClick}
      className={`px-4 text-sm min-w-16 h-8 shrink-0 snap-start rounded-4xl bg-surface border cursor-pointer hover:text-accent hover:border-accent hover:bg-accent/10 whitespace-nowrap ${className}`}
    >
      {children}
    </button>
  );
};

export default FilterElement;
