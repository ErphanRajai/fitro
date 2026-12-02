import { CreditCard, Dumbbell, House, UserRound } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { FitroAbout } from "./fitro-about";
import { FitroHeader } from "./fitro-header";
import { FitroMain } from "./fitro-main";
import type { HeaderPage } from "./header-navigation";
import { accountUrl } from "./site";
import "./information.css";

export function InformationPage({ activePage, children }: { activePage: HeaderPage; children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main">رفتن به محتوای اصلی</a>
      <FitroHeader activePage={activePage} />
      <FitroMain>
        <div className="frame information-page">{children}</div>
      </FitroMain>
      <FitroAbout localPolicies={activePage === "account" || activePage === "cart"} />
      <nav className="bottom-nav glass-surface" aria-label="دسترسی سریع">
        <Link href="/" prefetch={false}><House size={23} aria-hidden="true" />خانه</Link>
        <Link href="/gyms" prefetch={false}><Dumbbell size={23} aria-hidden="true" />باشگاه‌ها</Link>
        <Link href="/shop" prefetch={false}><CreditCard size={23} aria-hidden="true" />بسته‌ها</Link>
        <Link href={accountUrl(activePage)} prefetch={false} aria-current={activePage === "account" ? "page" : undefined}><UserRound size={23} aria-hidden="true" />ورود</Link>
      </nav>
    </>
  );
}
