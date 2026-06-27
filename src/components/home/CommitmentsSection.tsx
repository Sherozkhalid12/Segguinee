const commitments = [
  {
    title: "QUALITÉ DE L'EAU",
    description: "Offrir à la population une eau potable de qualité.",
    icon: "💧",
  },
  {
    title: "DÉVELOPPEMENT DES INSTALLATIONS",
    description:
      "L'exploitation, l'entretien, la réhabilitation, le renouvellement et le développement des installations d'eau potable.",
    icon: "🏗️",
  },
  {
    title: "PROTECTION DU PATRIMOINE",
    description: "La gestion du patrimoine et de tous droits et obligations qui en découlent.",
    icon: "🛡️",
  },
  {
    title: "RESPECTER LA RÈGLEMENTATION",
    description:
      "La SEG s'engage à respecter les règlementations en vigueur dans le cadre législatif et réglementaire actuel du secteur de l'eau potable.",
    icon: "📋",
  },
];

export default function CommitmentsSection() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-[family-name:var(--font-montserrat)] text-3xl font-bold text-[#444]">
            L&apos;eau de qualité de Guinée
          </h2>
          <p className="mt-2 text-xl font-semibold text-[#d20505]">Nos Engagements</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {commitments.map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-gray-100 bg-white p-6 text-center shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-4 text-4xl">{item.icon}</div>
              <h3 className="font-[family-name:var(--font-montserrat)] text-sm font-bold uppercase tracking-wide text-[#d20505]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
