import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageBanner from '../../components/PageBanner/PageBanner';
import { PROJECTS_LIST } from '../../data/siteData';
import './ProjectsPage.css';

const ProjectsPage = () => {
  const { category } = useParams();
  const [filter, setFilter] = useState(category || 'all');

  const filtered =
    filter === 'all' ? PROJECTS_LIST : PROJECTS_LIST.filter((p) => p.category === filter);

  return (
    <main className="projects-page">
      <PageBanner
        title="Our Programmes & Projects"
        subtitle="Empowering Lives Through Education, Health, Livelihood & Social Support"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Our Programmes' }]}
      />

      <section className="projects-list-section">
        <div className="container">
          <div className="projects-filter-bar">
            <button
              type="button"
              className={`filter-chip ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All Programmes
            </button>
            {PROJECTS_LIST.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`filter-chip ${filter === p.id ? 'active' : ''}`}
                onClick={() => setFilter(p.id)}
              >
                {p.title}
              </button>
            ))}
          </div>

          <div className="projects-cards-grid">
            {filtered.map((project) => (
              <article key={project.id} className="project-card">
                <Link to={project.path} className="project-card-img-wrap">
                  <img src={project.image} alt={project.title} loading="lazy" />
                  <span className="project-category-tag">{project.categoryLabel}</span>
                </Link>
                <div className="project-card-body">
                  <h3 className="project-card-title">
                    <Link to={project.path}>{project.title}</Link>
                  </h3>
                  <p className="project-card-sub">{project.shortDesc}</p>
                  <ul className="project-metrics-list">
                    <li>
                      <i className="las la-check-circle" aria-hidden="true"></i>
                      <span>Focus: {project.focusArea}</span>
                    </li>
                    <li>
                      <i className="las la-users" aria-hidden="true"></i>
                      <span>Beneficiaries: {project.beneficiaries}</span>
                    </li>
                  </ul>
                  <Link to={project.path} className="project-read-link">
                    View Details <i className="las la-arrow-right" aria-hidden="true"></i>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProjectsPage;
