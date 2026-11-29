import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  FaDownload,
  FaUser,
} from "react-icons/fa";

import styles from "./About.module.css";
gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const resumeUrl = `${import.meta.env.BASE_URL}resume/Kriss_Parmar_Resume.pdf`;

  const handleResumeDownload = () => {
    window.open(resumeUrl, "_blank", "noopener,noreferrer");

    const link = document.createElement("a");
    link.href = resumeUrl;
    link.download = "Kriss_Parmar_Resume.pdf";

    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(`.${styles.imageWrapper}`, {
        x: -45,
        opacity: 0,
        duration: 0.65,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 90%",
          once: true,
        },
      });

      gsap.from(`.${styles.content}`, {
        x: 45,
        opacity: 0,
        duration: 0.65,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 90%",
          once: true,
        },
      });

      gsap.to(`.${styles.imageFrame}`, {
        y: -10,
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
              src="/Images/About.jpeg"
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
            Learning, Building &
            <span className={styles.orange}>
              {" "}
              Growing as a Developer
            </span>
          </h2>

          <div className={styles.line}></div>

          <p className={styles.text}>
            Hi, I'm{" "}
            <span className={styles.orange}>Kriss Parmar</span>, a Front-End
            Developer currently pursuing an M.Sc. IT in Web &amp; Mobile
            Development. I work with React.js, JavaScript, HTML5, CSS3, Tailwind
            CSS, and Bootstrap, focusing on responsive and user-friendly web
            interfaces.
          </p>

          <p className={styles.text}>
            Previously, I completed my BCA and gained hands-on internship
            experience at Swiftrut Technologies Pvt. Ltd., where I contributed
            to real-world healthcare and SaaS applications through UI
            development and REST API integration.
          </p>

          <p className={styles.text}>
            My goal is to strengthen my front-end development skills, explore
            modern web technologies, and gradually grow into a versatile
            full-stack developer capable of building meaningful, user-centric
            digital solutions.
          </p>

          {/* ================= BUTTONS ================= */}

          <div className={styles.buttonGroup}>
            <a
              href={resumeUrl}
              onClick={(e) => {
                e.preventDefault();
                handleResumeDownload();
              }}
              className={styles.primaryBtn}
            >
              <FaDownload />
              <span>Download Resume</span>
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