import { Counter } from "@/components/animations/Counter";
import type { Stat as StatType } from "@/types";

interface StatProps {
  stat: StatType;
}

export function Stat({ stat }: StatProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <Counter
        value={stat.value}
        prefix={stat.prefix}
        suffix={stat.suffix}
        decimals={stat.decimals}
        className="font-display text-foreground text-3xl font-bold tabular-nums md:text-4xl"
      />
      <span className="text-muted-foreground text-sm">{stat.label}</span>
    </div>
  );
}
