import { useEffect, useRef } from "react";
import SectionWrapper from "../../components/layout/SectionWrapper";
import "./experience.css";

const experiences = [
  {
    duration: "Jun 2025 — Present",
    role: "Software Engineer — Full-Stack & Mobile",
    company: "Slayd Tech · Remote",
    description: [
      "Improved React Native speed and stability across iOS and Android — 30% smoother feeds, 35% fewer server calls, 20% fewer crashes, and 40% fewer UI bugs.",
      "Built Razorpay checkout, instant guest login, Gemini AI product search, and 20% faster product pages across React Native, React, and Django.",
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
      "Deployed Node.js, NestJS, and Java backend services on AWS (EC2 & S3) using Docker and automated CI/CD pipelines.",
      "Cut MongoDB analytics latency by 50% in NestJS and reduced duplicate Java Spring Boot + PostgreSQL code by 60%.",
    ],
  },
  {
    duration: "May 2024 — Sep 2024",
    role: "React Native Engineer",
    company: "Lazy Trunk · Remote",
    description: [
      "Built real-time Firebase multiplayer sync, offline gameplay caching, and In-App Purchases for This or That and Codewords — reaching 15,000+ Google Play installs and +25% 7-day player retention.",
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
    duration: "2022 — 2026",
    role: "Verified Certifications & Education",
    company: "Anthropic · SVVV, Indore",
    description: [
      "Anthropic Certifications (Mar 2026): Claude Code in Action and Claude 101.",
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

    const handleTransitionEnd = (e) => {
      if (e.target !== el) return;
      el.style.transitionDelay = "";
      el.removeEventListener("transitionend", handleTransitionEnd);
    };

    el.style.transitionDelay = `${index * 80}ms`;
    el.dataset.reveal = "hidden";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          delete el.dataset.reveal;
          el.addEventListener("transitionend", handleTransitionEnd);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(el);
    return () => {
      delete el.dataset.reveal;
      el.style.transitionDelay = "";
      el.removeEventListener("transitionend", handleTransitionEnd);
      observer.disconnect();
    };
  }, [index]);

  return (
    <article className="exp-item" ref={ref}>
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
