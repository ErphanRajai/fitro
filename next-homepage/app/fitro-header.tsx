import { ShoppingCart, UserRound } from "lucide-react";
import Link from "next/link";
import { Brand } from "./brand";
import { PrimaryHeaderNavigation, type HeaderPage } from "./header-navigation";
import { accountUrl, cart } from "./site";
import { SiteHeader } from "./site-header";

export function FitroHeader({ activePage }: { activePage: HeaderPage }) {
  return (
    <SiteHeader>
      <div className="frame header-inner">
        <Brand />
        <PrimaryHeaderNavigation activePage={activePage} />
        <div className="header-actions">
          <Link href={accountUrl(activePage)} prefetch={false} className="account-link glass-surface" aria-current={activePage === "account" ? "page" : undefined}><UserRound size={17} aria-hidden="true" /> ورود / ثبت‌نام</Link>
          <Link href={cart} prefetch={false} className="icon-button glass-surface" aria-label="سبد خرید" aria-current={activePage === "cart" ? "page" : undefined}><ShoppingCart size={20} aria-hidden="true" /></Link>
        </div>
      </div>
    </SiteHeader>
  );
}
