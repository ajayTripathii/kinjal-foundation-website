import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { NEWS_BLOGS } from '../../data/siteData';
import './NewsSection.css';

const NewsSection = () => {
  const trackRef = useRef(null);

  const scrollNews = (dir) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({
      left: dir * trackRef.current.clientWidth * 0.8,
      behavior: 'smooth',
    });
  };

  return (
    <section className="blog-section-ngo">
      <div className="container">
        <div className="news-header-row">
          <div>
            <span className="section-eyebrow">Latest Blog</span>
            <h2 className="section-heading">Read Our Latest News &amp; Blogs</h2>
            <p className="section-lead">
              Stay updated with Kinjal Bharat Foundation&apos;s stories, drives, and community
              impact.
            </p>
          </div>
          <div className="news-controls">
            <button
              type="button"
              className="carousel-circle-btn"
              onClick={() => scrollNews(-1)}
              aria-label="Previous articles"
            >
              <i className="las la-angle-left" aria-hidden="true"></i>
            </button>
            <button
              type="button"
              className="carousel-circle-btn"
              onClick={() => scrollNews(1)}
              aria-label="Next articles"
            >
              <i className="las la-angle-right" aria-hidden="true"></i>
            </button>
            <Link to="/blogs" className="btn-outline-green">
              All Blogs
            </Link>
          </div>
        </div>

        <div className="news-carousel-track" ref={trackRef}>
          {NEWS_BLOGS.map((post) => (
            <article key={post.slug} className="news-card">
              <Link to={`/blog-details/${post.slug}`} className="news-img-wrap">
                <img src={post.image} alt={post.title} loading="lazy" />
              </Link>
              <div className="news-card-body">
                <div className="news-meta">
                  <span className="news-author">{post.category}</span>
                  <span className="news-date">{post.date}</span>
                </div>
                <h3 className="news-title">
                  <Link to={`/blog-details/${post.slug}`}>{post.title}</Link>
                </h3>
                <Link to={`/blog-details/${post.slug}`} className="news-read-link">
                  Read More <i className="las la-arrow-right" aria-hidden="true"></i>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
