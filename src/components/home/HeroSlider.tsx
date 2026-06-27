"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  {
    image: "https://segguinee.com/wp-content/uploads/2021/02/drop-of-water-578897_1920.jpg",
    title: "Société des Eaux de Guinée",
    subtitle: "La plus grande agglomération d'eau potable au Guinée",
  },
  {
    image: "https://segguinee.com/wp-content/uploads/2023/01/DSC_8157-scaled.jpg",
    title: "Société des Eaux de Guinée",
    subtitle: "L'eau potable pour tous les Guinéens",
  },
  {
    image: "https://segguinee.com/wp-content/uploads/2023/01/DSC_8232-scaled.jpg",
    title: "Société des Eaux de Guinée",
    subtitle: "Investir dans la qualité de l'eau",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[420px] overflow-hidden md:h-[520px] lg:h-[600px]">
      {slides.map((slide, index) => (
        <div
          key={slide.image}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            className="object-cover"
            priority={index === 0}
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/45" />
        </div>
      ))}

      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto w-full max-w-7xl px-4 lg:px-6">
          <div className="max-w-2xl text-white">
            <h1 className="font-[family-name:var(--font-montserrat)] text-3xl font-bold leading-tight md:text-5xl lg:text-6xl">
              {slides[current].title}
            </h1>
            <p className="mt-4 text-lg text-gray-200 md:text-xl">{slides[current].subtitle}</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Slide ${index + 1}`}
            onClick={() => setCurrent(index)}
            className={`h-2.5 w-2.5 rounded-full transition-colors ${
              index === current ? "bg-[#d20505]" : "bg-white/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
