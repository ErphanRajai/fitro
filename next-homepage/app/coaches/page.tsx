import type { Metadata } from "next";
import { CreditCard, Dumbbell, House, UserRound } from "lucide-react";
import { FitroAbout } from "../fitro-about";
import { FitroHeader } from "../fitro-header";
import { FitroMain } from "../fitro-main";
import { account, shop } from "../site";
import { CoachDirectory } from "./coach-directory";
import "maplibre-gl/dist/maplibre-gl.css";
import "./coaches.css";

export const metadata: Metadata = {
  title: "مربیان | فیت‌رو",
  description: "مربی مناسب را بر اساس رشته، باشگاه محل فعالیت و زمان مراجعه پیدا کن.",
};

export default function CoachesPage() {
  return (
    <>
      <a className="skip-link" href="#main">رفتن به محتوای اصلی</a>
      <FitroHeader activePage="coaches" />
      <FitroMain><CoachDirectory /></FitroMain>
      <FitroAbout />
      <nav className="bottom-nav glass-surface" aria-label="دسترسی سریع">
        <a href="/"><House size={23} aria-hidden="true" />خانه</a>
        <a href="/gyms"><Dumbbell size={23} aria-hidden="true" />باشگاه‌ها</a>
        <a href={shop}><CreditCard size={23} aria-hidden="true" />بسته‌ها</a>
        <a href={account}><UserRound size={23} aria-hidden="true" />ورود</a>
      </nav>
    </>
  );
}
