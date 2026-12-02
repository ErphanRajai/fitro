import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { InformationPage } from "../information-page";
import { MagazineArchive } from "./magazine-archive";
import { magazineCategories, magazinePosts } from "./magazine-content";
import "./magazine.css";

export const metadata: Metadata = {
  title: "مجله فیت‌رو | راهنمای ورزش و تمرین",
  description: "راهنماهای فارسی و منبع‌دار برای شروع ورزش، تمرین قدرتی و هوازی، گرم‌کردن و سردکردن.",
};

export default function MagazinePage() {
  const [featured] = magazinePosts;
  const cards = magazinePosts.map(({ slug, title, category, excerpt, cover, coverSmall, coverPosition, minutes }) => ({
    slug, title, category, excerpt, cover, coverSmall, coverPosition, minutes,
  }));

  return (
    <InformationPage activePage="blog">
      <section className="magazine-masthead" aria-labelledby="magazine-title">
        <h1 id="magazine-title">مجله فیت‌رو</h1>
        <p>راهنماهای فارسی برای شروع ورزش و بهتر تمرین کردن</p>
      </section>

      <section className="magazine-feature" aria-labelledby="magazine-feature-title">
        <img className="magazine-feature-cover" src={`/images/${featured.cover}`} alt="" width={1200} height={800}
          srcSet={featured.coverSmall && `/images/${featured.coverSmall} 640w, /images/${featured.cover} 1200w`}
          sizes="(max-width: 620px) 92vw, (max-width: 1320px) 55vw, 740px"
          style={{ objectPosition: featured.coverPosition }} fetchPriority="high" />
        <div className="magazine-feature-copy">
          <p className="magazine-topic">{featured.category}</p>
          <h2 id="magazine-feature-title">{featured.title}</h2>
          <p>{featured.excerpt}</p>
          <Link className="primary-link" href={`/blog/${featured.slug}/`}>
            خواندن راهنما <ArrowLeft size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <MagazineArchive posts={cards} categories={magazineCategories} />
      <section className="information-panel information-prose glass-surface" aria-labelledby="magazine-next">
        <h2 id="magazine-next">باشگاه بعدی‌ات را پیدا کن.</h2>
        <Link className="primary-link" href="/gyms?gx_city&gx_status=active&gx_q&gx_view=grid" prefetch={false}>
          پیدا کردن باشگاه <ArrowLeft size={18} aria-hidden="true" />
        </Link>
      </section>
    </InformationPage>
  );
}

