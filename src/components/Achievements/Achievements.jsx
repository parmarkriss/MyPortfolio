import React, { useEffect, useRef } from 'react';
import { Trophy, Award, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Achievements.module.css';

gsap.registerPlugin(ScrollTrigger);

const Achievements = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const sectionNode = sectionRef.current;
    if (!sectionNode) return;

    const cards = sectionNode.querySelectorAll('.animate-card');

    const ctx = gsap.context(() => {
      gsap.fromTo(cards,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cards[0],
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const achievementsData = [
    {
      year: '2025',
      title: '1st Place Department Hackathon',
      desc: 'Won 1st place for SecurityCheck Analyzer, a web-based security analysis platform built using React.js, JavaScript, HTML, and CSS.',
      icon: <Trophy size={30} />
    },
    {
      year: '2025',
      title: '2nd Place University Hackathon',
      desc: 'Achieved 2nd place in a university-level hackathon for project presentation, innovation, and technical implementation.',
      icon: <Award size={30} />
    }
  ];


  return (
    <section
  ref={sectionRef}
  id="achievements"
  className={styles.section}
>

      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.sectionTag}>Achievements</span>
          <h2 className={styles.title}>
            Awards & <span className="text-orange-glow">Recognition</span>
          </h2>
        </div>

        <div className={styles.grid}>
          {achievementsData.map((item, index) => (
            <div key={index} className={`${styles.card} animate-card`}>
              <div className={styles.iconWrapper}>
                {item.icon}
              </div>
              <span className={styles.badgeYear}>{item.year}</span>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.desc}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
