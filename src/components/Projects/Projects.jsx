import React, { useEffect, useRef } from 'react';
import {
  HeartPulse,
  FileCheck2,
  ShieldCheck,
  Building2,
  Trophy,
  Info,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Projects.module.css';

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const sectionNode = sectionRef.current;
    if (!sectionNode) return;

    const cards = sectionNode.querySelectorAll('.animate-project-card');

    const ctx = gsap.context(() => {
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const professionalProjects = [
    {
      category: 'HEALTHCARE APPLICATION',
      title: 'Patient Management System',
      icon: <HeartPulse size={32} />,
      desc: 'A healthcare management platform designed to streamline patient appointments, payment tracking, and video consultations.',
      contributions: [
        'Developed responsive user interfaces for doctor and admin modules.',
        'Integrated REST APIs for fetching, displaying, updating, and deleting data.',
        'Contributed to user-friendly healthcare management interfaces.',
      ],
      tech: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'REST API'],
    },
    {
      category: 'SAAS APPLICATION',
      title: 'WiSume – AI Resume Builder & ATS Checker',
      icon: <FileCheck2 size={32} />,
      desc: 'An AI-powered platform designed to simplify resume creation, resume management, and ATS compatibility checking.',
      contributions: [
        'Developed responsive and user-friendly interfaces for resume management.',
        'Integrated REST APIs for fetching, displaying, editing, and deleting data.',
        'Contributed to frontend development of the resume-building platform.',
      ],
      tech: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'REST API'],
    },
  ];

  const hackathonProjects = [
    {
      category: 'CYBERSECURITY APPLICATION',
      title: 'SecurityCheck Analyzer',
      achievement: '1st Place – Department Hackathon 2025',
      icon: <ShieldCheck size={32} />,
      desc: 'A web-based security analysis platform designed to evaluate emails, files, passwords, applications, and URLs to generate security scores.',
      contributions: [
        'Contributed to frontend development as part of the hackathon team.',
        'Developed responsive and user-friendly interfaces for the security analysis platform.',
      ],
      tech: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
    },
  ];

  return (
    <section ref={sectionRef} id="projects" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <span className={styles.sectionTag}>Portfolio</span>
            <h2 className={styles.title}>
              Featured <span className="text-orange-glow">Projects</span>
            </h2>
            <p className={styles.subtitle}>
              A showcase of real-world applications and hackathon projects I contributed to, focusing on responsive UI development and REST API integration.
            </p>
          </div>
        </div>

        {/* Professional Projects */}
        <div className={styles.groupSection}>
          <div className={styles.groupHeader}>
            <h3 className={styles.groupTitle}>Professional Projects</h3>
            <div className={styles.companyBanner}>
              <div className={styles.companyIconBox}>
                <Building2 size={20} />
              </div>
              <div className={styles.companyMeta}>
                <span className={styles.companyName}>Swiftrut Technologies Pvt. Ltd.</span>
                <span className={styles.companyRole}>
                  Front-End Developer Intern | July 2024 – December 2024
                </span>
              </div>
            </div>
          </div>

          <div className={styles.professionalGrid}>
            {professionalProjects.map((project, index) => (
              <div key={index} className={`${styles.projectCard} animate-project-card`}>
                <div className={styles.cardTop}>
                  <div className={styles.projectIconWrapper}>{project.icon}</div>
                  <span className={styles.projectTag}>{project.category}</span>
                </div>

                <div className={styles.projectInfo}>
                  <h4 className={styles.projectTitle}>{project.title}</h4>
                  <p className={styles.projectDesc}>{project.desc}</p>

                  <div className={styles.contributionsBlock}>
                    <span className={styles.contributionsLabel}>My Contributions</span>
                    <ul className={styles.contributionsList}>
                      {project.contributions.map((item, idx) => (
                        <li key={idx} className={styles.contributionItem}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <ul className={styles.techList}>
                    {project.tech.map((t, idx) => (
                      <li key={idx} className={styles.techBadge}>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.disclaimerNote}>
            <Info size={16} className={styles.disclaimerIcon} />
            <span>
              These projects were part of my internship experience. Live demos and source code are currently unavailable.
            </span>
          </div>
        </div>

        {/* Hackathon Projects */}
        <div className={styles.groupSection}>
          <div className={styles.groupHeader}>
            <h3 className={styles.groupTitle}>Hackathon Projects</h3>
          </div>

          <div className={styles.hackathonGrid}>
            {hackathonProjects.map((project, index) => (
              <div key={index} className={`${styles.projectCard} animate-project-card`}>
                <div className={styles.cardTop}>
                  <div className={styles.projectIconWrapper}>{project.icon}</div>
                  <span className={styles.projectTag}>{project.category}</span>
                </div>

                <div className={styles.projectInfo}>
                  <h4 className={styles.projectTitle}>{project.title}</h4>

                  {project.achievement && (
                    <div className={styles.achievementBadge}>
                      <Trophy size={14} />
                      <span>{project.achievement}</span>
                    </div>
                  )}

                  <p className={styles.projectDesc}>{project.desc}</p>

                  <div className={styles.contributionsBlock}>
                    <span className={styles.contributionsLabel}>My Contributions</span>
                    <ul className={styles.contributionsList}>
                      {project.contributions.map((item, idx) => (
                        <li key={idx} className={styles.contributionItem}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <ul className={styles.techList}>
                    {project.tech.map((t, idx) => (
                      <li key={idx} className={styles.techBadge}>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
