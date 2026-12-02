"use client";

import { ArrowLeft, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { MagazineCard } from "./magazine-content";

const formatCount = new Intl.NumberFormat("fa-IR");

function normalize(text: string) {
  return text.toLowerCase()
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[\u064b-\u065f]/g, "")
    .replace(/\u200c/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function MagazineArchive({ posts, categories }: {
  posts: MagazineCard[];
  categories: readonly MagazineCard["category"][];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<MagazineCard["category"] | "">("");
  const search = normalize(query);
  const matching = posts.filter((post) => (
    (!category || post.category === category) &&
    normalize(`${post.title} ${post.category} ${post.excerpt}`).includes(search)
  ));
  const visible = search || category ? matching : matching.slice(1);

  return (
    <section className="magazine-library" aria-labelledby="magazine-library-title">
      <div className="magazine-library-heading">
        <h2 id="magazine-library-title">راهنماهای تمرین</h2>
        <p role="status">{formatCount.format(visible.length)} راهنما</p>
      </div>

      <div className="magazine-toolbar">
        <div className="magazine-filters" role="group" aria-label="موضوع راهنماها">
          <button type="button" aria-pressed={!category} onClick={() => setCategory("")}>همه</button>
          {categories.map((label) => (
            <button key={label} type="button" aria-pressed={label === category} onClick={() => setCategory(label)}>
              {label}
            </button>
          ))}
        </div>
        <form className="magazine-search" role="search" onSubmit={(event) => event.preventDefault()}>
          <Search size={18} aria-hidden="true" />
          <input aria-label="جست‌وجوی راهنماها" placeholder="جست‌وجوی راهنماها" type="search"
            value={query} onChange={(event) => setQuery(event.target.value)} />
        </form>
      </div>

      {visible.length ? (
        <div className="magazine-grid">
          {visible.map((post) => (
            <article className="magazine-story" key={post.slug}>
              <Link href={`/blog/${post.slug}/`} prefetch={false}>
                <div className="magazine-story-cover">
                  <img src={`/images/${post.coverSmall ?? post.cover}`} alt="" width={640} height={400} loading="lazy"
                    style={{ objectPosition: post.coverPosition }} />
                </div>
                <div className="magazine-story-copy">
                  <p className="magazine-topic">{post.category}</p>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <span className="magazine-read">
                    {formatCount.format(post.minutes)} دقیقه مطالعه <ArrowLeft size={17} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="magazine-empty">
          <p>راهنمایی با این عبارت و موضوع پیدا نشد.</p>
          <button type="button" onClick={() => { setCategory(""); setQuery(""); }}>پاک کردن جست‌وجو و فیلتر</button>
        </div>
      )}
    </section>
  );
}

