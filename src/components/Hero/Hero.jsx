import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Volume2, VolumeX, Play, RotateCcw } from 'lucide-react';
import heroVideo from '../../../Video/Portfolio_introduction.mp4';
import styles from './Hero.module.css';

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const containerRef = useRef(null);
  const textGroupRef = useRef(null);
  const taglineRef = useRef(null);
  const nameLine1Ref = useRef(null);
  const nameLine2Ref = useRef(null);
  const subtitleRef = useRef(null);
  const scrollIndicatorRef = useRef(null);
  const soundBtnRef = useRef(null);
  const videoRef = useRef(null);

  const [isMuted, setIsMuted] = useState(false); // Try playing with audio enabled on load
  const [isPlaying, setIsPlaying] = useState(true);
  const [hasEnded, setHasEnded] = useState(false);

  // Declarative synchronization of video DOM muted state
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  // 1. --- DYNAMIC AUTOPLAY POLICY HANDLING ---
  useEffect(() => {
    if (!videoRef.current) return;

    // Ensure the video is initialized with audio enabled and not muted
    videoRef.current.muted = false;
    setIsMuted(false);

    const attemptPlayUnmuted = () => {
      if (!videoRef.current) return;
      videoRef.current.muted = false;
      const playPromise = videoRef.current.play();

      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            // Autoplay unmuted succeeded!
            setIsMuted(false);
            setIsPlaying(true);
            console.log("Autoplay unmuted succeeded");
            removeGestureListeners();
          })
          .catch((err) => {
            console.warn("Unmuted autoplay blocked by browser policy. Waiting for user interaction to play unmuted.", err);
            // Do NOT fall back to muted autoplay to avoid starting the video in a muted state
            setIsMuted(false);
            setIsPlaying(false);
          });
      }
    };

    const handleGesture = () => {
      if (window.scrollY <= 15) {
        attemptPlayUnmuted();
      }
    };

    const addGestureListeners = () => {
      window.addEventListener('click', handleGesture, { once: true });
      window.addEventListener('touchstart', handleGesture, { once: true });
      window.addEventListener('keydown', handleGesture, { once: true });
    };

    const removeGestureListeners = () => {
      window.removeEventListener('click', handleGesture);
      window.removeEventListener('touchstart', handleGesture);
      window.removeEventListener('keydown', handleGesture);
    };

    // Try immediately on page load
    attemptPlayUnmuted();

    // Register gesture listeners to trigger unmuted playback on first interaction
    addGestureListeners();

    return () => {
      removeGestureListeners();
    };
  }, []);

  // 2. --- PAUSE AUTOMATICALLY ON SCROLL ---
  useEffect(() => {
    const handleScroll = () => {
      if (videoRef.current && !videoRef.current.paused) {
        // As soon as the user starts scrolling (past 15px), immediately pause
        if (window.scrollY > 15) {
          videoRef.current.pause();
          setIsPlaying(false);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 3. --- PAGE LOAD REVEAL ANIMATION ---
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' }
      });

      // Initially prepare states
      gsap.set(taglineRef.current, { y: 20, opacity: 0 });
      gsap.set([nameLine1Ref.current, nameLine2Ref.current], { y: '105%', opacity: 0 });
      gsap.set(subtitleRef.current, { y: 20, opacity: 0 });
      gsap.set([scrollIndicatorRef.current, soundBtnRef.current], { y: 15, opacity: 0 });

      // Run reveal sequence
      tl.to(taglineRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        delay: 0.1
      })
      .to([nameLine1Ref.current, nameLine2Ref.current], {
        y: '0%',
        opacity: 1,
        duration: 0.75,
        stagger: 0.08
      }, '-=0.45')
      .to(subtitleRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.65
      }, '-=0.5')
      .to([scrollIndicatorRef.current, soundBtnRef.current], {
        y: 0,
        opacity: 1,
        duration: 0.55,
        stagger: 0.06
      }, '-=0.45');

      // 4. --- SCROLLTRIGGER ANIMATION ---
      // Scrub overlay content out of view and dim background using GPU-composited transforms & opacity
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top', // Scrub precisely over the 100vh height
          scrub: true,
        }
      });

      scrollTl
        .to([scrollIndicatorRef.current, soundBtnRef.current], {
          opacity: 0,
          y: -30,
          duration: 0.2
        })
        .to(textGroupRef.current, {
          opacity: 0,
          y: -80,
          scale: 0.96,
          duration: 0.8
        }, 0)
        .to(videoRef.current, {
          opacity: 0.35,
          scale: 1.04,
          duration: 1.0
        }, 0);
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const handleScrollClick = () => {
    const targetElement = document.getElementById('about');
    if (targetElement) {
      const offsetTop = targetElement.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  const toggleMute = () => {
    setIsMuted(prev => !prev);
  };

  const handleEnded = () => {
    setHasEnded(true);
    setIsPlaying(false);
  };

  const handlePlayResume = () => {
    if (videoRef.current) {
      if (hasEnded) {
        videoRef.current.currentTime = 0;
        setHasEnded(false);
      }
      
      // Force unmuting on click so audio plays enabled as requested
      setIsMuted(false);

      videoRef.current.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.error("Manual playback trigger blocked:", err);
        });
    }
  };

  return (
    <section ref={containerRef} id="home" className={styles.heroContainer}>
      <div className={`${styles.stickyWrapper} ${!isPlaying ? styles.hasPlayButton : ''}`}>
        {/* Fullscreen Video Backdrop - Single instances, plays once, no looping */}
        <video
          ref={videoRef}
          className={styles.videoBackground}
          src={heroVideo}
          autoPlay
          muted={isMuted}
          playsInline
          onEnded={handleEnded}
        />

        {/* Subtle cinematic overlays for legibility */}
        <div className={styles.gradientOverlay} />

        {/* LEFT aligned text overlay content */}
        <div className={styles.contentOverlay}>
          <div ref={textGroupRef} className={styles.textGroup}>
            <span ref={taglineRef} className={styles.tagline}>
              PORTFOLIO 2026
            </span>
            <h1 className={styles.name}>
              <span className={styles.nameLine}>
                <span ref={nameLine1Ref} className={styles.nameWord}>
                  KRISS
                </span>
              </span>
              <span className={styles.nameLine}>
                <span ref={nameLine2Ref} className={styles.nameWord}>
                  PARMAR
                </span>
              </span>
            </h1>
            <div ref={subtitleRef} className={styles.subtitle}>
              <span className={styles.subLine}>
                Front-End Developer
              </span>
              <span className={`${styles.subLine} ${styles.highlight}`}>
                React.js Developer
              </span>
            </div>
          </div>
        </div>

        {/* Premium Play Again / Resume Button Overlay */}
        <div className={`${styles.playOverlay} ${!isPlaying ? styles.playOverlayActive : ''}`}>
          <button onClick={handlePlayResume} className={styles.playButton}>
            {hasEnded ? <RotateCcw size={22} /> : <Play size={22} />}
            <span>{hasEnded ? 'PLAY AGAIN' : 'RESUME VIDEO'}</span>
          </button>
        </div>

        {/* Audio sound toggle button */}
        <button
          ref={soundBtnRef}
          className={styles.soundButton}
          onClick={toggleMute}
          aria-label={isMuted ? 'Enable Sound' : 'Mute Sound'}
        >
          {isMuted ? (
            <>
              <VolumeX size={16} />
              <span>ENABLE SOUND</span>
            </>
          ) : (
            <>
              <Volume2 size={16} />
              <span>MUTE AUDIO</span>
            </>
          )}
        </button>

        {/* Interactive Scroll indicator */}
        <div
          ref={scrollIndicatorRef}
          className={styles.scrollIndicator}
          onClick={handleScrollClick}
        >
          <span className={styles.scrollText}>SCROLL TO DISCOVER</span>
          <div className={styles.scrollBar}>
            <div className={styles.scrollDot} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

