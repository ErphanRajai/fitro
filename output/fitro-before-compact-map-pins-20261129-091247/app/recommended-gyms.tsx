import { ArrowLeft, List, MapPin } from "lucide-react";
import { HomeGymMap } from "./home-gym-map";
import { gyms } from "./site";
import "maplibre-gl/dist/maplibre-gl.css";
import "./gyms/gyms.css";

export function RecommendedGyms() {
  return (
    <section id="explore-map" className="frame map-discovery" aria-labelledby="map-discovery-title">
      <div className="map-discovery-layout">
        <div className="map-discovery-copy glass-surface">
          <h2 id="map-discovery-title">باشگاه‌ها روی نقشه</h2>
          <p>برای دیدن نام و رشتهٔ ورزشی هر محل، روی نشان آن بزنید.</p>
          <div className="map-discovery-links">
            <a className="primary-link" href={`${gyms}?gx_view=map#gym-map`}>
              <MapPin size={19} aria-hidden="true" />
              باز کردن نقشه
              <ArrowLeft size={17} aria-hidden="true" />
            </a>
            <a className="map-discovery-list" href={gyms}>
              <List size={18} aria-hidden="true" />
              فهرست باشگاه‌ها
            </a>
          </div>
          <p className="map-discovery-note">نشان‌های ورزشی از منابع عمومی‌اند. همکاری این مکان‌ها با فیت‌رو تأیید نشده است.</p>
        </div>
        <HomeGymMap />
      </div>
    </section>
  );
}
