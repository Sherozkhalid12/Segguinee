import Image from "next/image";

export default function ChartSection() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="text-center">
          <h2 className="font-[family-name:var(--font-montserrat)] text-3xl font-bold text-[#444]">
            Évolution du secteur urbain de l&apos;eau en Guinée
          </h2>
          <p className="mt-2 text-lg text-gray-600">Investir dans la qualité de l&apos;eau</p>
        </div>
        <div className="mt-10 flex justify-center">
          <Image
            src="https://segguinee.com/wp-content/uploads/2023/02/Graph-SEG-1.png"
            alt="Graphique évolution du secteur urbain de l'eau en Guinée"
            width={1024}
            height={144}
            className="max-w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
}
