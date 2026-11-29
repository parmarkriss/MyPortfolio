import React, { useEffect, useRef } from 'react';
import { Monitor, Palette, Cpu, MonitorSmartphone, Layout, Plug } from 'lucide-react';
import {
  SiHtml5,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiBootstrap,
  SiGithub,
  SiVite,
  SiReactrouter,
} from 'react-icons/si';
import { FaCss3Alt } from 'react-icons/fa';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Skills.module.css';

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const sectionNode = sectionRef.current;
    if (!sectionNode) return;

    const cards = sectionNode.querySelectorAll('.animate-card');

    const ctx = gsap.context(() => {
      // Category card fade in
      gsap.fromTo(cards,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cards[0],
            start: 'top 92%',
            once: true
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const skillCategories = [
    {
      title: 'Frontend Core',
      icon: <Monitor className={styles.categoryIcon} size={24} />,
      skills: [
        { name: 'HTML5', icon: <SiHtml5 size={18} /> },
        { name: 'CSS3', icon: <FaCss3Alt size={18} /> },
        { name: 'JavaScript (ES6+)', icon: <SiJavascript size={18} /> },
        { name: 'React.js', icon: <SiReact size={18} /> },
      ],
    },
    {
      title: 'Styling & UI',
      icon: <Palette className={styles.categoryIcon} size={24} />,
      skills: [
        { name: 'Tailwind CSS', icon: <SiTailwindcss size={18} /> },
        { name: 'Bootstrap', icon: <SiBootstrap size={18} /> },
        { name: 'Responsive Design', icon: <MonitorSmartphone size={18} /> },
        { name: 'UI Development', icon: <Layout size={18} /> },
      ],
    },
    {
      title: 'Tools & Integration',
      icon: <Cpu className={styles.categoryIcon} size={24} />,
      skills: [
        { name: 'Git & GitHub', icon: <SiGithub size={18} /> },
        { name: 'REST API Integration', icon: <Plug size={18} /> },
        { name: 'Vite', icon: <SiVite size={18} /> },
        { name: 'React Router', icon: <SiReactrouter size={18} /> },
      ],
    },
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
          {skillCategories.map((category, catIndex) => (
            <div key={catIndex} className={`${styles.categoryCard} animate-card`}>
              <h3 className={styles.categoryTitle}>
                {category.icon}
                {category.title}
              </h3>
              <div className={styles.skillsList}>
                {category.skills.map((skill, index) => (
                  <div key={index} className={styles.skillItem}>
                    <span className={styles.skillIconWrapper}>{skill.icon}</span>
                    <span className={styles.skillName}>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
