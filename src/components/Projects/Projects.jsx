import React, { useEffect, useRef } from 'react';
import { ExternalLink } from 'lucide-react';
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
      cards.forEach((card, index) => {
        gsap.fromTo(card,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              // For mobile/desktop staggered offset, keep reverse toggle simple
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const projectsData = [
    {
      title: 'Aether Dashboard',
      category: 'Cybernetic Interface',
      image: '/project_cyber.png',
      desc: 'A futuristic data visualization dashboard featuring fully customized interactive charting elements, dark glass panels, and sub-millisecond updates.',
      tech: ['React', 'Next.js', 'Vite', 'D3.js', 'CSS Modules'],
      link: '#',
    },
    {
      title: 'Nebula Space Simulation',
      category: 'Interactive 3D Simulation',
      image: '/project_nebula.png',
      desc: 'An immersive 3D solar portal created using custom GLSL shaders and particle fields. Users can travel through cosmic clouds with mouse vectors.',
      tech: ['Three.js', 'WebGL', 'GSAP', 'GLSL', 'React'],
      link: '#',
    },
    {
      title: 'Chronos Luxury Commerce',
      category: 'Luxury Swiss Design',
      image: '/project_minimal.png',
      desc: 'A premium, minimal e-commerce website designed for a luxury Swiss watch brand. Features fluid scroll-driven micro-interactions.',
      tech: ['React', 'GSAP ScrollTrigger', 'CSS Modules', 'Lenis'],
      link: '#',
    }
  ];

  return (
    <section ref={sectionRef} id="projects" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <span className={styles.sectionTag}>Portfolio</span>
            <h2 className={styles.title}>
              Selected <span className="text-orange-glow">Creations</span>
            </h2>
            <p className={styles.subtitle}>
              A collection of immersive digital interfaces crafted with precision, motion, and top-tier code quality.
            </p>
          </div>
        </div>

        <div className={styles.grid}>
          {projectsData.map((project, index) => (
            <div key={index} className={`${styles.projectCard} animate-project-card`}>
              <div className={styles.imageWrapper}>
                <img
                  className={styles.projectImage}
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                />
                <div className={styles.imageOverlay}>
                  <a href={project.link} className={styles.overlayBtn}>
                    Explore Project
                  </a>
                </div>
              </div>
              <div className={styles.projectInfo}>
                <span className={styles.projectTag}>{project.category}</span>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDesc}>{project.desc}</p>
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
    </section>
  );
};

export default Projects;
