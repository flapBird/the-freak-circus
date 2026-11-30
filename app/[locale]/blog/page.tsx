import { tMsg } from '@/lib/messages';
import Link from 'next/link';
import SafeImage from '@/components/SafeImage';
import AdSlot from '@/components/AdSlot';
import { NATIVE_AD } from '@/lib/ads';
import { getBlogPosts } from '@/lib/blog-posts';
import { buildMetadata, SITE_URL } from '@/lib/seo';
import { BLOG_TRANSLATED_LOCALES } from '@/lib/blog-posts';

type Props = { params: { locale: string } };

export async function generateMetadata({ params: { locale } }: Props) {
  const path = '/blog';
  return buildMetadata({
    title: tMsg(locale, 'meta.blogTitle'),
    description: tMsg(locale, 'meta.blogDesc'),
    canonical: `${SITE_URL}${locale === 'en' ? path : `/${locale}${path}`}`,
    availableLocales: BLOG_TRANSLATED_LOCALES,
    locale,
  });
}

export default async function BlogPage({ params: { locale } }: Props) {
  const p = locale === 'en' ? '' : `/${locale}`;
  const zh = locale === 'zh';
  const sorted = [...getBlogPosts(locale)].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  return (
    <main className="blog-index-page">
      <header className="page-hero blog-hero">
        <div className="page-container">
          <h1>{tMsg(locale, 'blog.title')}</h1>
          <p className="page-hero-lead">
            {tMsg(locale, 'blog.x0')}
          </p>
        </div>
      </header>

      <div className="page-container">
        <AdSlot className="inline-ad" label={tMsg(locale, 'landing.adLabel')} {...NATIVE_AD} />
      </div>

      <section className="page-section page-container" aria-label={zh ? '文章列表' : 'Article list'}>
        <div className="blog-card-grid">
        {sorted.map((post) => {
          const dateDisplay = new Date(`${post.date}T00:00:00Z`).toLocaleDateString(locale === 'zh' ? 'zh-CN' : 'en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            timeZone: 'UTC',
          });

          return (
            <article key={post.slug} className="blog-card">
              <Link href={`${p}/blog/${post.slug}`} className="blog-card-link">
                <div className="blog-card-image">
                  <SafeImage src={post.image} alt={post.imageAlt} width={900} height={560} />
                  <span className="blog-card-hover">{zh ? '阅读文章' : 'Read article'} →</span>
                </div>
                <div className="blog-card-body">
                  <div className="blog-tag-row">
                  {post.tags.map((tag) => (
                    <span key={tag} className="blog-tag">{tag}</span>
                  ))}
                  </div>
                  <h2>{post.title}</h2>
                  <p>{post.description}</p>
                  <div className="blog-card-meta">
                    <time dateTime={post.date}>{dateDisplay}</time>
                    <span>{post.readingTime}</span>
                    <strong>{zh ? '阅读全文' : 'Read more'} →</strong>
                  </div>
                </div>
              </Link>
            </article>
          );
        })}
        </div>
      </section>

      <section className="page-section page-container">
        <div className="reference-card">
          <h2>{zh ? '常用指南' : 'Frequently used guides'}</h2>
          <div className="blog-related-list">
            <Link href={`${p}/endings`}><span>{zh ? '结局与路线' : 'Endings and routes'}</span><small>{zh ? '已实装与计划中的区分' : 'Implemented vs planned'} →</small></Link>
            <Link href={`${p}/characters/heights`}><span>{zh ? '身高与年龄顺序' : 'Heights and age order'}</span><small>{zh ? '官方完整数据' : 'The full official chart'} →</small></Link>
            <Link href={`${p}/save`}><span>{zh ? '存档与继续' : 'Saving and resuming'}</span><small>{zh ? '已确认与未确认的部分' : 'Confirmed and unconfirmed'} →</small></Link>
            <Link href={`${p}/download`}><span>{zh ? '下载与游玩' : 'Download and play'}</span><small>{zh ? '官方页面与各平台' : 'The official page and platforms'} →</small></Link>
            <Link href={`${p}/faq`}><span>{zh ? '常见问题' : 'FAQ'}</span><small>{zh ? '全站精简版' : 'The short version of the site'} →</small></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
