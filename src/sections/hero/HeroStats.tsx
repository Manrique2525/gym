"use client";

import { Stat } from "@/components/common/Stat";
import type { Stat as StatType } from "@/types";

interface HeroStatsProps {
  stats: StatType[];
}

export function HeroStats({ stats }: HeroStatsProps) {
  return (
    <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/10 pt-8 md:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="hero-stat">
          <Stat stat={stat} />
        </div>
      ))}
    </div>
  );
}
