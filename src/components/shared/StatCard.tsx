/**
 * StatCard — animated impact counter. Counts up when scrolled into view.
 */
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { Statistic } from "@/types";
import { useCountUp } from "@/hooks/useCountUp";
import { formatNumber } from "@/utils/format";
import { fadeUp } from "@/animations/variants";

export function StatCard({ stat }: { stat: Statistic }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const value = useCountUp(stat.value, inView);
  const Icon = stat.icon;

  return (
    <motion.div ref={ref} variants={fadeUp} className="flex flex-col items-center text-center">
      <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-white/10">
        <Icon aria-hidden className="size-6 text-gold" />
      </div>
      <p className="font-stat text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
        {formatNumber(value)}
        {stat.suffix && <span className="text-crimson-300">{stat.suffix}</span>}
      </p>
      <p className="mt-2 text-sm font-medium text-navy-300">{stat.label}</p>
    </motion.div>
  );
}
