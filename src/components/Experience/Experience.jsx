import React, { useEffect, useRef } from 'react';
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
          { x: 30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1.0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        );

        // Dot animation
        gsap.fromTo(dot,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            ease: 'back.out(1.5)',
            scrollTrigger: {
              trigger: item,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const experiences = [
    {
      role: 'Front-End Developer',
      company: 'Swiftrut Technologies Pvt. Ltd.',
      date: 'Jul 2024 – Jan 2025',
      desc: 'Worked on production-grade healthcare and SaaS applications using React.js, Tailwind CSS, REST APIs, and OAuth authentication systems.',
      bullets: [
        'Developed 6+ responsive UI screens across appointment booking, payment tracking, and video consultation modules.',
        'Built role-based dashboards for doctors and administrators, improving workflow management and usability.',
        'Integrated REST APIs for real-time appointment and payment status updates.',
        'Engineered the frontend of Wisume, an AI-powered Resume Builder using React.js and Tailwind CSS.',
        'Implemented Google and LinkedIn OAuth authentication for secure user access and session persistence.',
        'Collaborated with frontend and backend teams in an Agile development environment.'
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
                  <span className={styles.dateBadge}>{exp.date}</span>
                </div>
                <p className={exp.desc}>{exp.desc}</p>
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
