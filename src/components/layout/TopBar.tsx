import { SITE } from "@/lib/constants";

export default function TopBar() {
  return (
    <div className="bg-[#007ac1] text-sm text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 lg:px-6">
        <div className="flex flex-wrap items-center gap-4">
          <a href="tel:119" className="transition-opacity hover:opacity-80">
            📞 {SITE.contact.phone}
          </a>
          <a
            href={`mailto:${SITE.contact.email}`}
            className="transition-opacity hover:opacity-80"
          >
            ✉️ {SITE.contact.email}
          </a>
        </div>
        <p className="hidden text-xs sm:block">{SITE.contact.address}</p>
      </div>
    </div>
  );
}
