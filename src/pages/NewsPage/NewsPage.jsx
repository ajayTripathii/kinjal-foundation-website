import React, { useEffect, useRef } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import PageBanner from '../../components/PageBanner/PageBanner';
import { NEWS_BLOGS } from '../../data/siteData';
import './NewsPage.css';

const PAGE_SIZE = 3;

const buildPages = (current, total) => {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = new Set([1, total, current, current - 1, current + 1]);
  const list = [...pages].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const out = [];
  list.forEach((n, i) => {
    if (i > 0 && n - list[i - 1] > 1) out.push('…');
    out.push(n);
  });
  return out;
};

const Pagination = ({ current, total, onChange }) => {
  if (total <= 1) return null;
  return (
    <nav className="kb-pager" aria-label="Blog pages">
      <button type="button" className="kb-pager-btn" disabled={current === 1} onClick={() => onChange(current - 1)} aria-label="Previous page">
        <i className="las la-angle-left" aria-hidden="true" /> <span>Prev</span>
      </button>
      <div className="kb-pager-nums">
        {buildPages(current, total).map((n, i) =>
          n === '…' ? (
            <span key={`dots-${i}`} className="kb-pager-dots">…</span>
          ) : (
            <button
              key={n}
              type="button"
              className={`kb-pager-num ${n === current ? 'active' : ''}`}
              onClick={() => onChange(n)}
              aria-label={`Page ${n}`}
              aria-current={n === current ? 'page' : undefined}
            >
              {n}
            </button>
          )
        )}
      </div>
      <button type="button" className="kb-pager-btn" disabled={current === total} onClick={() => onChange(current + 1)} aria-label="Next page">
        <span>Next</span> <i className="las la-angle-right" aria-hidden="true" />
      </button>
    </nav>
  );
};

const NewsPage = ({ mode = 'list' }) => {
  const { slug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const listRef = useRef(null);
  const totalPages = Math.max(1, Math.ceil(NEWS_BLOGS.length / PAGE_SIZE));
  const pageParam = parseInt(searchParams.get('page'), 10);
  const currentPage = Number.isFinite(pageParam) ? Math.min(Math.max(pageParam, 1), totalPages) : 1;
  const visiblePosts = NEWS_BLOGS.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const goToPage = (n) => {
    setSearchParams(n === 1 ? {} : { page: String(n) });
  };

  useEffect(() => {
    if (listRef.current && currentPage >= 1 && searchParams.get('page')) {
      const top = listRef.current.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, [currentPage]); // eslint-disable-line react-hooks/exhaustive-deps

  const activePost =
    slug ? NEWS_BLOGS.find((p) => p.slug === slug) : mode === 'details' ? NEWS_BLOGS[0] : null;

  if (activePost) {
    return (
      <main className="news-page">
        <PageBanner
          title={activePost.title}
          subtitle={`${activePost.category} · ${activePost.date} · By ${activePost.author}`}
          breadcrumbs={[
            { label: 'Home', path: '/' },
            { label: 'Blogs', path: '/blogs' },
            { label: activePost.category },
          ]}
        />

        <section className="news-detail-section">
          <div className="container">
            <article className="news-article-box">
              <img src={activePost.image} alt={activePost.title} className="news-detail-hero" />
              <div className="news-detail-meta">
                <span>
                  <i className="las la-user" aria-hidden="true"></i> {activePost.author}
                </span>
                <span>
                  <i className="las la-calendar" aria-hidden="true"></i> {activePost.date}
                </span>
                <span>
                  <i className="las la-tag" aria-hidden="true"></i> {activePost.category}
                </span>
              </div>
              <div className="news-detail-body">
                {activePost.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              {(() => {
                const idx = NEWS_BLOGS.findIndex((p) => p.slug === activePost.slug);
                const prev = idx > 0 ? NEWS_BLOGS[idx - 1] : null;
                const next = idx < NEWS_BLOGS.length - 1 ? NEWS_BLOGS[idx + 1] : null;
                return (
                  <div className="kb-post-nav">
                    {prev ? (
                      <Link to={`/blog-details/${prev.slug}`} className="kb-post-nav-link">
                        <small><i className="las la-arrow-left" aria-hidden="true" /> Previous Post</small>
                        <span>{prev.title}</span>
                      </Link>
                    ) : <span />}
                    {next ? (
                      <Link to={`/blog-details/${next.slug}`} className="kb-post-nav-link next">
                        <small>Next Post <i className="las la-arrow-right" aria-hidden="true" /></small>
                        <span>{next.title}</span>
                      </Link>
                    ) : <span />}
                  </div>
                );
              })()}
              <div className="news-detail-footer">
                <Link to="/blogs" className="btn-outline-green">
                  ← Back to All Blogs
                </Link>
                <Link to="/donate-now" className="btn-orange">
                  Support Our Mission
                </Link>
              </div>
            </article>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="news-page">
      <PageBanner
        title="Blogs"
        subtitle="Latest Updates From Kinjal Bharat Foundation"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Blogs' }]}
      />

      <section className="news-list-section" ref={listRef}>
        <div className="container">
          <div className="news-grid-page">
            {visiblePosts.map((post) => (
              <article key={post.slug} className="news-card">
                <Link to={`/blog-details/${post.slug}`} className="news-img-wrap">
                  <img src={post.image} alt={post.title} loading="lazy" decoding="async" />
                </Link>
                <div className="news-card-body">
                  <div className="news-meta">
                    <span className="news-author">{post.category}</span>
                    <span className="news-date">{post.date}</span>
                  </div>
                  <h3 className="news-title">
                    <Link to={`/blog-details/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: '#52665b', lineHeight: 1.55, marginBottom: '12px' }}>
                    {post.excerpt}
                  </p>
                  <Link to={`/blog-details/${post.slug}`} className="news-read-link">
                    Read More <i className="las la-arrow-right" aria-hidden="true"></i>
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <Pagination current={currentPage} total={totalPages} onChange={goToPage} />
          <p className="kb-pager-info">
            Showing {(currentPage - 1) * PAGE_SIZE + 1}–{Math.min(currentPage * PAGE_SIZE, NEWS_BLOGS.length)} of {NEWS_BLOGS.length} posts
          </p>
        </div>
      </section>
    </main>
  );
};

export default NewsPage;
