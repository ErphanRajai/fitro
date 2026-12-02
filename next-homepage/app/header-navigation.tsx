import Link from "next/link";
import { about, contact, gyms, shop } from "./site";

const pages = [
  { id: "home", label: "صفحه اصلی", href: "/" },
  { id: "gyms", label: "باشگاه‌ها", href: gyms },
  { id: "coaches", label: "مربیان", href: "/coaches" },
  { id: "shop", label: "بستهٔ امتیاز", href: shop },
  { id: "blog", label: "مجله فیت‌رو", href: "/blog" },
  { id: "about", label: "درباره ما", href: about },
  { id: "contact", label: "تماس با ما", href: contact },
] as const;

export type HeaderPage = (typeof pages)[number]["id"] | "account" | "cart";

export function PrimaryHeaderNavigation({ activePage }: { activePage: HeaderPage }) {
  return (
    <nav className="header-nav" aria-label="ناوبری اصلی">
      {pages.map(({ id, href, label }) => (
        <Link key={id} href={href} prefetch={false} aria-current={id === activePage ? "page" : undefined}>{label}</Link>
      ))}
    </nav>
  );
}
