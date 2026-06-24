import React, { useEffect, useRef } from 'react';
import { Star } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Testimonials.module.css';

gsap.registerPlugin(ScrollTrigger);

const Testimonials = () => {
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

  const reviews = [
    {
      name: 'Sarah Jenkins',
      role: 'Product Lead, TechVibe',
      quote: 'Working with Kriss was an absolute game changer. His attention to layout details and motion timelines completely elevated our brand website. Highly recommended!',
      initials: 'SJ'
    },
    {
      name: 'Michael Chen',
      role: 'Founder, Cosmos Studio',
      quote: 'The 3D space portal Kriss built for our creative studio is brilliant. It handles high traffic without breaking a sweat, and our clients love the interactive parallax details.',
      initials: 'MC'
    },
    {
      name: 'Helena Rostova',
      role: 'Director, Chronos Luxury',
      quote: 'Our brand requires clean, high-end design, and Kriss delivered exactly that. The scroll-driven animations are incredibly smooth and perform flawlessly on mobile.',
      initials: 'HR'
    }
  ];

  return (
    <section ref={sectionRef} className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.sectionTag}>Testimonials</span>
          <h2 className={styles.title}>
            Client <span className="text-orange-glow">Feedback</span>
          </h2>
        </div>

        <div className={styles.grid}>
          {reviews.map((rev, index) => (
            <div key={index} className={`${styles.card} animate-card`}>
              <div className={styles.stars}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className={styles.quoteText}>{rev.quote}</p>
              <div className={styles.profile}>
                <div className={styles.avatar}>{rev.initials}</div>
                <div className={styles.info}>
                  <span className={styles.name}>{rev.name}</span>
                  <span className={styles.role}>{rev.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
