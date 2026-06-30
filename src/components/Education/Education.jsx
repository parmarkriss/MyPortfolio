import React, { useEffect, useRef } from 'react';
import { GraduationCap, BookOpen, Award, School } from 'lucide-react';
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
              start: 'top 75%',
              end: 'bottom 65%',
              scrub: 1,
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
          { scale: 0, opacity: 0, rotation: -45 },
          {
            scale: 1,
            opacity: 1,
            rotation: 0,
            duration: 0.8,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: item,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Card animation (slides and fades in)
        gsap.fromTo(
          card,
          { x: 50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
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
      degree: 'M.Sc. IT (Web & Mobile Development)',
      institution: 'Vidhyadeep University',
      isCurrent: true,
      icon: <GraduationCap size={22} />,
      details: 'Specializing in advanced web architectures, mobile app design, state-of-the-art UI/UX, and cloud services integrations.',
    },
    {
      year: '2022 – 2025',
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Swarrnim Startup & Innovation University',
      isCurrent: false,
      icon: <BookOpen size={22} />,
      details: 'Built core foundations in software engineering, database management systems, data structures, and front-end development.',
    },
    {
      year: '2020 – 2021',
      degree: 'Higher Secondary Certificate (H.S.C - Commerce)',
      institution: 'Ashadeep 4',
      isCurrent: false,
      icon: <Award size={22} />,
      details: 'Completed higher secondary education focusing on commerce, mathematics, and introductory computer applications.',
    },
    {
      year: '2018 – 2019',
      degree: 'Secondary School Certificate (S.S.C)',
      institution: 'K & M P Sarvajanik School',
      isCurrent: false,
      icon: <School size={22} />,
      details: 'Acquired fundamental knowledge across general sciences, mathematics, and primary programming principles.',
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
                <p className={styles.details}>{edu.details}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
