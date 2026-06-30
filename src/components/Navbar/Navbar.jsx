import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import gsap from 'gsap';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      // Reveal navbar after scrolling down 120px
      const currentScrollY = window.scrollY;
      if (currentScrollY > 120) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll spy detection
  useEffect(() => {
    const handleScrollSpy = () => {
      const sectionIds = ['about', 'skills', 'projects', 'services', 'experience', 'education', 'achievements', 'contact'];

      // Edge case: User has scrolled to the bottom of the page
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
        setActiveSection('contact');
        return;
      }

      let currentSection = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          // Compensate for fixed navbar height of 80px + scroll buffer
          const offsetTop = el.offsetTop - 120;
          if (window.scrollY >= offsetTop) {
            currentSection = id;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScrollSpy);
    // Initial call to set active section on mount
    handleScrollSpy();

    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  useEffect(() => {
    if (navRef.current) {
      if (isVisible) {
        gsap.to(navRef.current, {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: 'power3.out',
          overwrite: 'auto'
        });
      } else {
        gsap.to(navRef.current, {
          y: -100,
          opacity: 0,
          duration: 0.4,
          ease: 'power3.in',
          overwrite: 'auto'
        });
      }
    }
  }, [isVisible]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleLinkClick = (e, targetId) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      // Compensate for fixed navbar height of 80px
      const offsetTop = targetElement.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav ref={navRef} className={styles.navbar}>
      <div className={styles.logo} onClick={(e) => handleLinkClick(e, 'home')}>
        KRISS<span className={styles.logoOrange}>.P</span>
      </div>

      <ul className={`${styles.navLinks} ${isOpen ? styles.navLinksActive : ''}`}>
        <li>
          <a
            href="#about"
            className={`${styles.navLink} ${activeSection === 'about' ? styles.navLinkActive : ''}`}
            onClick={(e) => handleLinkClick(e, 'about')}
          >
            About
          </a>
        </li>
        <li>
          <a
            href="#skills"
            className={`${styles.navLink} ${activeSection === 'skills' ? styles.navLinkActive : ''}`}
            onClick={(e) => handleLinkClick(e, 'skills')}
          >
            Skills
          </a>
        </li>
        <li>
          <a
            href="#projects"
            className={`${styles.navLink} ${activeSection === 'projects' ? styles.navLinkActive : ''}`}
            onClick={(e) => handleLinkClick(e, 'projects')}
          >
            Projects
          </a>
        </li>
        {/* <li>
          <a
            href="#services"
            className={`${styles.navLink} ${activeSection === 'services' ? styles.navLinkActive : ''}`}
            onClick={(e) => handleLinkClick(e, 'services')}
          >
            Services
          </a>
        </li> */}
        <li>
          <a
            href="#experience"
            className={`${styles.navLink} ${activeSection === 'experience' ? styles.navLinkActive : ''}`}
            onClick={(e) => handleLinkClick(e, 'experience')}
          >
            Experience
          </a>
        </li>
        <li>
          <a
            href="#education"
            className={`${styles.navLink} ${activeSection === 'education' ? styles.navLinkActive : ''}`}
            onClick={(e) => handleLinkClick(e, 'education')}
          >
            Education
          </a>
        </li>
        <li> <a href="#achievements" className={`${styles.navLink} ${activeSection === 'achievements' ? styles.navLinkActive : ''}`} onClick={(e) => handleLinkClick(e, 'achievements')} > Achievements </a> </li>
        <li>
          <a
            href="#contact"
            className={`${styles.navLink} ${activeSection === 'contact' ? styles.navLinkActive : ''}`}
            onClick={(e) => handleLinkClick(e, 'contact')}
          >
            Contact
          </a>
        </li>
        <li style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
          <button className={styles.ctaButton} onClick={(e) => handleLinkClick(e, 'contact')}>
            Get In Touch
          </button>
        </li>
      </ul>

      <button className={styles.hamburger} onClick={toggleMenu} aria-label="Toggle Navigation Menu">
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>
    </nav>
  );
};

export default Navbar;
