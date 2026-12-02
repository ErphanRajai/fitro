import type { Metadata } from "next";
import { CreditCard, Dumbbell, House, UserRound } from "lucide-react";
import { FitroAbout } from "../fitro-about";
import { FitroHeader } from "../fitro-header";
import { FitroMain } from "../fitro-main";
import { account, shop } from "../site";
import { GymDirectory } from "./gym-directory";
import "maplibre-gl/dist/maplibre-gl.css";
import "./gyms.css";

export const metadata: Metadata = {
  title: "باشگاه‌ها | فیت‌رو",
  description: "باشگاه‌های فیت‌رو را بر اساس شهر، رشته، امکانات و شرایط پذیرش روی نقشه و در فهرست پیدا کن.",
};

export default function GymsPage() {
  return (
    <>
      <a className="skip-link" href="#main">رفتن به محتوای اصلی</a>
      <FitroHeader activePage="gyms" />
      <FitroMain><GymDirectory /></FitroMain>
      <FitroAbout />
      <nav className="bottom-nav glass-surface" aria-label="دسترسی سریع">
        <a href="/"><House size={23} aria-hidden="true" />خانه</a>
        <a href="/gyms" aria-current="page"><Dumbbell size={23} aria-hidden="true" />باشگاه‌ها</a>
        <a href={shop}><CreditCard size={23} aria-hidden="true" />بسته‌ها</a>
        <a href={account}><UserRound size={23} aria-hidden="true" />ورود</a>
      </nav>
    </>
  );
}
