import React, { useEffect, useRef } from 'react';
import { Code2, Palette, Zap } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Services.module.css';

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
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

 const servicesData = [
  {
    title: 'Frontend Development',
    desc: 'Building responsive, modern, and user-friendly web applications using React.js, JavaScript, HTML, and CSS.',
    icon: <Code2 size={28} />,
    features: [
      'React.js Applications',
      'Responsive Web Design',
      'JavaScript Development',
      'REST API Integration'
    ]
  },
  {
    title: 'UI Development',
    desc: 'Creating clean and visually appealing user interfaces focused on usability, accessibility, and performance.',
    icon: <Palette size={28} />,
    features: [
      'Modern UI Design',
      'Bootstrap & CSS',
      'Mobile-First Layouts',
      'Cross-Browser Compatibility'
    ]
  },
  {
    title: 'Web Optimization',
    desc: 'Improving website speed, performance, and user experience through modern frontend development practices.',
    icon: <Zap size={28} />,
    features: [
      'Performance Optimization',
      'GSAP Animations',
      'Code Optimization',
      'SEO-Friendly Structure'
    ]
  }
];

  return (
    <section ref={sectionRef} id="services" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.sectionTag}>Services</span>
          <h2 className={styles.title}>
            What I <span className="text-orange-glow">Do</span>
          </h2>
        </div>

        <div className={styles.grid}>
          {servicesData.map((service, index) => (
            <div key={index} className={`${styles.card} animate-card`}>
              <div className={styles.iconWrapper}>
                {service.icon}
              </div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.desc}>{service.desc}</p>
              <ul className={styles.featuresList}>
                {service.features.map((feature, idx) => (
                  <li key={idx} className={styles.featureItem}>
                    <span className={styles.bullet} />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
