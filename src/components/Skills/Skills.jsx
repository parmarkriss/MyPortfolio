import React, { useEffect, useRef } from 'react';
import { Monitor, Cpu, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Skills.module.css';

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
  const sectionRef = useRef(null);
  const fillsRef = useRef([]);

  useEffect(() => {
    const sectionNode = sectionRef.current;
    if (!sectionNode) return;

    const cards = sectionNode.querySelectorAll('.animate-card');

    const ctx = gsap.context(() => {
      // Category card fade in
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

      // Animate progress bars
      fillsRef.current.forEach((fill) => {
        if (!fill) return;
        const targetPercent = fill.getAttribute('data-percent');
        gsap.fromTo(fill,
          { width: '0%' },
          {
            width: `${targetPercent}%`,
            duration: 1.5,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: fill,
              start: 'top 90%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const frontendSkills = [
  { name: 'HTML5', percent: 95 },
  { name: 'CSS3', percent: 90 },
  { name: 'JavaScript (ES6+)', percent: 85 },
  { name: 'React.js', percent: 85 }
];

const motionSkills = [
  { name: 'Bootstrap 5', percent: 90 },
  { name: 'Responsive Design', percent: 92 },
  { name: 'GSAP Animation', percent: 75 },
  { name: 'UI Development', percent: 85 }
];

const toolsSkills = [
  { name: 'Git & GitHub', percent: 80 },
  { name: 'REST API Integration', percent: 80 },
  { name: 'Vite', percent: 85 },
  { name: 'Firebase / JSON Server', percent: 75 }
];

  return (
    <section ref={sectionRef} id="skills" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.sectionTag}>My Skills</span>
          <h2 className={styles.title}>
            Technical <span className="text-orange-glow">Skills</span>
          </h2>
        </div>

        <div className={styles.grid}>
          {/* Card 1: Frontend */}
          <div className={`${styles.categoryCard} animate-card`}>
            <h3 className={styles.categoryTitle}>
              <Monitor className={styles.categoryIcon} size={24} />
              Frontend Core
            </h3>
            <div className={styles.skillsList}>
              {frontendSkills.map((skill, index) => (
                <div key={index} className={styles.skillItem}>
                  <div className={styles.skillInfo}>
                    <span className={styles.skillName}>{skill.name}</span>
                    <span className={styles.skillPercent}>{skill.percent}%</span>
                  </div>
                  <div className={styles.progressBarTrack}>
                    <div
                      ref={(el) => (fillsRef.current[index] = el)}
                      className={styles.progressBarFill}
                      data-percent={skill.percent}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card 2: Design & Motion */}
          <div className={`${styles.categoryCard} animate-card`}>
            <h3 className={styles.categoryTitle}>
              <Sparkles className={styles.categoryIcon} size={24} />
              Motion & 3D
            </h3>
            <div className={styles.skillsList}>
              {motionSkills.map((skill, index) => (
                <div key={index} className={styles.skillItem}>
                  <div className={styles.skillInfo}>
                    <span className={styles.skillName}>{skill.name}</span>
                    <span className={styles.skillPercent}>{skill.percent}%</span>
                  </div>
                  <div className={styles.progressBarTrack}>
                    <div
                      ref={(el) => (fillsRef.current[index + frontendSkills.length] = el)}
                      className={styles.progressBarFill}
                      data-percent={skill.percent}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card 3: Backend & Tools */}
          <div className={`${styles.categoryCard} animate-card`}>
            <h3 className={styles.categoryTitle}>
              <Cpu className={styles.categoryIcon} size={24} />
              Systems & Dev
            </h3>
            <div className={styles.skillsList}>
              {toolsSkills.map((skill, index) => (
                <div key={index} className={styles.skillItem}>
                  <div className={styles.skillInfo}>
                    <span className={styles.skillName}>{skill.name}</span>
                    <span className={styles.skillPercent}>{skill.percent}%</span>
                  </div>
                  <div className={styles.progressBarTrack}>
                    <div
                      ref={(el) => (fillsRef.current[index + frontendSkills.length + motionSkills.length] = el)}
                      className={styles.progressBarFill}
                      data-percent={skill.percent}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
