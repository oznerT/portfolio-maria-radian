import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "./App.css";

gsap.registerPlugin(ScrollTrigger);

const INDUSTRIES = [
  "STARTUP",
  "CORPORATE",
  "EDTECH",
  "ENTERPRISE",
  "DIGITAL AGENCY",
  "RETAIL",
  "MEDIA STUDIO",
  "SAAS",
  "FINTECH",
  "FOODTECH",
  "CONSTRUCTION BUSINESS",
];

const WORKS = [
  {
    titleA: "BIDAPP",
    titleB: "SDK",
    tagA: "STRATEGY",
    tagB: "DIGITAL",
    year: "2024",
    href: "https://www.behance.net/gallery/199373991/SDK-Platform-bidapp-UXUI-Brand-Identity",
    framePrefix: "bdp-",
    tone: "light",
  },
  {
    titleA: "UNITS",
    titleB: "COMMUNITY",
    tagA: "BRANDING",
    tagB: "DIGITAL",
    year: "2023",
    href: "https://www.behance.net/gallery/170376729/Units-Autonomous-Community",
    framePrefix: "unnts-",
    tone: "light",
  },
  {
    titleA: "POLEMICA",
    titleB: "PLATFORM",
    tagA: "BRAND",
    tagB: "IDENTITY",
    year: "2021",
    href: "https://www.behance.net/gallery/131077809/Polemica-online-gaming-platform-rebranding",
    framePrefix: "plmc-",
    tone: "light",
  },
  {
    titleA: "URBAN",
    titleB: "AMENITIES",
    tagA: "STRATEGY",
    tagB: "BRANDING",
    year: "2022",
    href: "https://www.behance.net/gallery/145220925/Urban-Amenities-branding-for-modern-furniture-company",
    framePrefix: "urb-",
    tone: "light",
  },
  {
    titleA: "INDIEVID",
    titleB: "LABEL",
    tagA: "IDENTITY",
    tagB: "WEBSITE",
    year: "2022",
    href: "https://www.behance.net/gallery/147247443/Indievid-indie-music-label",
    framePrefix: "indvd-",
    tone: "light",
  },
  {
    titleA: "SCREEN",
    titleB: "BLASTERS",
    tagA: "READYMAG",
    tagB: "WEBSITE",
    year: "2022",
    href: "https://www.behance.net/gallery/176041679/ScreenBlasters-Design-website-made-via-Readymag",
    framePrefix: "scrn-",
    tone: "dark",
  },
];

const MENU_ITEMS = [
  { label: "Main", id: "main" },
  { label: "Meet Radiance", id: "meet" },
  { label: "Our Approach", id: "approach" },
  { label: "Selected Works", id: "works" },
  { label: "Contacts", id: "contacts" },
];

const MENU_LINKS = [
  {
    label: "HELLO@RADIANCE.FAMILY",
    href: "mailto:hello@radiance.family?subject=Let's%20work%20together",
  },
  { label: "INSTAGRAM", href: "https://www.instagram.com/designbyradiance/" },
  { label: "BEHANCE", href: "https://www.behance.net/Radiancefamily" },
];

const FOOTER_LINKS = [
  { label: "BEHANCE", href: "https://www.behance.net/Radiancefamily" },
  { label: "INSTAGRAM", href: "https://www.instagram.com/designbyradiance/" },
  { label: "LINKEDIN", href: "https://www.linkedin.com/company/designbyradiance/" },
];

const CHIP_LAYOUT = [
  { x: "8%", y: "18%", r: "-8deg" },
  { x: "74%", y: "20%", r: "10deg" },
  { x: "20%", y: "56%", r: "5deg" },
  { x: "64%", y: "58%", r: "-12deg" },
  { x: "36%", y: "30%", r: "-4deg" },
  { x: "82%", y: "48%", r: "9deg" },
];

function formatBerlinTime() {
  const timeText = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: "Europe/Berlin",
  }).format(new Date());

  return timeText.toUpperCase();
}

function getWorkFrames(prefix) {
  return [1, 2, 3, 4, 5].map(
    (frame) =>
      `https://radiance.family/pic/work/avif/${prefix}${String(frame).padStart(2, "0")}.avif`,
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeWork, setActiveWork] = useState(0);
  const [clockText, setClockText] = useState(formatBerlinTime);
  const [haloPlaying, setHaloPlaying] = useState(false);
  const [haloHovered, setHaloHovered] = useState(false);
  const [portfolioPinned, setPortfolioPinned] = useState(false);

  const lenisRef = useRef(null);
  const audioRef = useRef(null);
  const presentationSectionRef = useRef(null);
  const presentationWrapperRef = useRef(null);
  const slideRefs = useRef([]);
  const portfolioRef = useRef(null);
  const portfolioCardRef = useRef(null);
  const portfolioTagsRef = useRef(null);
  const portfolioNameRef = useRef(null);
  const wheelLockRef = useRef(false);
  const previousWorkRef = useRef(0);

  const currentWork = WORKS[activeWork];
  const isDarkPortfolio = currentWork.tone === "dark";

  const setSlideRef = (index) => (element) => {
    slideRefs.current[index] = element;
  };

  useEffect(() => {
    const clockTimer = setInterval(() => setClockText(formatBerlinTime()), 1000);
    return () => clearInterval(clockTimer);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    if (!media.matches) {
      return undefined;
    }

    const workTimer = setInterval(() => {
      setActiveWork((prev) => (prev + 1) % WORKS.length);
    }, 5200);

    return () => clearInterval(workTimer);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.05,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const ticker = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(ticker);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      lenisRef.current?.stop();
    } else {
      document.body.style.overflow = "";
      lenisRef.current?.start();
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add("(min-width: 768px)", () => {
        const slides = slideRefs.current.filter(Boolean);
        if (slides.length < 5 || !presentationSectionRef.current || !presentationWrapperRef.current) {
          return undefined;
        }

        const firstSlide = slides[0];
        const incomingSlides = slides.slice(1);
        const firstSlideImage = firstSlide.querySelector(".greetings-image");
        const endingOrb = slides[slides.length - 1].querySelector(".ending-orb");
        const scaleMap = gsap.utils.mapRange(0, incomingSlides.length - 1, 1, 0.75);

        gsap.set(incomingSlides, {
          y: window.innerHeight,
          rotationX: 40,
          scale: 1.1,
          transformOrigin: "center top",
        });
        gsap.set(firstSlide, { transformOrigin: "center top" });
        gsap.set(firstSlideImage, { scale: 0.075, transformOrigin: "center center" });
        gsap.set(endingOrb, { scale: 0.7 });

        const timeline = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: presentationSectionRef.current,
            start: "top top",
            end: () => `+=${window.innerHeight * 4.2}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        timeline
          .to(firstSlideImage, { scale: 1, duration: 0.52, ease: "power1.in" }, 0)
          .to(presentationWrapperRef.current, { backgroundColor: "#ffd73b", duration: 0.34 }, "<")
          .to(firstSlide, { rotationX: -40, y: -6, scale: 0.7, duration: 0.62, ease: "power1.in" })
          .to(
            incomingSlides,
            {
              y: (index) => index * 2,
              rotationX: 0,
              scale: 1,
              duration: 0.64,
              ease: "power1.out",
              stagger: { each: 0.5 },
            },
            "-=0.4",
          )
          .to(
            incomingSlides,
            {
              rotationX: -40,
              y: (index) => index * 12,
              scale: (index) => scaleMap(index),
              duration: 0.6,
              ease: "power1.in",
              stagger: { each: 0.5 },
            },
            "<+=0.5",
          )
          .to(endingOrb, { scale: 1.2, duration: 0.8 }, "<+=1.2")
          .to(presentationWrapperRef.current, { backgroundColor: "#f3f3ef", duration: 0.5 }, "<+=0.3");

        return () => {
          timeline.kill();
        };
      });

      return () => media.revert();
    }, presentationSectionRef);

    return () => context.revert();
  }, []);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    media.add("(min-width: 768px)", () => {
      if (!portfolioRef.current) {
        return undefined;
      }

      const trigger = ScrollTrigger.create({
        trigger: portfolioRef.current,
        start: "top top",
        end: () => `+=${window.innerHeight * 2.55}`,
        pin: true,
        anticipatePin: 1,
        onToggle: (self) => setPortfolioPinned(self.isActive),
      });

      return () => {
        trigger.kill();
        setPortfolioPinned(false);
      };
    });

    return () => media.revert();
  }, []);

  useEffect(() => {
    const onWheel = (event) => {
      if (window.innerWidth < 768 || !portfolioPinned || menuOpen) {
        return;
      }

      const direction = event.deltaY > 0 ? 1 : -1;
      const atFirst = activeWork === 0;
      const atLast = activeWork === WORKS.length - 1;
      const shouldCapture = !(direction < 0 && atFirst) && !(direction > 0 && atLast);

      if (!shouldCapture) {
        return;
      }

      event.preventDefault();

      if (wheelLockRef.current) {
        return;
      }

      wheelLockRef.current = true;
      setActiveWork((prev) => {
        const next = prev + direction;
        return Math.min(Math.max(next, 0), WORKS.length - 1);
      });

      window.setTimeout(() => {
        wheelLockRef.current = false;
      }, 520);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      window.removeEventListener("wheel", onWheel);
    };
  }, [activeWork, menuOpen, portfolioPinned]);

  useLayoutEffect(() => {
    if (!portfolioCardRef.current || !portfolioTagsRef.current || !portfolioNameRef.current) {
      return undefined;
    }

    const previous = previousWorkRef.current;
    const loopedForward = previous === WORKS.length - 1 && activeWork === 0;
    const loopedBackward = previous === 0 && activeWork === WORKS.length - 1;
    const direction = loopedForward || (!loopedBackward && activeWork >= previous) ? 1 : -1;

    const timeline = gsap.timeline({ defaults: { ease: "power2.out" } });
    timeline
      .fromTo(
        portfolioCardRef.current,
        { y: 26, rotationY: direction * 18, scale: 0.92, autoAlpha: 0.7 },
        { y: 0, rotationY: 0, scale: 1, autoAlpha: 1, duration: 0.58 },
        0,
      )
      .fromTo(
        [portfolioTagsRef.current, portfolioNameRef.current],
        { yPercent: direction > 0 ? 18 : -18, autoAlpha: 0 },
        { yPercent: 0, autoAlpha: 1, duration: 0.44, stagger: 0.05 },
        0,
      );

    previousWorkRef.current = activeWork;

    return () => {
      timeline.kill();
    };
  }, [activeWork]);

  const scrollToTarget = (target) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.1 });
      return;
    }

    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "smooth" });
      return;
    }

    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const jumpToSection = (sectionId) => {
    if (sectionId === "approach") {
      const meetElement = document.getElementById("meet");
      if (meetElement) {
        scrollToTarget(meetElement.offsetTop + window.innerHeight * 2.05);
      }
      setMenuOpen(false);
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      scrollToTarget(target);
    }
    setMenuOpen(false);
  };

  const stepWork = (direction) => {
    setActiveWork((prev) => {
      const next = prev + direction;
      if (next < 0) {
        return WORKS.length - 1;
      }
      if (next >= WORKS.length) {
        return 0;
      }
      return next;
    });
  };

  const toggleHalo = async () => {
    const audio = audioRef.current;
    if (!audio) {
      setHaloPlaying((value) => !value);
      return;
    }

    try {
      if (audio.paused) {
        audio.muted = false;
        await audio.play();
        setHaloPlaying(true);
      } else {
        audio.pause();
        setHaloPlaying(false);
      }
    } catch {
      setHaloPlaying((value) => !value);
    }
  };

  const handleCardMove = (event) => {
    if (window.innerWidth < 768 || !portfolioCardRef.current) {
      return;
    }

    const cardRect = portfolioCardRef.current.getBoundingClientRect();
    const relativeX = (event.clientX - cardRect.left) / cardRect.width - 0.5;
    const relativeY = (event.clientY - cardRect.top) / cardRect.height - 0.5;

    gsap.to(portfolioCardRef.current, {
      rotationY: relativeX * 18,
      rotationX: relativeY * -16,
      duration: 0.28,
      ease: "power2.out",
    });
  };

  const resetCardTilt = () => {
    if (!portfolioCardRef.current) {
      return;
    }

    gsap.to(portfolioCardRef.current, {
      rotationX: 0,
      rotationY: 0,
      duration: 0.45,
      ease: "power3.out",
    });
  };

  return (
    <div className={`page-shell ${haloPlaying ? "halo-audio-on" : ""}`}>
      <header className="site-header">
        <nav className="site-nav">
          <a
            className="brief-link"
            href="mailto:hello@radiance.family?subject=Let's%20work%20together"
            target="_blank"
            rel="noreferrer"
          >
            FILL OUT BRIEF
          </a>
          <button
            type="button"
            className="menu-button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
          >
            {menuOpen ? "CLOSE MENU" : "OPEN MENU"}
          </button>
        </nav>
      </header>

      <div className="halo-dock">
        <button
          type="button"
          className={`halo-button ${haloPlaying ? "is-playing" : ""}`}
          onMouseEnter={() => setHaloHovered(true)}
          onMouseLeave={() => setHaloHovered(false)}
          onClick={toggleHalo}
          aria-label="Toggle halo sound"
        >
          <img src="https://radiance.family/halo.png" alt="Halo" />
        </button>
        <div className={`halo-tip ${haloHovered || haloPlaying ? "show" : ""}`}>TAP HALO</div>
      </div>

      <aside className={`menu-overlay ${menuOpen ? "open" : ""}`} aria-hidden={!menuOpen}>
        <div className="menu-backdrop" onClick={() => setMenuOpen(false)} />
        <div className="menu-panel">
          <div className="menu-main-links">
            {MENU_ITEMS.map((item) => (
              <button key={item.id} type="button" onClick={() => jumpToSection(item.id)}>
                {item.label}
              </button>
            ))}
          </div>
          <div className="menu-divider" />
          <div className="menu-secondary-links">
            {MENU_LINKS.map((item) => (
              <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </aside>

      <main>
        <section id="main" className="hero-section">
          <div className="hero-copy">
            <h2>
              We live our best lives excelling at <span>design and branding</span>,{" "}
              <span>advertising</span>, <span>web development</span> and everything we touch.
            </h2>
          </div>

          <div className="hero-wordmark">RADIANCE</div>

          <div className="hero-meta-row">
            <div className="hero-meta-block">
              <div>{clockText}</div>
              <div>DRESDEN, GERMANY</div>
            </div>
            <div className="hero-rule" />
            <div className="hero-meta-block">DEVELOPMENT TEAM</div>
            <div className="hero-rule" />
            <div className="hero-meta-block hero-meta-social">
              <a href="https://www.behance.net/Radiancefamily" target="_blank" rel="noreferrer">
                BEHANCE
              </a>
              <a
                href="https://www.instagram.com/designbyradiance/"
                target="_blank"
                rel="noreferrer"
              >
                INSTAGRAM
              </a>
              <a href="https://dprofile.ru/radiance" target="_blank" rel="noreferrer">
                DPROFILE
              </a>
            </div>
          </div>
        </section>

        <section id="meet" className="presentation-section" ref={presentationSectionRef}>
          <div className="presentation-wrapper" ref={presentationWrapperRef}>
            <div className="presentation-slides">
              <article className="presentation-slide greetings-slide" ref={setSlideRef(0)}>
                <img
                  className="greetings-image"
                  src="https://radiance.family/pic/radiance-team.avif"
                  alt="Radiance team"
                />
                <div className="heading-label">GREETINGS</div>
                <h2>MEET WITH OUR OUTSTANDING TEAM</h2>
              </article>

              <article className="presentation-slide about-slide" ref={setSlideRef(1)}>
                <div className="marquee marquee-top">
                  <div className="marquee-track">
                    {[...INDUSTRIES, ...INDUSTRIES].map((item, index) => (
                      <span key={`top-${item}-${index}`}>{item}</span>
                    ))}
                  </div>
                </div>

                <div className="about-content">
                  <h2>RADIANCE TEAM HAS BEEN IN THE GAME FOR 8 STRAIGHT YEARS</h2>
                  <div className="partners-row">
                    {Array.from({ length: 8 }, (_, index) => (
                      <img
                        key={`logo-${index + 1}`}
                        src={`https://radiance.family/pic/logo${String(index + 1).padStart(2, "0")}.webp`}
                        alt=""
                      />
                    ))}
                  </div>
                </div>

                <div className="marquee marquee-bottom">
                  <div className="marquee-track reverse">
                    {[...INDUSTRIES, ...INDUSTRIES].map((item, index) => (
                      <span key={`bottom-${item}-${index}`}>{item}</span>
                    ))}
                  </div>
                </div>
              </article>

              <article id="approach" className="presentation-slide worktype-slide" ref={setSlideRef(2)}>
                <h2>OUR WORK NOT BOUNDED BY BEAUTIFUL WEBSITES, CREATIVE VISUALS AND MOTION DESIGN</h2>
                <div className="floating-chips">
                  {["BRANDING", "ADS", "WEB DEV", "MOTION", "STRATEGY", "3D"].map((chip, index) => (
                    <span
                      key={chip}
                      className="chip"
                      style={{
                        "--x": CHIP_LAYOUT[index].x,
                        "--y": CHIP_LAYOUT[index].y,
                        "--r": CHIP_LAYOUT[index].r,
                      }}
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </article>

              <article className="presentation-slide estimates-slide" ref={setSlideRef(3)}>
                <h2>WE BREAK DOWN THE PROJECT INTO SPRINTS AND EFFICIENTLY ALLOCATE TEAM HOURS</h2>
                <div className="estimate-rail">
                  <div className="estimate-track">
                    {[2, 1, 3, 2, 1, 3].map((card, index) => (
                      <img
                        key={`card-${index}`}
                        src={`https://radiance.family/pic/estimate-card-0${card}.svg`}
                        alt=""
                        className="estimate-card"
                      />
                    ))}
                  </div>
                </div>
              </article>

              <article className="presentation-slide ending-slide" ref={setSlideRef(4)}>
                <h2>AND THIS IS JUST ONLY SMALL PART OF OUR PRESENTATION</h2>
                <a
                  href="https://radiance.family/radiance-preview.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="pdf-button"
                >
                  <span>OPEN FULL PDF VERSION</span>
                  <span className="pdf-arrow">DOWN</span>
                </a>
                <div className="ending-orb" />
              </article>
            </div>
          </div>
        </section>

        <section
          id="works"
          ref={portfolioRef}
          className={`portfolio-block ${isDarkPortfolio ? "portfolio-dark" : ""}`}
        >
          <div className="portfolio-background">
            <div className="heading-label">BEST OF</div>
            <h2>OUR WORKS</h2>
          </div>

          <div className="portfolio-layout">
            <div className="portfolio-side portfolio-tags" ref={portfolioTagsRef}>
              <p>{currentWork.tagA}</p>
              <p>{currentWork.tagB}</p>
            </div>

            <a
              className="portfolio-card"
              href={currentWork.href}
              target="_blank"
              rel="noreferrer"
              ref={portfolioCardRef}
              onMouseMove={handleCardMove}
              onMouseLeave={resetCardTilt}
            >
              <div className="portfolio-frame-sequence" key={currentWork.framePrefix}>
                {getWorkFrames(currentWork.framePrefix).map((frame, index) => (
                  <img
                    key={`${currentWork.framePrefix}-${index}`}
                    src={frame}
                    alt={`${currentWork.titleA} project preview`}
                    style={{ animationDelay: `${index * 1}s` }}
                  />
                ))}
              </div>
              <span className="show-tag">SHOW</span>
            </a>

            <div className="portfolio-side portfolio-name" ref={portfolioNameRef}>
              <div className="title-row">
                <p>{currentWork.titleA}</p>
                <span>{currentWork.year}</span>
              </div>
              <p>{currentWork.titleB}</p>
            </div>
          </div>

          <div className="portfolio-controls">
            <button type="button" onClick={() => stepWork(-1)} aria-label="Previous work">
              PREV
            </button>
            <div>{`${String(activeWork + 1).padStart(2, "0")} / ${String(WORKS.length).padStart(2, "0")}`}</div>
            <button type="button" onClick={() => stepWork(1)} aria-label="Next work">
              NEXT
            </button>
          </div>

          <div className="portfolio-dots">
            {WORKS.map((work, index) => (
              <button
                key={work.framePrefix}
                type="button"
                className={index === activeWork ? "active" : ""}
                onClick={() => setActiveWork(index)}
                aria-label={`View ${work.titleA}`}
              />
            ))}
          </div>
        </section>
      </main>

      <footer id="contacts" className="site-footer">
        <div className="footer-rays" />
        <div className="footer-layout">
          <a
            className="footer-email"
            href="mailto:hello@radiance.family?subject=Let's%20share%20Radiance%20together"
          >
            HELLO@RADIANCE.FAMILY
          </a>

          <div className="footer-socials">
            <a href="https://radiance.family/privacy" target="_blank" rel="noreferrer">
              PRIVACY POLICY
            </a>
            <div className="footer-social-links">
              {FOOTER_LINKS.map((item) => (
                <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-mobile-buttons">
            <a href="mailto:hello@radiance.family?subject=Let's%20share%20Radiance%20together">
              HELLO@RADIANCE.FAMILY
            </a>
            {FOOTER_LINKS.map((item) => (
              <a key={`mobile-${item.label}`} href={item.href} target="_blank" rel="noreferrer">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </footer>

      <audio ref={audioRef} src="https://radiance.family/audio/radiance-gospel.mp3" loop preload="none" />
    </div>
  );
}

export default App;
