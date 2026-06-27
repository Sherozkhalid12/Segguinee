export type NavItem = {
  label: string;
  href?: string;
  children?: NavItem[];
};

export const mainNavigation: NavItem[] = [
  { label: "Accueil", href: "/" },
  {
    label: "SEG",
    children: [
      { label: "Présentation", href: "/presentation" },
      { label: "Historique", href: "/historique" },
      { label: "Nos projets", href: "/nos-projets" },
    ],
  },
  {
    label: "L'eau et la Guinée",
    children: [
      { label: "L'eau pour tous", href: "/l-eau-pour-tous" },
      { label: "Sensibilisation", href: "/sensibilisation" },
      { label: "Cycle de l'eau", href: "/cycle-de-leau" },
    ],
  },
  {
    label: "Services",
    children: [
      { label: "Abonnement et facturation", href: "/abonnement-et-facturation" },
      { label: "Branchement", href: "/branchement" },
      { label: "Conseils utiles", href: "/conseils-utiles" },
    ],
  },
  { label: "Actualités", href: "/annonces-actualites" },
  { label: "Médiathèques", href: "/galerie" },
  { label: "Directions régionales", href: "/contact" },
];

export const footerLinks = [
  { label: "Accueil", href: "/" },
  { label: "Abonnement et facturation", href: "/abonnement-et-facturation" },
  { label: "Historique", href: "/historique" },
  { label: "Nos projets", href: "/nos-projets" },
  { label: "Présentation", href: "/presentation" },
  { label: "Annonces et actualités", href: "/annonces-actualites" },
  { label: "Branchement", href: "/branchement" },
  { label: "Conseils utiles", href: "/conseils-utiles" },
  { label: "Contact", href: "/contact" },
  { label: "Médiathèque", href: "/galerie" },
];
