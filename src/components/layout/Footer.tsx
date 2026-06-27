import Link from "next/link";
import { SITE } from "@/lib/constants";
import { footerLinks } from "@/lib/navigation";

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-gray-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-2 lg:grid-cols-4 lg:px-6">
        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li>{SITE.contact.address}</li>
            <li>
              <span className="font-semibold text-[#d20505]">NUMERO VERT</span> {SITE.contact.phone}
            </li>
            <li>
              <a href={`mailto:${SITE.contact.email}`} className="hover:text-white">
                {SITE.contact.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Liens</h3>
          <ul className="space-y-1 text-sm">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
            Modes de paiement
          </h3>
          <ul className="space-y-1 text-sm">
            <li>Orange Money</li>
            <li>TPE</li>
            <li>Encaissement sur site</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Partenaire</h3>
          <p className="text-sm">SEG Guinée</p>
          <div className="mt-4">
            <p className="mb-2 text-sm font-semibold text-white">Suivez-nous!</p>
            <div className="flex gap-3">
              <a href={SITE.social.facebook} className="rounded bg-[#d20505] px-3 py-1 text-xs text-white hover:bg-[#a00404]">
                Facebook
              </a>
              <a href={SITE.social.twitter} className="rounded bg-[#d20505] px-3 py-1 text-xs text-white hover:bg-[#a00404]">
                Twitter
              </a>
              <a href={SITE.social.linkedin} className="rounded bg-[#d20505] px-3 py-1 text-xs text-white hover:bg-[#a00404]">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 py-4 text-center text-xs text-gray-500">
        © Copyright {new Date().getFullYear()} SEG Guinée – Tous droits réservés – Propulsé par Netsen Group
      </div>
    </footer>
  );
}
