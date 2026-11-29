import React from 'react';
import { ArrowUp } from 'lucide-react';
import styles from './Footer.module.css';

const Footer = () => {
  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleLinkClick = (e, targetId) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const offsetTop = targetElement.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Brand Column */}
        <div className={styles.brandCol}>
          <div className={styles.logo}>
            KRISS<span className={styles.logoOrange}>.P</span>
          </div>
          <p className={styles.desc}>
            Front-End Developer with hands-on internship experience in building responsive and user-friendly web applications using React.js, JavaScript, and modern web technologies.
          </p>
        </div>

        {/* Navigation Sitemap Column */}
        <div>
          <h4 className={styles.colTitle}>Quick Links</h4>
          <ul className={styles.linksList}>
            <li className={styles.linkItem}>
              <a href="#about" onClick={(e) => handleLinkClick(e, 'about')}>About Me</a>
            </li>
            <li className={styles.linkItem}>
              <a href="#skills" onClick={(e) => handleLinkClick(e, 'skills')}>Technical Skills</a>
            </li>
            <li className={styles.linkItem}>
              <a href="#projects" onClick={(e) => handleLinkClick(e, 'projects')}>Projects</a>
            </li>
            <li className={styles.linkItem}>
              <a href="#experience" onClick={(e) => handleLinkClick(e, 'experience')}>Experience</a>
            </li>
            <li className={styles.linkItem}>
              <a href="#education" onClick={(e) => handleLinkClick(e, 'education')}>Education</a>
            </li>
            <li className={styles.linkItem}>
              <a href="#achievements" onClick={(e) => handleLinkClick(e, 'achievements')}>Achievements</a>
            </li>
            <li className={styles.linkItem}>
              <a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')}>Contact</a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className={styles.colTitle}>Contact</h4>
          <ul className={styles.socialList}>
            <li className={styles.socialItem}>
              <a href="mailto:parmarkriss1050@gmail.com">
                parmarkriss1050@gmail.com
              </a>
            </li>

            <li className={styles.socialItem}>
              <a href="tel:+919313502694">
                +91 9313502694
              </a>
            </li>

            <li className={styles.socialItem}>
              Surat, Gujarat, India
            </li>

          </ul>
        </div>


        {/* Social Links Column */}
        <div>
          <h4 className={styles.colTitle}>Socials</h4>
          <ul className={styles.socialList}>
            <li className={styles.socialItem}>
              <a href="https://github.com/parmarkriss" target="_blank" rel="noopener noreferrer">
                <svg className={styles.socialIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
                GitHub
              </a>
            </li>
            <li className={styles.socialItem}>
              <a href="https://www.linkedin.com/in/krissparmar/" target="_blank" rel="noopener noreferrer">
                <svg className={styles.socialIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                LinkedIn
              </a>
            </li>
            {/* <li className={styles.socialItem}>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                <svg className={styles.socialIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
                Twitter
              </a>
            </li>
            <li className={styles.socialItem}>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <svg className={styles.socialIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                Instagram
              </a>
            </li> */}
          </ul>
        </div>
      </div>


      <div className={styles.divider} />

      <div className={styles.bottomBar}>
        <span className={styles.copyright}>
          © {new Date().getFullYear()} Kriss Parmar • Front-End Developer
        </span>

        <button className={styles.scrollTopBtn} onClick={handleScrollTop} aria-label="Scroll to top of the page">
          Back to top <ArrowUp size={16} />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
