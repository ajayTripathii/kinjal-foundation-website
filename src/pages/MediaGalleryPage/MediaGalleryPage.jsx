import React, { useState } from 'react';
import PageBanner from '../../components/PageBanner/PageBanner';
import { HERO_SLIDES, PROJECTS_LIST, EVENTS_LIST } from '../../data/siteData';
import './MediaGalleryPage.css';

const GALLERY_ITEMS = [
  ...HERO_SLIDES.map((s) => ({ title: s.badge, cat: 'Initiatives', img: s.image })),
  ...PROJECTS_LIST.map((p) => ({ title: p.title, cat: p.category, img: p.image })),
  ...EVENTS_LIST.map((e) => ({ title: e.title, cat: 'Events', img: e.img })),
];

const MediaGalleryPage = ({ mode = 'gallery' }) => {
  const [selectedCat, setSelectedCat] = useState('All');
  const [lightboxImg, setLightboxImg] = useState(null);

  const cats = ['All', 'Initiatives', 'Events', 'Skill Development', 'Women Empowerment', 'Healthcare'];
  const filtered =
    selectedCat === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((i) => i.cat === selectedCat);

  return (
    <div className="media-gallery-page">
      <PageBanner
        eyebrow="Media"
        title={mode === 'video' ? 'Video & Impact Gallery' : 'Image Gallery'}
        subtitle="Moments of hope, learning, empowerment, and community care across our programmes."
      />

      <section className="gallery-body">
        <div className="container">
          <div className="gallery-filters">
            {cats.map((c) => (
              <button
                key={c}
                type="button"
                className={`gallery-filter-btn ${selectedCat === c ? 'active' : ''}`}
                onClick={() => setSelectedCat(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {filtered.map((item, idx) => (
              <button
                key={`${item.img}-${idx}`}
                type="button"
                className="gallery-card"
                onClick={() => setLightboxImg(item)}
              >
                <img src={item.img} alt={item.title} loading="lazy" />
                <div className="gallery-caption">
                  <span>{item.cat}</span>
                  <strong>{item.title}</strong>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightboxImg && (
        <div
          className="gallery-lightbox"
          onClick={() => setLightboxImg(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setLightboxImg(null)}
              aria-label="Close preview"
            >
              ×
            </button>
            <img src={lightboxImg.img} alt={lightboxImg.title} />
            <p>{lightboxImg.title}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MediaGalleryPage;
