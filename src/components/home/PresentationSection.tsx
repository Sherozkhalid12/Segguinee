export default function PresentationSection() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-[family-name:var(--font-montserrat)] text-3xl font-bold text-[#444] md:text-4xl">
            Présentation de la SEG
          </h2>
          <h3 className="mt-4 text-lg font-medium text-[#d20505]">
            Siège social : Almamya, commune de Kaloum, Conakry
          </h3>
        </div>

        <div className="mx-auto mt-10 max-w-4xl space-y-6 text-justify leading-relaxed text-gray-700">
          <p>
            La Société des Eaux de Guinée (SEG-SA) est une société anonyme publique dotée de la
            personnalité juridique, de l&apos;autonomie financière et de gestion. Elle est placée
            sous la tutelle technique du Ministère en charge de l&apos;hydraulique et le Ministère
            des finances assure la tutelle financière.
          </p>
          <p>
            La SEG-SA est dirigée par une Direction générale composée de 3 membres :
          </p>
          <ol className="list-decimal space-y-2 pl-6">
            <li>Un Directeur Général ;</li>
            <li>Un Directeur Général Adjoint chargé de l&apos;Exploitation et de la Qualité ;</li>
            <li>
              Un Directeur Général Adjoint chargé des Infrastructures et du Développement.
            </li>
          </ol>
          <p>
            Les relations entre la SEG-SA et l&apos;Etat sont régies par un contrat de programme
            triennal qui définit les engagements réciproques des contractants. Elle est chargée de
            la gestion de l&apos;exploitation, de l&apos;entretien, de la réhabilitation, du
            renouvellement, du patrimoine et de tous les droits et obligations qui en découlent, et
            du développement des installations de l&apos;hydraulique urbaine en vue d&apos;assurer
            la fourniture d&apos;eau potable en République de Guinée.
          </p>
        </div>
      </div>
    </section>
  );
}
