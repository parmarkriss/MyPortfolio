import React, { useEffect, useRef } from 'react';
import { GraduationCap, BookOpen } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Education.module.css';

gsap.registerPlugin(ScrollTrigger);

const Education = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const sectionNode = sectionRef.current;
    if (!sectionNode) return;

    const timelineItems = sectionNode.querySelectorAll('.animate-education-item');
    const line = sectionNode.querySelector(`.${styles.timelineLine}`);

    const ctx = gsap.context(() => {
      // Animate the vertical timeline line growing downwards
      if (line) {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionNode.querySelector(`.${styles.timeline}`),
              start: 'top 85%',
              end: 'bottom 75%',
              scrub: 0.25,
            },
          }
        );
      }

      // Animate timeline nodes and cards
      timelineItems.forEach((item) => {
        const node = item.querySelector(`.${styles.node}`);
        const card = item.querySelector(`.${styles.card}`);

        // Node animation (scales and rotates in)
        gsap.fromTo(
          node,
          { scale: 0, opacity: 0, rotation: -30 },
          {
            scale: 1,
            opacity: 1,
            rotation: 0,
            duration: 0.4,
            ease: 'back.out(1.4)',
            scrollTrigger: {
              trigger: item,
              start: 'top 90%',
              once: true,
            },
          }
        );

        // Card animation (slides and fades in)
        gsap.fromTo(
          card,
          { x: 24, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const educationData = [
    {
      year: '2025 – Present',
      degree: 'Master of Science in Information Technology (M.Sc. IT)',
      institution: 'Vidhyadeep University',
      isCurrent: true,
      icon: <GraduationCap size={22} />,
      details: 'Specialization: Web & Mobile Development',
    },
    {
      year: '2022 – 2025',
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Swarrnim Startup & Innovation University',
      isCurrent: false,
      icon: <BookOpen size={22} />,
      details: '',
    },
  ];

  return (
    <section ref={sectionRef} id="education" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.sectionTag}>Education</span>
          <h2 className={styles.title}>
            EDU<span className="text-orange-glow">CATION</span>
          </h2>
          <p className={styles.subtitle}>My academic journey and educational background.</p>
        </div>

        <div className={styles.timeline}>
          <div className={styles.timelineLine} />

          {educationData.map((edu, index) => (
            <div key={index} className={`${styles.timelineItem} animate-education-item`}>
              <div className={styles.nodeWrapper}>
                <div className={`${styles.node} ${edu.isCurrent ? styles.activeNode : ''}`}>
                  {edu.icon}
                </div>
              </div>

              <div className={`${styles.card} ${edu.isCurrent ? styles.activeCard : ''}`}>
                <div className={styles.cardHeader}>
                  <div className={styles.metaInfo}>
                    <h3 className={styles.degree}>{edu.degree}</h3>
                    <span className={styles.institution}>{edu.institution}</span>
                  </div>
                  <div className={styles.badgeWrapper}>
                    {edu.isCurrent && (
                      <span className={styles.currentBadge}>Currently Pursuing</span>
                    )}
                    <span className={styles.yearBadge}>{edu.year}</span>
                  </div>
                </div>
                {edu.details && <p className={styles.details}>{edu.details}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
