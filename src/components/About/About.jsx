import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  FaDownload,
  FaUser,
  FaReact,
  FaJsSquare,
  FaCloud,
  FaClock,
} from "react-icons/fa";

import styles from "./About.module.css";
import aboutimg from "/public/images/About.jpeg"
gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(`.${styles.imageWrapper}`, {
        x: -120,
        opacity: 0,
        duration: 1.3,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
        },
      });

      gsap.from(`.${styles.content}`, {
        x: 120,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
        },
      });

      gsap.from(`.${styles.statCard}`, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "back.out(1.5)",
        scrollTrigger: {
          trigger: `.${styles.cards}`,
          start: "top 85%",
        },
      });

      gsap.to(`.${styles.imageFrame}`, {
        y: -12,
        repeat: -1,
        yoyo: true,
        duration: 3,
        ease: "power1.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className={styles.section}
    >
      <div className={styles.container}>
        {/* ================= LEFT ================= */}

        <div className={styles.imageWrapper}>
          <div className={styles.circle}></div>

          <div className={styles.dots}></div>

          <div className={styles.imageFrame}>
            <img
              src={aboutimg}
              alt="Kriss Parmar"
              className={styles.image}
            />
          </div>
        </div>

        {/* ================= RIGHT ================= */}

        <div className={styles.content}>
          <span className={styles.tag}>
            ABOUT ME
          </span>

          <h2 className={styles.title}>
            Front-End Developer Creating
            <br />
            Modern
            <span className={styles.orange}>
              {" "}
              Web Experiences
            </span>
          </h2>

          <div className={styles.line}></div>

          <p className={styles.text}>
            Hi, I'm
            <span className={styles.orange}>
              {" "}
              Kriss Parmar
            </span>
            , a Front-End Developer with
            <strong> 6+ months </strong>
            of production experience building
            scalable React.js applications,
            responsive user interfaces and
            interactive web experiences.
          </p>

          <p className={styles.text}>
            I specialize in React.js,
            JavaScript, HTML, CSS,
            Bootstrap, REST APIs and
            modern frontend development.
          </p>

          <p className={styles.text}>
            I enjoy creating clean, fast,
            responsive and user-friendly
            digital products with beautiful
            UI and smooth animations.
          </p>

          {/* ================= BUTTONS ================= */}

          <div className={styles.buttonGroup}>
            <a
              href="/Kriss_Parmar_CV.pdf"
              download
              className={styles.primaryBtn}
            >
              <FaDownload />

              <span>Download CV</span>
            </a>

            <a
              href="#contact"
              className={styles.secondaryBtn}
            >
              <FaUser />

              <span>Contact Me</span>
            </a>
          </div>

          {/* ================= CARDS ================= */}

         
        </div>
      </div>
    </section>
  );
};

export default About;