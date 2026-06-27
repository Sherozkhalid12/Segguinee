import Link from "next/link";
import Image from "next/image";

const features = [
  {
    title: "L'eau pour tous",
    description:
      "Projet de renforcement du système d'alimentation en eau potable de la ville de Conakry",
    href: "/l-eau-pour-tous",
    image: "https://segguinee.com/wp-content/uploads/2021/04/infra-2.jpg",
  },
  {
    title: "Cycle de l'eau",
    description:
      "L'eau circule en permanence dans l'atmosphère sur la terre et sous la terre, entraînée dans un cycle sans fin",
    href: "/cycle-de-leau",
    image: "https://segguinee.com/wp-content/uploads/2021/02/drop-of-water-578897_1920.jpg",
  },
  {
    title: "Sensibilisation",
    description:
      "Le gaspillage d'eau de Guinée aux points de lavage crée des pertes de revenus énormes à la SEG",
    href: "/sensibilisation",
    image: "https://segguinee.com/wp-content/uploads/2023/01/DSC_8289-scaled.jpg",
  },
];

export default function FeatureCards() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.href}
              className="group overflow-hidden rounded-lg bg-white shadow-md transition-shadow hover:shadow-xl"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6">
                <h3 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-[#444]">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{feature.description}</p>
                <Link
                  href={feature.href}
                  className="mt-4 inline-block text-sm font-semibold text-[#d20505] hover:underline"
                >
                  En savoir plus →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
