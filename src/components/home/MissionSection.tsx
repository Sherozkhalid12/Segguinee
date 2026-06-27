const missionItems = [
  "La production et la distribution de l'eau potable dans tous les centres urbains du pays",
  "L'exploitation, l'entretien, la réhabilitation, le renouvellement et le développement des installations d'eau potable",
  "La gestion du patrimoine et de tous droits et obligations qui en découlent",
];

export default function MissionSection() {
  return (
    <section className="bg-[#0066cc] py-16 text-white">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <h2 className="mb-8 text-center font-[family-name:var(--font-montserrat)] text-3xl font-bold">
          Notre mission
        </h2>
        <ul className="mx-auto max-w-3xl space-y-4">
          {missionItems.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#d20505] text-xs font-bold">
                ✓
              </span>
              <span className="text-lg leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
