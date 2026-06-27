import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <h1 className="font-[family-name:var(--font-montserrat)] text-6xl font-bold text-[#d20505]">
        404
      </h1>
      <p className="mt-4 text-xl text-gray-600">Page introuvable</p>
      <Link
        href="/"
        className="mt-8 rounded bg-[#d20505] px-6 py-3 text-sm font-semibold text-white hover:bg-[#a00404]"
      >
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
