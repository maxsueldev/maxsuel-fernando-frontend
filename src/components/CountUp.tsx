import { animate } from "motion/react";
import { useEffect, useState } from "react";
import type { ICountUp } from "../interface/ICountUp";

function CountUp({ value, duration = 2, suffix = "" }: ICountUp) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const controls = animate(0, value, {
      duration,
      ease: "easeOut",
      onUpdate: (latest) => {
        setCount(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [value, duration]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default CountUp;
