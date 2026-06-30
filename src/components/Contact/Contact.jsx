import React, { useState, useEffect, useRef } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Contact.module.css';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const sectionNode = sectionRef.current;
    if (!sectionNode) return;

    const leftCol = sectionNode.querySelector(`.${styles.leftCol}`);
    const rightCol = sectionNode.querySelector(`.${styles.rightCol}`);

    const ctx = gsap.context(() => {
      // Fade in left column
      gsap.fromTo(leftCol,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: leftCol,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Fade in right column
      gsap.fromTo(rightCol,
        { x: 50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: rightCol,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', email: '', message: '' });
      }, 4000);
    }
  };

  return (
    <section ref={sectionRef} id="contact" className={styles.section}>
      <div className={styles.container}>
        {/* Left Column: Info */}
        <div className={styles.leftCol}>
          <span className={styles.sectionTag}>Connect</span>
          <h2 className={styles.title}>
            Let's Start a <span className="text-orange-glow">Project</span>
          </h2>
          <p className={styles.desc}>
            I am open to freelance work, full-time engineering roles, and collaborations. Drop me a line, and let's craft something beautiful together.
          </p>

          <ul className={styles.contactInfoList}>
            <li className={styles.infoItem}>
              <div className={styles.iconWrapper}>
                <Mail size={22} />
              </div>
              <div className={styles.infoDetails}>
                <span className={styles.infoLabel}>Email</span>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=parmarkriss1050@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.infoText} selectable`}
                >
                  parmarkriss1050@gmail.com
                </a>
              </div>
            </li>
            <li className={styles.infoItem}>
              <div className={styles.iconWrapper}>
                <Phone size={22} />
              </div>
              <div className={styles.infoDetails}>
                <span className={styles.infoLabel}>Phone</span>
                <span className={`${styles.infoText} selectable`}>+91 1481934631</span>
              </div>
            </li>
            <li className={styles.infoItem}>
              <div className={styles.iconWrapper}>
                <MapPin size={22} />
              </div>
              <div className={styles.infoDetails}>
                <span className={styles.infoLabel}>Location</span>
                <span className={styles.infoText}>San Francisco, CA</span>
              </div>
            </li>
          </ul>
        </div>

        {/* Right Column: Form */}
        <div className={styles.rightCol}>
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.inputGroup}>
              <label htmlFor="name" className={styles.label}>Full Name</label>
              <input
                id="name"
                name="name"
                type="text"
                className={styles.input}
                placeholder="Kriss Parmar"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className={styles.inputGroup}>
              <label htmlFor="email" className={styles.label}>Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                className={styles.input}
                placeholder="kriss@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className={styles.inputGroup}>
              <label htmlFor="message" className={styles.label}>Your Message</label>
              <textarea
                id="message"
                name="message"
                className={styles.textarea}
                placeholder="Tell me about your project..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className={styles.submitBtn}>
              Send Message
            </button>

            {submitted && (
              <p className={styles.successMessage}>
                ✓ Message sent successfully! I'll get back to you shortly.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
