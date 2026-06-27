export const SITE = {
  name: "SEG GUINÉE",
  tagline: "L'Eau c'est la VIE !",
  url: process.env.NEXT_PUBLIC_WORDPRESS_URL || "https://segguinee.com",
  logo: "https://segguinee.com/wp-content/uploads/2025/08/cropped-logo-seg-guinee-nimba.png",
  contact: {
    address: "Quartier Almamya BP: 150 Conakry – Rép. de Guinée",
    phone: "119",
    email: "contact@segguinee.com",
  },
  social: {
    facebook: "https://www.facebook.com/",
    twitter: "https://twitter.com/",
    linkedin: "https://www.linkedin.com/",
  },
} as const;

export const COLORS = {
  primary: "#d20505",
  primaryDark: "#a00404",
  text: "#444444",
  textMuted: "#656565",
  background: "#ffffff",
  backgroundAlt: "#f2f2f2",
  accent: "#0066cc",
} as const;
