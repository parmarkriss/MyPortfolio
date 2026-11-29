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
  const playBtnRef = useRef(null);
  const videoRef = useRef(null);

  const [isMuted, setIsMuted] = useState(false); // Enable audio by default where browser policy permits
  const [isPlaying, setIsPlaying] = useState(true);
  const [hasEnded, setHasEnded] = useState(false);
  const userInteractedRef = useRef(false);

  // Declarative synchronization of video DOM muted state
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
      videoRef.current.defaultMuted = isMuted;
    }
  }, [isMuted]);

  // 1. --- AUTOPLAY & AUDIO POLICY HANDLING ---
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let isMounted = true;
    let isBlockedByPolicy = false;
    let hasFallenBackToMuted = false;
    let retryCount = 0;
    let retryTimer = null;
    let listenersAttached = false;

    video.playsInline = true;
    video.volume = 1;

    const removeGestureListeners = () => {
      if (!listenersAttached) return;
      listenersAttached = false;
      window.removeEventListener('pointerdown', handleFirstInteraction, { capture: true });
      window.removeEventListener('click', handleFirstInteraction, { capture: true });
      window.removeEventListener('touchend', handleFirstInteraction, { capture: true });
      window.removeEventListener('keydown', handleFirstInteraction, { capture: true });
    };

    const handleFirstInteraction = (event) => {
      if (!isMounted || userInteractedRef.current) {
        removeGestureListeners();
        return;
      }

      if (event && event.isTrusted === false) {
        return;
      }

      // Ignore touch pointerdown (which fires on scroll start); mobile taps are handled by touchend/click
      if (event?.type === 'pointerdown' && event.pointerType !== 'mouse') {
        return;
      }

      const target = event?.target;
      if (target instanceof Node) {
        if (soundBtnRef.current?.contains(target) || playBtnRef.current?.contains(target)) {
          // Let dedicated controls handle their own click without double-toggling
          removeGestureListeners();
          return;
        }
        if (scrollIndicatorRef.current?.contains(target)) {
          return;
        }
      }

      if (video.ended || window.scrollY > 15) {
        return;
      }

      const wasPlaying = !video.paused;
      userInteractedRef.current = true;
      video.volume = 1;
      video.muted = false;
      video.defaultMuted = false;

      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            if (!isMounted) return;
            setIsMuted(false);
            setIsPlaying(true);
            removeGestureListeners();
          })
          .catch((err) => {
            if (!isMounted) return;
            if (err?.name === 'NotAllowedError') {
              // Interaction did not grant unmuted playback; preserve muted playback without pausing
              userInteractedRef.current = false;
              video.muted = true;
              video.defaultMuted = true;
              setIsMuted(true);
              if (wasPlaying && video.paused) {
                video.play().catch(() => {});
              }
            }
          });
      } else {
        setIsMuted(false);
        removeGestureListeners();
      }
    };

    const addGestureListeners = () => {
      if (listenersAttached || userInteractedRef.current) return;
      listenersAttached = true;
      window.addEventListener('pointerdown', handleFirstInteraction, { capture: true });
      window.addEventListener('click', handleFirstInteraction, { capture: true });
      window.addEventListener('touchend', handleFirstInteraction, { capture: true });
      window.addEventListener('keydown', handleFirstInteraction, { capture: true });
    };

    const attemptPlay = () => {
      if (!isMounted || isBlockedByPolicy || video.ended) {
        return;
      }

      if (window.scrollY > 15) {
        if (!video.paused) {
          video.pause();
        }
        setIsPlaying(false);
        return;
      }

      if (!video.paused) {
        setIsPlaying(true);
        if (video.muted && !userInteractedRef.current) {
          hasFallenBackToMuted = true;
          setIsMuted(true);
          addGestureListeners();
        } else if (!video.muted) {
          setIsMuted(false);
          removeGestureListeners();
        }
        return;
      }

      if (!userInteractedRef.current) {
        const shouldMute = hasFallenBackToMuted;
        video.muted = shouldMute;
        video.defaultMuted = shouldMute;
      }

      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            if (!isMounted) return;
            setIsPlaying(true);
            if (!video.muted) {
              setIsMuted(false);
              removeGestureListeners();
            }
          })
          .catch((err) => {
            if (!isMounted) return;

            if (err?.name === 'NotAllowedError') {
              if (!hasFallenBackToMuted && !userInteractedRef.current) {
                // Browser blocked unmuted autoplay: fall back to muted autoplay and unmute on first interaction
                hasFallenBackToMuted = true;
                video.muted = true;
                video.defaultMuted = true;
                setIsMuted(true);
                addGestureListeners();
                attemptPlay();
              } else {
                // Browser explicitly blocked even muted autoplay; reveal minimal fallback button
                isBlockedByPolicy = true;
                setIsPlaying(false);
              }
            } else if (err?.name === 'AbortError' && retryCount < 3) {
              // Retry transient load/play interruption once the video is ready
              retryCount += 1;
              clearTimeout(retryTimer);
              retryTimer = setTimeout(attemptPlay, 150);
            } else if (video.readyState >= 3) {
              setIsPlaying(false);
            }
          });
      }
    };

    const handleReady = () => {
      if (video.paused && !isBlockedByPolicy && window.scrollY <= 15) {
        attemptPlay();
      }
    };

    attemptPlay();
    video.addEventListener('loadeddata', handleReady);
    video.addEventListener('canplay', handleReady);

    return () => {
      isMounted = false;
      clearTimeout(retryTimer);
      removeGestureListeners();
      video.removeEventListener('loadeddata', handleReady);
      video.removeEventListener('canplay', handleReady);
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
    userInteractedRef.current = true;
    const nextMuted = !isMuted;
    if (videoRef.current) {
      if (!nextMuted) {
        videoRef.current.volume = 1;
      }
      videoRef.current.muted = nextMuted;
      videoRef.current.defaultMuted = nextMuted;
    }
    setIsMuted(nextMuted);
  };

  const handleEnded = () => {
    setHasEnded(true);
    setIsPlaying(false);
  };

  const handlePlayResume = () => {
    if (videoRef.current) {
      userInteractedRef.current = true;
      if (hasEnded) {
        videoRef.current.currentTime = 0;
        setHasEnded(false);
      }

      // Sync muted state synchronously inside user gesture before play()
      videoRef.current.volume = 1;
      videoRef.current.muted = false;
      videoRef.current.defaultMuted = false;
      setIsMuted(false);

      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch((err) => {
            console.error("Manual playback trigger blocked:", err);
          });
      }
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
          preload="auto"
          onPlaying={() => setIsPlaying(true)}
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
          <button ref={playBtnRef} onClick={handlePlayResume} className={styles.playButton}>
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

