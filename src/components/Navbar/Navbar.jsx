import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SITE_INFO, NAV_MENUS } from '../../data/siteData';
import './Navbar.css';

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileDropdown = (label) => {
    setActiveDropdown((prev) => (prev === label ? null : label));
  };

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      {/* Top Utility Bar — Kinjal Bharat Foundation */}
      <div className="header-top-ngo">
        <div className="container header-top-inner">
          <div className="header-top-left">
            <span className="top-util-link" style={{ fontWeight: 600 }}>
              <i className="fas fa-map-marker-alt" aria-hidden="true"></i>
              <span>{SITE_INFO.headOffice}</span>
            </span>
          </div>
          <div className="header-top-right">
            <a href={SITE_INFO.phoneHref} className="top-util-link">
              <i className="fas fa-phone-alt" aria-hidden="true"></i>
              <span>{SITE_INFO.phone}</span>
            </a>
            <a href={SITE_INFO.emailHref} className="top-util-link">
              <i className="fas fa-envelope" aria-hidden="true"></i>
              <span>{SITE_INFO.email}</span>
            </a>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ opacity: 0.85 }}>Follow us:</span>
              {SITE_INFO.socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="top-util-link"
                  aria-label={s.name}
                >
                  <i className={s.icon} aria-hidden="true"></i>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="header-bottom">
        <div className="container header-bottom-inner">
          <Link to="/" className="site-logo-link" aria-label={SITE_INFO.name}>
            <img src={SITE_INFO.logoUrl} alt={SITE_INFO.name} className="site-logo-img" />
          </Link>

          <nav className="desktop-nav" aria-label="Main Navigation">
            <ul className="main-menu">
              {NAV_MENUS.map((menu) => {
                if (!menu.items) {
                  const isActive = location.pathname === menu.path;
                  return (
                    <li key={menu.label}>
                      <Link
                        to={menu.path}
                        className="menu-trigger"
                        style={
                          isActive
                            ? { color: 'var(--green-dark)', backgroundColor: 'var(--bg-mint)' }
                            : undefined
                        }
                      >
                        <span>{menu.label}</span>
                      </Link>
                    </li>
                  );
                }

                return (
                  <li
                    key={menu.label}
                    className="menu-item-has-children"
                    onMouseEnter={() => setActiveDropdown(menu.label)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button
                      type="button"
                      className="menu-trigger"
                      aria-expanded={activeDropdown === menu.label}
                      onClick={() =>
                        setActiveDropdown((prev) => (prev === menu.label ? null : menu.label))
                      }
                    >
                      <span>{menu.label}</span>
                      <i className="las la-angle-down" aria-hidden="true"></i>
                    </button>
                    <ul
                      className={`sub-menu ${activeDropdown === menu.label ? 'open' : ''}`}
                    >
                      {menu.items.map((sub) => (
                        <li key={sub.path}>
                          <Link to={sub.path} className="sub-menu-link">
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="header-actions">
            <Link to="/donate-now" className="nav-donate-btn">
              Donate Now
            </Link>
            <button
              type="button"
              className={`mobile-toggle-btn ${mobileOpen ? 'active' : ''}`}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
        <div className="mobile-drawer-inner">
          <div className="mobile-top-links">
            <a href={SITE_INFO.phoneHref} className="mobile-util-pill">
              <i className="fas fa-phone-alt" aria-hidden="true"></i>
              <span>{SITE_INFO.phone}</span>
            </a>
            <a href={SITE_INFO.emailHref} className="mobile-util-pill">
              <i className="fas fa-envelope" aria-hidden="true"></i>
              <span>{SITE_INFO.email}</span>
            </a>
          </div>

          {NAV_MENUS.map((menu) =>
            !menu.items ? (
              <div key={menu.label} className="mobile-menu-group">
                <Link
                  to={menu.path}
                  className="mobile-menu-trigger"
                  onClick={() => setMobileOpen(false)}
                >
                  <span>{menu.label}</span>
                </Link>
              </div>
            ) : (
              <div key={menu.label} className="mobile-menu-group">
                <button
                  type="button"
                  className="mobile-menu-trigger"
                  onClick={() => toggleMobileDropdown(menu.label)}
                  aria-expanded={activeDropdown === menu.label}
                >
                  <span>{menu.label}</span>
                  <i
                    className={`las ${
                      activeDropdown === menu.label ? 'la-angle-up' : 'la-angle-down'
                    }`}
                    aria-hidden="true"
                  ></i>
                </button>
                {activeDropdown === menu.label && (
                  <ul className="mobile-sub-list">
                    {menu.items.map((sub) => (
                      <li key={sub.path}>
                        <Link
                          to={sub.path}
                          className="mobile-sub-link"
                          onClick={() => setMobileOpen(false)}
                        >
                          {sub.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )
          )}

          <div className="mobile-drawer-cta">
            <Link
              to="/donate-now"
              className="btn-orange mobile-donate-full"
              onClick={() => setMobileOpen(false)}
            >
              Donate Now
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
