"use client";

import { useEffect, useRef, useState } from "react";

type CounterProps = {
  end: number;
  label: string;
  suffix?: string;
  prefix?: string;
};

function AnimatedCounter({ end, label, suffix = "", prefix = "" }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const startTime = performance.now();

          const animate = (now: number) => {
            const progress = Math.min((now - startTime) / duration, 1);
            setCount(Math.floor(end * progress));
            if (progress < 1) requestAnimationFrame(animate);
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 },
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  const formatted = count.toLocaleString("fr-FR");

  return (
    <div ref={ref} className="text-center text-white">
      <div className="font-[family-name:var(--font-montserrat)] text-4xl font-bold md:text-5xl">
        {prefix}
        {formatted}
        {suffix}
      </div>
      <p className="mt-2 text-sm uppercase tracking-wide text-gray-200">{label}</p>
    </div>
  );
}

export default function CounterSection() {
  return (
    <section className="bg-[#0066cc] py-14">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-3 lg:px-6">
        <AnimatedCounter
          end={60000000}
          label="Mètre cube en production annuel"
        />
        <AnimatedCounter
          end={150000000000}
          label="GNF de besoin en investissement annuel"
          suffix=""
        />
        <AnimatedCounter
          end={164500000}
          label="Litres d'eau en production par jour"
        />
      </div>
    </section>
  );
}
