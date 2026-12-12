import { animate } from "motion/react";
import { useEffect, useState } from "react";

type CountUpProps = {
  value: number;
  duration?: number;
  suffix?: string;
};

function CountUp({ value, duration = 2, suffix = "" }: CountUpProps) {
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
