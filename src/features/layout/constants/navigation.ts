export interface NavItem {
  label: string;
  labelKey: string;
  href: string;
  hasMenu?: boolean;
  menuType?: "destinations";
}

export const navItems: readonly NavItem[] = [
  { label: "Home", labelKey: "home", href: "/" },
  {
    label: "Experiences",
    labelKey: "destinations",
    href: "/#destinations",
    hasMenu: true,
    menuType: "destinations",
  },
  { label: "All tours", labelKey: "trips", href: "/trips" },
  { label: "Gallery", labelKey: "gallery", href: "/gallery" },
  { label: "Transfer", labelKey: "transfer", href: "/transfer" },
  { label: "Travel guide", labelKey: "blogs", href: "/blogs" },
  { label: "About Us", labelKey: "about", href: "/about" },
  { label: "Contact Us", labelKey: "contact", href: "/contact-us" },
] as const;
