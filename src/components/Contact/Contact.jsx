import React, { useState, useEffect, useRef } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import emailjs from "@emailjs/browser";
import styles from "./Contact.module.css";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [statusMessage, setStatusMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // ================= ANIMATION =================

  useEffect(() => {
    const sectionNode = sectionRef.current;

    if (!sectionNode) return;

    const leftCol = sectionNode.querySelector(
      `.${styles.leftCol}`
    );

    const rightCol = sectionNode.querySelector(
      `.${styles.rightCol}`
    );

    const ctx = gsap.context(() => {
      gsap.fromTo(
        leftCol,
        { x: -28, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: leftCol,
            start: "top 90%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        rightCol,
        { x: 28, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: rightCol,
            start: "top 90%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // ================= HANDLE CHANGE =================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setStatusMessage("");
  };

  // ================= HANDLE SUBMIT =================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLoading) return;

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    // Required field validation
    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatusMessage("Please fill in all fields.");
      return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(trimmedEmail)) {
      setStatusMessage("Please enter a valid email address.");
      return;
    }

    setIsLoading(true);
    setStatusMessage("");

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: trimmedName,
          reply_to: trimmedEmail,
          message: trimmedMessage,
        },
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      setStatusMessage(
        "Message sent successfully! Thank you for reaching out."
      );

      // Clear form after successful submission
      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);

      setStatusMessage(
        "Failed to send message. Please try again later."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // ================= JSX =================

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={styles.section}
    >
      <div className={styles.container}>

        {/* ================= LEFT COLUMN ================= */}

        <div className={styles.leftCol}>

          <span className={styles.sectionTag}>
            Connect
          </span>

          <h2 className={styles.title}>
            Let's{" "}
            <span className="text-orange-glow">
              Connect
            </span>
          </h2>

          <p className={styles.desc}>
            I'm open to full-time front-end development
            opportunities and professional collaborations.
            Feel free to reach out to discuss job opportunities
            or potential collaborations.
          </p>

          <ul className={styles.contactInfoList}>

            {/* EMAIL */}

            <li className={styles.infoItem}>
              <div className={styles.iconWrapper}>
                <Mail size={22} />
              </div>

              <div className={styles.infoDetails}>
                <span className={styles.infoLabel}>
                  Email
                </span>

                <a
                  href="mailto:parmarkriss1050@gmail.com"
                  className={`${styles.infoText} selectable`}
                >
                  parmarkriss1050@gmail.com
                </a>
              </div>
            </li>

            {/* PHONE */}

            <li className={styles.infoItem}>
              <div className={styles.iconWrapper}>
                <Phone size={22} />
              </div>

              <div className={styles.infoDetails}>
                <span className={styles.infoLabel}>
                  Phone
                </span>

                <a
                  href="tel:+919313502694"
                  className={`${styles.infoText} selectable`}
                >
                  +91 9313502694
                </a>
              </div>
            </li>

            {/* LOCATION */}

            <li className={styles.infoItem}>
              <div className={styles.iconWrapper}>
                <MapPin size={22} />
              </div>

              <div className={styles.infoDetails}>
                <span className={styles.infoLabel}>
                  Location
                </span>

                <span className={styles.infoText}>
                  Surat, Gujarat, India
                </span>
              </div>
            </li>

          </ul>
        </div>

        {/* ================= RIGHT COLUMN ================= */}

        <div className={styles.rightCol}>

          <form
            className={styles.form}
            onSubmit={handleSubmit}
          >

            {/* FULL NAME */}

            <div className={styles.inputGroup}>
              <label
                htmlFor="name"
                className={styles.label}
              >
                Full Name
              </label>

              <input
                id="name"
                name="name"
                type="text"
                className={styles.input}
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                disabled={isLoading}
                required
              />
            </div>

            {/* EMAIL ADDRESS */}

            <div className={styles.inputGroup}>
              <label
                htmlFor="email"
                className={styles.label}
              >
                Email Address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                className={styles.input}
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                disabled={isLoading}
                required
              />
            </div>

            {/* MESSAGE */}

            <div className={styles.inputGroup}>
              <label
                htmlFor="message"
                className={styles.label}
              >
                Your Message
              </label>

              <textarea
                id="message"
                name="message"
                className={styles.textarea}
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                disabled={isLoading}
                required
              />
            </div>

            {/* SUBMIT BUTTON */}

            <button
              type="submit"
              className={styles.submitBtn}
              disabled={isLoading}
            >
              {isLoading ? "Sending..." : "Send Message"}
            </button>

            {/* STATUS MESSAGE */}

            {statusMessage && (
              <p
                className={styles.infoNote}
                role="status"
                aria-live="polite"
              >
                {statusMessage}
              </p>
            )}

          </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;