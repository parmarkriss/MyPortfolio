import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './About.module.css';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const sectionNode = sectionRef.current;
    if (!sectionNode) return;

    const elements = sectionNode.querySelectorAll('.animate-fade');
    const cards = sectionNode.querySelectorAll('.animate-card');

    const ctx = gsap.context(() => {
      // Fade-in titles & text
      elements.forEach((el) => {
        gsap.fromTo(el,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });

      // Stagger stats cards
      gsap.fromTo(cards,
        { scale: 0.9, y: 30, opacity: 0 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'back.out(1.2)',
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

  return (
    <section ref={sectionRef} id="about" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.leftCol}>
          <span className={`${styles.sectionTag} animate-fade`}>
            About Me
          </span>

          ```
          <h2 className={`${styles.title} animate-fade`}>
            Building Modern & <span className="text-orange-glow">Interactive Web Experiences</span>
          </h2>

          <p className={`${styles.text} animate-fade`}>
            Hi, I'm <span className={styles.textHighlight}>Kriss Parmar</span>, a
            passionate Frontend Developer focused on creating responsive,
            user-friendly, and visually engaging web applications.
          </p>

          <p className={`${styles.text} animate-fade`}>
            I specialize in React.js, JavaScript, HTML, CSS, and modern frontend
            development practices. My goal is to build fast, scalable, and
            accessible digital experiences that deliver real value to users.
          </p>

          <p className={`${styles.text} animate-fade`}>
            I enjoy transforming creative ideas into interactive interfaces,
            continuously learning new technologies, and improving my skills through
            real-world projects and hands-on development.
          </p>
        </div>

        <div className={styles.rightCol}>
          <div className={`${styles.statCard} animate-card`}>
            <span className={styles.number}>1+</span>
            <span className={styles.label}>Years Learning & Building</span>
          </div>

          <div className={`${styles.statCard} animate-card`}>
            <span className={styles.number}>10+</span>
            <span className={styles.label}>Projects Completed</span>
          </div>

          <div className={`${styles.statCard} animate-card`}>
            <span className={styles.number}>React.js</span>
            <span className={styles.label}>Primary Technology</span>
          </div>

          <div className={`${styles.statCard} animate-card`}>
            <span className={styles.number}>100%</span>
            <span className={styles.label}>Passion For Development</span>
          </div>
        </div>

      </div>
    </section>

  );
};

export default About;
