import { useEffect, useRef } from "react";
import SectionWrapper from "../../components/layout/SectionWrapper";
import "./experience.css";

const experiences = [
  {
    duration: "Jun 2025 — Present",
    role: "Software Engineer — Full-Stack & Mobile",
    company: "Slayd Tech · Remote",
    description: [
      "Re-architected React Native feed virtualization, Redux Toolkit selector memoization, and request deduplication across iOS and Android, cutting UI re-renders by 30%, redundant API calls by 35%, and production crashes by 20%.",
      "Engineered end-to-end Razorpay checkout and cryptographic one-time claim-token auto-login across React Native, React web, and Django REST APIs, removing guest-checkout authentication friction.",
      "Built a server-driven homepage widget engine and size-matched Complete-the-Set PDP upsell sheets with PostHog and Meta Pixel funnels (+20% PDP load speed), plus a 2-level interactive Experiment Launch voting system across mobile, Django batch APIs, and a live React ops dashboard.",
      "Replaced legacy vision tagging with Gemini LLM + FashionSigLIP vector-similarity product classification and Top-CTR feed ranking; hardened universal deep linking to 95%+ reliability and reduced platform-specific UI regressions by 40%.",
    ],
    links: [
      { label: "slayd.in", url: "https://slayd.in/" },
      {
        label: "iOS App Store",
        url: "https://apps.apple.com/in/app/slayd-trend-shopping-app/id6749233916",
      },
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.slayd.tech&hl=en_IN",
      },
    ],
  },
  {
    duration: "Sep 2024 — May 2025",
    role: "Full-Stack & Backend Engineer",
    company: "Acumensa Technologies · Remote",
    description: [
      "Containerized and deployed multi-service Node.js, NestJS, and Java backends on AWS EC2 and S3 behind NGINX reverse proxies with automated Docker CI/CD pipelines.",
      "Redesigned multi-stage MongoDB aggregation pipelines and compound indexing for campaign analytics APIs in NestJS, cutting report generation latency by 50%.",
      "Engineered Java 17 (Spring Boot) transactional billing and compliance REST APIs on PostgreSQL with JWT RBAC, refactoring shared domain services with Java generics to reduce duplicate code by 60%.",
    ],
  },
  {
    duration: "May 2024 — Sep 2024",
    role: "React Native Engineer",
    company: "Lazy Trunk · Remote",
    description: [
      "Architected low-latency multiplayer room matchmaking, turn timers, and live board synchronization on Firebase Realtime Database with offline-first deck caching in React Native.",
      "Integrated In-App Purchases and Firebase analytics funnels across This or That (10,000+ installs) and Codewords: Online Multiplayer (5,000+ installs), reaching 15,000+ Google Play installs and lifting D7 retention by 25%.",
    ],
    links: [
      {
        label: "This or That (Play Store)",
        url: "https://play.google.com/store/apps/details?id=com.lazytrunk.thisorthat",
      },
      {
        label: "Codewords (Play Store)",
        url: "https://play.google.com/store/apps/details?id=com.lazytrunk.codenames.secretagent.codewords",
      },
    ],
  },
  {
    duration: "Mar 2026 · Anthropic | 2022 — 2026 · SVVV Indore",
    role: "Verified Certifications & Education",
    company:
      "Anthropic · Shri Vaishnav Vidyapeeth Vishwavidyalaya (SVVV), Indore",
    description: [
      "Claude Code in Action — Anthropic (Issued Mar 2026 · Credential ID qt5kzngojiw3).",
      "Claude 101 — Anthropic (Issued Mar 2026 · Credential ID o7zntg6cbciq).",
      "B.Tech in Computer Science — Shri Vaishnav Vidyapeeth Vishwavidyalaya (SVVV), Indore (2022–2026 · CGPA: 7.6/10).",
    ],
    links: [
      {
        label: "Verify: Claude Code in Action",
        url: "https://verify.skilljar.com/c/qt5kzngojiw3",
      },
      {
        label: "Verify: Claude 101",
        url: "https://verify.skilljar.com/c/o7zntg6cbciq",
      },
    ],
  },
];

const TimelineItem = ({ exp, index }) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top <= window.innerHeight * 0.95) return;

    el.dataset.reveal = "hidden";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          delete el.dataset.reveal;
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(el);
    return () => {
      delete el.dataset.reveal;
      observer.disconnect();
    };
  }, []);

  return (
    <article
      className="exp-item"
      ref={ref}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="exp-marker" aria-hidden="true">
        <div className="exp-square" />
        <div className="exp-line" />
      </div>

      <div className="exp-content">
        <time className="exp-duration">{exp.duration}</time>
        <h3 className="exp-role">{exp.role}</h3>
        <h4 className="exp-company">{exp.company}</h4>
        <ul className="exp-description">
          {exp.description.map((point, idx) => (
            <li key={idx}>{point}</li>
          ))}
        </ul>
        {exp.links && exp.links.length > 0 && (
          <div
            className="project-links"
            style={{ marginTop: "var(--space-3)" }}
          >
            {exp.links.map((lnk) => (
              <a
                key={lnk.label}
                href={lnk.url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                {lnk.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

const Experience = () => {
  return (
    <SectionWrapper id="experience" className="exp-section">
      <div className="exp-header">
        <span className="exp-label">Career &amp; Verified Credentials</span>
        <h2 className="exp-title">Experience</h2>
      </div>

      <div className="exp-timeline">
        {experiences.map((exp, i) => (
          <TimelineItem
            key={`${exp.company}-${exp.role}`}
            exp={exp}
            index={i}
          />
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Experience;
