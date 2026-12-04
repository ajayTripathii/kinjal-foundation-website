import React, { useEffect } from 'react';
import HeroCarousel from '../../components/HeroCarousel/HeroCarousel';
import AboutSection from '../../components/AboutSection/AboutSection';
import ImpactStats from '../../components/ImpactStats/ImpactStats';
import ProjectsSection from '../../components/ProjectsSection/ProjectsSection';
import AppealsSection from '../../components/AppealsSection/AppealsSection';
import TeamSection from '../../components/TeamSection/TeamSection';
import OccasionsSection from '../../components/OccasionsSection/OccasionsSection';
import EventsSection from '../../components/EventsSection/EventsSection';
import NewsSection from '../../components/NewsSection/NewsSection';
import FaqSection from '../../components/FaqSection/FaqSection';
import CustomDonate from '../../components/CustomDonate/CustomDonate';
import { VolunteerDonateSection, MissionTabsSection, HomeContactSection } from '../../components/KinjalSections/KinjalHomeSections';
import './HomePage.css';

const HomePage = () => {
  useEffect(() => {
    const sections = document.querySelectorAll('.home-page-main .reveal-section');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06 });
    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="home-page-main">
      <HeroCarousel />
      <div className="reveal-section"><VolunteerDonateSection /></div>
      <div className="reveal-section"><AboutSection /></div>
      <div className="reveal-section"><AppealsSection /></div>
      <div className="reveal-section"><ImpactStats /></div>
      <div className="reveal-section"><MissionTabsSection /></div>
      <div className="reveal-section"><ProjectsSection /></div>
      <div className="reveal-section"><CustomDonate /></div>
      <div className="reveal-section"><EventsSection /></div>
      <div className="reveal-section"><TeamSection /></div>
      <div className="reveal-section"><OccasionsSection /></div>
      <div className="reveal-section"><FaqSection /></div>
      <div className="reveal-section"><HomeContactSection /></div>
      <div className="reveal-section"><NewsSection /></div>
    </main>
  );
};

export default HomePage;
