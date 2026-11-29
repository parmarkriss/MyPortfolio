import React, { useEffect, useRef } from 'react';
import { MapPin } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Experience.module.css';

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const sectionNode = sectionRef.current;
    if (!sectionNode) return;

    const items = sectionNode.querySelectorAll('.animate-item');

    const ctx = gsap.context(() => {
      items.forEach((item) => {
        const dot = item.querySelector(`.${styles.dot}`);
        const card = item.querySelector(`.${styles.contentCard}`);

        // Card animation
        gsap.fromTo(card,
          { x: 20, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 90%',
              once: true
            }
          }
        );

        // Dot animation
        gsap.fromTo(dot,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            ease: 'back.out(1.4)',
            scrollTrigger: {
              trigger: item,
              start: 'top 90%',
              once: true
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const experiences = [
    {
      role: 'Front-End Developer Intern',
      company: 'Swiftrut Technologies Pvt. Ltd.',
      date: 'July 2024 – December 2024',
      location: 'Surat, Gujarat',
      desc: 'Contributed to real-world healthcare and SaaS applications during my internship, focusing on responsive UI development and REST API integration.',
      bullets: [
        'Developed responsive and reusable UI components using React.js.',
        'Worked on doctor and admin interfaces for the Patient Management System.',
        'Contributed to frontend development of WiSume, an AI Resume Builder and ATS Checker.',
        'Integrated REST APIs for fetching, displaying, updating, and deleting data.',
        'Built user-friendly interfaces using HTML5, CSS3, JavaScript, Tailwind CSS, and Bootstrap.',
        'Collaborated with frontend and backend developers to implement application features.'
      ]
    }
  ];


  return (
    <section ref={sectionRef} id="experience" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.sectionTag}>Experience</span>
          <h2 className={styles.title}>
            Professional <span className="text-orange-glow">Journey</span>
          </h2>
        </div>

        <div className={styles.timeline}>
          {experiences.map((exp, index) => (
            <div key={index} className={`${styles.timelineItem} animate-item`}>
              <div className={styles.dot} />
              <div className={styles.contentCard}>
                <div className={styles.timeHeader}>
                  <h3 className={styles.role}>
                    {exp.role} <span className={styles.company}>@ {exp.company}</span>
                  </h3>
                  <div className={styles.metaBadges}>
                    <span className={styles.dateBadge}>{exp.date}</span>
                    {exp.location && (
                      <span className={styles.locationBadge}>
                        <MapPin size={13} />
                        {exp.location}
                      </span>
                    )}
                  </div>
                </div>
                <p className={styles.desc}>{exp.desc}</p>
                <ul className={styles.workList}>
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx} className={styles.workListItem}>
                      {bullet}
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

export default Experience;
