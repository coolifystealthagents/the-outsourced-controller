import Image from 'next/image';
import { Fragment } from 'react';
import type { ReactNode } from 'react';
import { site } from '@/lib/site';
import type { OwnerBanner, OwnerBlog, OwnerBlogBlock } from '@/lib/december29-blog';

function renderInline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(((?:https?:\/\/|\/)[^)\s]+)\)|(https?:\/\/[^\s)]+)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const label = match[1] !== undefined ? match[1] : match[3];
    const href = match[2] !== undefined ? match[2] : match[3];
    parts.push(
      <a key={'inline-link-' + key++} href={href}>
        {label}
      </a>
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function ArticleBlock({ block }: { block: OwnerBlogBlock }) {
  if (block.kind === 'p') {
    return <p>{renderInline(block.text)}</p>;
  }
  if (block.kind === 'subheading') {
    return <h3 id={block.id}>{block.text}</h3>;
  }
  if (block.kind === 'table') {
    return (
      <div className="owner-table-wrap">
        <table>
          <thead>
            <tr>
              {block.columns.map((column) => (
                <th key={column} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  const items = block.items.map((item, index) => <li key={index}>{renderInline(item)}</li>);
  return block.ordered ? <ol>{items}</ol> : <ul>{items}</ul>;
}

function Banner({ banner, variant }: { banner: OwnerBanner; variant: 'top' | 'middle' | 'bottom' }) {
  return (
    <aside
      className={'owner-sheet-banner owner-banner-' + variant}
      data-article-banner="true"
      data-owner-banner={variant}
    >
      <div className="owner-banner-copy">
        <p className="owner-banner-eyebrow">{banner.eyebrow}</p>
        <p className="owner-banner-heading">{banner.heading}</p>
      </div>
      <a className="owner-sheet-banner-button" data-banner-cta="true" href={banner.href}>
        {banner.button}
      </a>
    </aside>
  );
}

export function OwnerBlogArticle({ article }: { article: OwnerBlog }) {
  const toc = article.toc.filter(
    (item) => !/^(reading this guide|sources|references|primary sources)\b/i.test(item.label.trim())
  );
  return (
    <section className="owner-article-page">
      <style>{`
  .owner-article-page{background:var(--bg,#fff);color:var(--ink,#111);padding:34px 0 64px;overflow-x:clip}
  .owner-article-page .owner-wrap{width:min(1280px,calc(100% - 48px));margin:0 auto}
  .owner-article-page .owner-split-hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,40%);gap:44px;align-items:center;margin:0 0 34px}
  .owner-article-page .owner-hero-copy{min-width:0}
  .owner-article-page .owner-eyebrow{margin:0 0 12px;color:var(--accent,#781d2a);font-size:.74rem;font-weight:800;letter-spacing:.16em;text-transform:uppercase}
  .owner-article-page .owner-split-hero h1{margin:0 0 16px;font-family:var(--display,Georgia),serif;font-size:clamp(2.4rem,4.6vw,4.2rem);line-height:1.02;letter-spacing:-.03em;color:var(--ink,#111)}
  .owner-article-page .owner-lede{margin:0 0 14px;max-width:62ch;font-size:1.05rem;line-height:1.6}
  .owner-article-page .owner-byline{margin:0;font-size:.86rem;line-height:1.5;color:#4b4742}
  .owner-article-page .owner-hero-media{min-width:0}
  .owner-article-page .owner-hero-image{display:block;width:100%;max-width:100%;height:auto;aspect-ratio:1200/630;object-fit:cover;border-radius:18px;box-shadow:0 18px 44px #1a161426}
  .owner-article-page .owner-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(280px,300px);gap:44px;align-items:start}
  .owner-article-page .owner-article-body{min-width:0;font-size:18px;line-height:1.7;color:var(--ink,#111)}
  .owner-article-page .owner-article-body h2{margin:38px 0 14px;font-family:var(--display,Georgia),serif;font-size:clamp(28px,2.6vw,38px);font-weight:600;line-height:1.15;letter-spacing:-.01em;color:var(--ink,#111);scroll-margin-top:104px}
  .owner-article-page .owner-article-body h2:first-of-type{margin-top:8px}
  .owner-article-page .owner-article-body h3{margin:26px 0 10px;font-family:var(--display,Georgia),serif;font-size:22px;line-height:1.25;color:var(--ink,#111);scroll-margin-top:104px}
  .owner-article-page .owner-article-body p{margin:0 0 18px}
  .owner-article-page .owner-article-body p a{display:inline;color:var(--accent,#781d2a);text-decoration:underline;text-underline-offset:2px}
  .owner-article-page .owner-article-body ol,.owner-article-page .owner-article-body ul{display:grid;gap:10px;margin:0 0 20px;padding-left:24px}
  .owner-article-page .owner-article-body li{line-height:1.65}
  .owner-article-page .owner-article-body li a{color:var(--accent,#781d2a);text-decoration:underline;text-underline-offset:2px}
  .owner-article-page .owner-table-wrap{max-width:100%;margin:16px 0 24px}
  .owner-article-page .owner-article-body table{width:100%;max-width:100%;border-collapse:collapse;table-layout:fixed;font-size:16px;line-height:1.5}
  .owner-article-page .owner-article-body th,.owner-article-page .owner-article-body td{padding:12px 14px;border:1px solid #c9c2b6;text-align:left;vertical-align:top;overflow-wrap:anywhere}
  .owner-article-page .owner-article-body th{background:#f4efe5;font-weight:700}
  .owner-article-page .owner-article-body th:first-child{width:36%}
  .owner-article-page .owner-sheet-banner{display:flex;align-items:center;justify-content:space-between;gap:22px;margin:30px 0;padding:22px 26px;background:#0c1a2f;color:#fff;border-radius:18px}
  .owner-article-page .owner-banner-copy{min-width:0}
  .owner-article-page .owner-banner-eyebrow{margin:0 0 6px;color:#f4c84a;font-size:.72rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;line-height:1.3}
  .owner-article-page .owner-banner-heading{margin:0;color:#fff;font-family:var(--body,Arial),sans-serif;font-size:1.24rem;font-weight:700;line-height:1.3}
  .owner-article-page .owner-sheet-banner-button{display:inline-flex;align-items:center;justify-content:center;flex:none;min-height:48px;padding:12px 22px;border-radius:999px;background:#f6c945;color:#13213a;font-size:.95rem;font-weight:800;line-height:1.2;text-align:center;text-decoration:none;white-space:nowrap}
  .owner-article-page .owner-rail{position:sticky;top:92px;align-self:start;display:flex;flex-direction:column;gap:14px;height:calc(100vh - 100px);height:calc(100dvh - 100px);min-height:0;max-height:calc(100vh - 100px);max-height:calc(100dvh - 100px);overflow-y:auto;overscroll-behavior:contain;padding:2px 2px 10px}
  .owner-article-page .owner-toc-card{margin:0;padding:14px 16px;border:1px solid #d9d2c6;border-radius:16px;background:#fff;box-shadow:0 6px 18px #1a16140d}
  .owner-article-page .owner-toc-title{display:block;margin:0 0 8px;color:var(--accent,#781d2a);font-size:.7rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase}
  .owner-article-page .owner-toc-nav{display:flex;flex-direction:column;gap:2px;margin:0;padding:0;border:0;background:transparent;overflow:visible;max-height:none}
  .owner-article-page .owner-toc-nav a{display:block;padding:5px 0;color:var(--ink,#111);font-size:.86rem;line-height:1.4;text-decoration:underline;text-decoration-color:#b9b0a2;text-underline-offset:2px}
  .owner-article-page .owner-consult-card{padding:16px;border:1px solid #d9d2c6;border-radius:16px;background:#f7f2e8}
  .owner-article-page .owner-consult-eyebrow{margin:0 0 6px;color:var(--accent,#781d2a);font-size:.68rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase;line-height:1.3}
  .owner-article-page .owner-consult-card h2{margin:0 0 8px;font-family:var(--display,Georgia),serif;font-size:1.18rem;font-weight:600;line-height:1.25;color:var(--ink,#111)}
  .owner-article-page .owner-consult-card p{margin:0 0 12px;font-size:.86rem;line-height:1.5;color:#3d3934}
  .owner-article-page .owner-sidebar-cta{display:flex;align-items:center;justify-content:center;width:100%;min-height:48px;padding:12px 16px;border-radius:12px;background:var(--accent,#781d2a);color:#fff;font-size:.92rem;font-weight:700;line-height:1.2;text-align:center;text-decoration:none}
  .owner-article-page .owner-mobile-toc{display:none}
  @media (max-width:1023px){
    .owner-article-page{padding:22px 0 48px}
    .owner-article-page .owner-wrap{width:min(100% - 32px,760px)}
    .owner-article-page .owner-split-hero{grid-template-columns:1fr;gap:22px;margin-bottom:26px}
    .owner-article-page .owner-split-hero h1{font-size:clamp(2.05rem,8vw,3rem)}
    .owner-article-page .owner-layout{display:flex;flex-direction:column;gap:28px}
    .owner-article-page .owner-article-body{font-size:17px;line-height:1.68;width:100%}
    .owner-article-page .owner-article-body h2{font-size:clamp(25px,6vw,32px);scroll-margin-top:96px}
    .owner-article-page .owner-article-body h3{font-size:20px;scroll-margin-top:96px}
    .owner-article-page .owner-mobile-toc{display:block;margin:0 0 18px;border:1px solid #d9d2c6;border-radius:14px;background:#fff;padding:4px 14px}
    .owner-article-page .owner-mobile-toc summary{display:flex;align-items:center;min-height:46px;cursor:pointer;font-weight:800;font-size:.92rem}
    .owner-article-page .owner-mobile-toc nav{display:grid;gap:0;padding:2px 0 8px}
    .owner-article-page .owner-mobile-toc a{display:block;padding:9px 0;border-top:1px solid #1111111a;color:var(--ink,#111);font-size:.9rem;line-height:1.4;text-decoration:underline;text-underline-offset:2px}
    .owner-article-page .owner-sheet-banner{flex-direction:column;align-items:stretch;gap:14px;padding:20px;margin:24px 0}
    .owner-article-page .owner-banner-heading{font-size:1.16rem}
    .owner-article-page .owner-sheet-banner-button{width:100%;padding:12px 18px;white-space:normal}
    .owner-article-page .owner-rail{position:static;height:auto;max-height:none;min-height:0;overflow:visible;padding:0}
    .owner-article-page .owner-toc-nav a{padding:7px 0}
    .owner-article-page .owner-article-body table{font-size:15px}
    .owner-article-page .owner-article-body th,.owner-article-page .owner-article-body td{padding:10px 11px}
  }
      `}</style>
      <div className="owner-wrap">
        <header className="owner-split-hero">
          <div className="owner-hero-copy">
            <p className="owner-eyebrow">{'Blog \u00b7 ' + article.category}</p>
            <h1>{article.title}</h1>
            <p className="owner-lede">{article.excerpt}</p>
            <p className="owner-byline">
              {site.brand} Editorial Team {'\u00b7 '}
              <time dateTime={article.publishedAt}>{'Published ' + article.visibleDate}</time>
              {' \u00b7 ' + article.readingMinutes + ' minute read'}
            </p>
          </div>
          <div className="owner-hero-media">
            <Image
              className="owner-hero-image"
              src={article.thumbnail}
              alt={article.title}
              width={1200}
              height={630}
              priority
            />
          </div>
        </header>
        <div className="owner-layout">
          <article className="owner-article-body article-body" id="owner-article-body" data-article-body="true">
            <details className="owner-mobile-toc">
              <summary>On this page</summary>
              <nav aria-label="On this page mobile">
                {toc.map((item) => (
                  <a key={item.id} href={'#' + item.id}>
                    {item.label}
                  </a>
                ))}
              </nav>
            </details>
            {article.sections.map((section, index) => (
              <Fragment key={section.id}>
                <section>
                  <h2 id={section.id}>{section.heading}</h2>
                  {section.blocks.map((block, blockIndex) => (
                    <ArticleBlock key={section.id + '-' + blockIndex} block={block} />
                  ))}
                </section>
                {index === 0 ? <Banner banner={article.banners.top} variant="top" /> : null}
                {index === 3 ? <Banner banner={article.banners.middle} variant="middle" /> : null}
              </Fragment>
            ))}
            <Banner banner={article.banners.bottom} variant="bottom" />
          </article>
          <aside className="owner-rail owner-article-rail owner-full-height-sidebar">
            <nav className="owner-toc-card" aria-label="On this page">
              <b className="owner-toc-title">On this page</b>
              <div className="owner-toc-nav">
                {toc.map((item) => (
                  <a key={item.id} href={'#' + item.id}>
                    {item.label}
                  </a>
                ))}
              </div>
            </nav>
            <div className="owner-consult-card">
              <p className="owner-consult-eyebrow">Month-end close support</p>
              <h2>Plan a calmer close</h2>
              <p>Map the steps, owners, and checks for your next close with our team.</p>
              <a className="owner-sidebar-cta" href="/contact-us">
                Book a Free Call
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
