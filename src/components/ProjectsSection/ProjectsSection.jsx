import React from "react";
import { Link } from "react-router-dom";
import { PROJECTS_LIST } from "../../data/siteData";
import "./ProjectsSection.css";

const ProjectsSection = () => (
  <section className="ngo-home-projects">
    <div className="container">
      <div className="projects-header-row">
        <div>
          <span className="section-eyebrow">Our Programmes</span>
          <h2 className="section-heading">
            Empowering Lives Through Education, Health &amp; Social Support
          </h2>
        </div>
      </div>
      <div className="projects-cards-grid">
        {PROJECTS_LIST.slice(0, 6).map((project) => (
          <article key={project.id} className="project-card">
            <Link to={project.path} className="project-card-img-wrap">
              <img src={project.image} alt={project.title} loading="lazy" />
            </Link>
            <div className="project-card-body">
              <h3 className="project-card-title">
                <Link to={project.path}>{project.title}</Link>
              </h3>
              <p className="project-card-sub">{project.shortDesc}</p>
              <Link to={project.path} className="project-read-link">
                View Details{" "}
                <i className="las la-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
export default ProjectsSection;
