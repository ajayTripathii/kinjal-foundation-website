import React, { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import WhatsAppWidget from './components/WhatsAppWidget/WhatsAppWidget';

import HomePage from './pages/HomePage/HomePage';
import AboutPage from './pages/AboutPage/AboutPage';
import CertificatesPage from './pages/CertificatesPage/CertificatesPage';
import ProgramsPage from './pages/ProgramsPage/ProgramsPage';
import ProjectsPage from './pages/ProjectsPage/ProjectsPage';
import CausesPage from './pages/CausesPage/CausesPage';
import DonatePage from './pages/DonatePage/DonatePage';
import EventsPage from './pages/EventsPage/EventsPage';
import NewsPage from './pages/NewsPage/NewsPage';
import ContactPage from './pages/ContactPage/ContactPage';
import GetInvolvedPage from './pages/GetInvolvedPage/GetInvolvedPage';
import GalleryPage from './pages/GalleryPage/GalleryPage';
import LegalPage from './pages/LegalPage/LegalPage';
import NotFoundPage from './pages/NotFoundPage/NotFoundPage';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
};

const Preloader = ({ triggerKey }) => {
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDone(false);
    const delay = triggerKey === '/' ? 550 : 420;
    const timer = setTimeout(() => setDone(true), delay);
    return () => clearTimeout(timer);
  }, [triggerKey]);

  return (
    <div className={`kinjal-preloader ${done ? 'is-done' : ''}`} aria-hidden={done}>
      <div className="preloader-ring-wrap">
        <div className="preloader-ring" />
        <img
          src="/assets/img/logo/logo-circule.png"
          alt="Kinjal Bharat Foundation"
          className="preloader-logo-img"
        />
      </div>
      <div className="preloader-text">Kinjal Bharat Foundation</div>
    </div>
  );
};

const App = () => {
  const { pathname } = useLocation();

  return (
    <>
      <Preloader triggerKey={pathname} />
      <ScrollToTop />
      <Navbar />

      <div key={pathname} className="page-open-anim">
        <Routes>
          {/* Home */}
          <Route path="/" element={<HomePage />} />
          <Route path="/index.html" element={<HomePage />} />

          {/* About, Team, Certificates */}
          <Route path="/about" element={<AboutPage section="about" />} />
          <Route path="/mission-vision" element={<AboutPage section="mission" />} />
          <Route path="/our-journey" element={<AboutPage section="journey" />} />
          <Route path="/team" element={<AboutPage section="team" />} />
          <Route path="/certificates" element={<CertificatesPage />} />

          {/* Our Programmes (All 8 from Kinjal Bharat Foundation) */}
          <Route path="/education" element={<ProgramsPage program="education" />} />
          <Route path="/livelihood" element={<ProgramsPage program="livelihood" />} />
          <Route path="/disability" element={<ProgramsPage program="disability" />} />
          <Route path="/women-empowerment" element={<ProgramsPage program="women-empowerment" />} />
          <Route path="/healthcare" element={<ProgramsPage program="healthcare" />} />
          <Route path="/agriculture" element={<ProgramsPage program="agriculture" />} />
          <Route path="/child-welfare" element={<ProgramsPage program="child-welfare" />} />
          <Route path="/food-distribution" element={<ProgramsPage program="food-distribution" />} />

          {/* Projects */}
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:category" element={<ProjectsPage />} />

          {/* Causes */}
          <Route path="/cause" element={<CausesPage />} />
          <Route path="/causes" element={<CausesPage />} />
          <Route path="/cause/:slug" element={<CausesPage />} />

          {/* Donate */}
          <Route path="/donate-now" element={<DonatePage />} />
          <Route path="/donation" element={<DonatePage />} />

          {/* Events */}
          <Route path="/events" element={<EventsPage mode="all" />} />
          <Route path="/upcoming-events" element={<EventsPage mode="upcoming" />} />
          <Route path="/complete-events" element={<EventsPage mode="completed" />} />
          <Route path="/event-details" element={<EventsPage mode="details" />} />
          <Route path="/event-details/:slug" element={<EventsPage mode="details" />} />

          {/* Gallery */}
          <Route path="/images-gallery" element={<GalleryPage mode="images" />} />
          <Route path="/gallery" element={<GalleryPage mode="images" />} />
          <Route path="/video-gallery" element={<GalleryPage mode="videos" />} />
          <Route path="/video" element={<GalleryPage mode="videos" />} />

          {/* Blogs */}
          <Route path="/blogs" element={<NewsPage mode="list" />} />
          <Route path="/blog" element={<NewsPage mode="list" />} />
          <Route path="/blog-details" element={<NewsPage mode="details" />} />
          <Route path="/blog-details/:slug" element={<NewsPage mode="details" />} />

          {/* Get Involved */}
          <Route path="/become-a-volunteer" element={<GetInvolvedPage slug="become-a-volunteer" />} />
          <Route path="/partner-with-us" element={<GetInvolvedPage slug="partner-with-us" />} />
          <Route path="/csr-collaboration" element={<GetInvolvedPage slug="csr-collaboration" />} />
          <Route path="/become-a-sponsor" element={<GetInvolvedPage slug="become-a-sponsor" />} />
          <Route path="/donate-in-kind" element={<GetInvolvedPage slug="donate-in-kind" />} />
          <Route path="/join-campaigns" element={<GetInvolvedPage slug="join-campaigns" />} />
          <Route path="/support-a-child" element={<GetInvolvedPage slug="support-a-child" />} />

          {/* Contact */}
          <Route path="/contact" element={<ContactPage />} />

          {/* Legal */}
          <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
          <Route path="/terms" element={<LegalPage type="terms" />} />
          <Route path="/refund-policy" element={<LegalPage type="refund" />} />
          <Route path="/csr-policy" element={<LegalPage type="csr" />} />

          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>

      <Footer />
      <WhatsAppWidget />
    </>
  );
};

export default App;
