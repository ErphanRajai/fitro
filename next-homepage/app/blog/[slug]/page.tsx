import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InformationPage } from "../../information-page";
import { magazinePosts } from "../magazine-content";
import "../magazine.css";

type ArticlePageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return magazinePosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = magazinePosts.find((candidate) => candidate.slug === slug);
  if (!post) notFound();
  return { title: `${post.title} | مجله فیت‌رو`, description: post.excerpt };
}

export default async function MagazineArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = magazinePosts.find((candidate) => candidate.slug === slug);
  if (!post) notFound();

  const related = magazinePosts.find((candidate) => candidate.slug !== slug && candidate.category === post.category)
    ?? magazinePosts[0];

  return (
    <InformationPage activePage="blog">
      <article className="magazine-detail">
        <header>
          <Link className="magazine-back" href="/blog/">
            <ArrowRight size={17} aria-hidden="true" /> بازگشت به مجله
          </Link>
          <p className="magazine-topic">{post.category}</p>
          <h1>{post.title}</h1>
          <p className="magazine-deck">{post.excerpt}</p>
        </header>
        <img className="magazine-detail-cover" src={`/images/${post.cover}`} alt="" width={900} height={430}
          srcSet={post.coverSmall && `/images/${post.coverSmall} 640w, /images/${post.cover} 1200w`}
          sizes="(max-width: 980px) 92vw, 900px"
          style={{ objectPosition: post.coverPosition }} fetchPriority="high" />
        <div className="magazine-body">
          {post.sections.map(({ title, paragraphs }) => (
            <section key={title}>
              <h2>{title}</h2>
              {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
          <aside className="magazine-sources" aria-labelledby="magazine-source-title">
            <h2 id="magazine-source-title">منابع و متن اصلی</h2>
            <p>برگردان و اقتباس فارسی از منابع زیر</p>
            <ul>
              {post.sources.map(({ name, title, url }) => (
                <li key={url}>
                  <a href={url}>
                    <span>{title} <bdi lang="en">({name})</bdi></span>
                    <ArrowUpLeft size={16} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </aside>
          <div className="magazine-related">
            <h2>راهنمای بعدی</h2>
            <Link href={`/blog/${related.slug}/`}>
              {related.title} <ArrowLeft size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    </InformationPage>
  );
}

