import type { IIndicatorCounter } from "../interface/IIndicatorCounter";
import CountUp from "./CountUp";

const IndicatorCounter = ({
  value,
  suffix,
  indicatorName,
}: IIndicatorCounter) => {
  return (
    <div>
      <p className="text-3xl sm:text-4xl font-bold text-white">
        <CountUp value={value} suffix={suffix} />
      </p>
      <p>{indicatorName}</p>
    </div>
  );
};

export default IndicatorCounter;
