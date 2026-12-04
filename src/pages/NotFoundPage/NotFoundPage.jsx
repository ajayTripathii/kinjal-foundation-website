import React from 'react';
import { Link } from 'react-router-dom';
import './NotFoundPage.css';

const NotFoundPage = () => {
  return (
    <main className="not-found-page">
      <div className="container not-found-inner">
        <span className="not-found-code">404</span>
        <h1>Page Not Found</h1>
        <p>
          The page you are looking for does not exist or has been moved. Explore Kinjal Bharat
          Foundation&apos;s programmes or return to the homepage.
        </p>
        <div className="not-found-actions">
          <Link to="/" className="btn-green">
            Back to Home
          </Link>
          <Link to="/donate-now" className="btn-orange">
            Donate Now
          </Link>
        </div>
      </div>
    </main>
  );
};

export default NotFoundPage;
