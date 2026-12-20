const BASE_NAVIGATION_LINKS = [
  { label: "Home", href: "#" },
  { label: "Pricing", href: "#" },
  { label: "Product", href: "#" },
  { label: "About Us", href: "#" },
  { label: "Careers", href: "#" },
  { label: "Community", href: "#" },
];

export const HEADER_NAVIGATION_LINKS = BASE_NAVIGATION_LINKS.slice(1);

export const FOOTER_NAVIGATION_LINKS = [
  ...BASE_NAVIGATION_LINKS,
  { label: "Privacy Policy", href: "#" },
];
