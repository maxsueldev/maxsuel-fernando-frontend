type FilterElementProps = {
  children: React.ReactNode;
  className?: string;
  onClick: () => void;
};

const FilterElement = ({
  children,
  className = "",
  onClick,
}: FilterElementProps) => {
  return (
    <button
      onClick={onClick}
      className={`text-sm min-w-16 h-8 px-4 rounded-4xl bg-surface border cursor-pointer hover:text-accent hover:border-accent hover:bg-accent/10 whitespace-nowrap ${className}`}
    >
      {children}
    </button>
  );
};

export default FilterElement;
