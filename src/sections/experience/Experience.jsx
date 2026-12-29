import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import SectionWrapper from "../../components/layout/SectionWrapper";
import "./experience.css";

const experiences = [
  {
    duration: "Jun 2025 — Present",
    role: "Software Engineer — Full-Stack & Mobile",
    company: "Slayd Tech · Remote",
    description: [
      "Cut React Native feed re-renders by 30%, redundant API calls by 35%, and production crashes by 20% across iOS and Android.",
      "Built end-to-end Razorpay checkout and one-time claim-token guest auto-login across React Native, React web, and Django REST.",
      "Shipped Gemini LLM + FashionSigLIP vector product classification, Top-CTR feed ranking, and server-driven PDP upsell flows with PostHog & Meta Pixel analytics.",
    ],
    links: [
      { label: "slayd.in", url: "https://slayd.in/" },
      {
        label: "iOS App Store",
        url: "https://apps.apple.com/in/app/slayd-app/id6749233916",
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
      "Deployed containerized Node.js/NestJS and Java services on AWS EC2 & S3 behind NGINX with automated Docker CI/CD pipelines.",
      "Redesigned MongoDB aggregation pipelines to cut campaign analytics latency by 50%, and refactored Java 17 Spring Boot + PostgreSQL APIs to reduce duplicate domain logic by 60%.",
    ],
  },
  {
    duration: "May 2024 — Sep 2024",
    role: "React Native Engineer",
    company: "Lazy Trunk · Remote",
    description: [
      "Engineered real-time Firebase multiplayer state sync, offline caching, and In-App Purchases for two published titles ('This or That' & 'Codewords'), reaching 15,000+ Google Play installs.",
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
    duration: "Mar 2026 · Verified Credentials",
    role: "Claude Code in Action & Claude 101",
    company: "Anthropic",
    description: [
      "Verified production AI-assisted engineering certifications issued by Anthropic.",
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
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("exp-item--visible");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("exp-item--visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="exp-item"
      ref={ref}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="exp-marker">
        <div className="exp-square" />
        <div className="exp-line" />
      </div>

      <div className="exp-content">
        <span className="exp-duration">{exp.duration}</span>
        <h3 className="exp-role">{exp.role}</h3>
        <h4 className="exp-company">{exp.company}</h4>
        <ul className="exp-description">
          {exp.description.map((point, idx) => (
            <li key={idx}>{point}</li>
          ))}
        </ul>
        {exp.links && exp.links.length > 0 && (
          <div className="project-links" style={{ marginTop: "var(--space-3)" }}>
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
    </div>
  );
};

TimelineItem.propTypes = {
  exp: PropTypes.shape({
    duration: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
    company: PropTypes.string.isRequired,
    description: PropTypes.arrayOf(PropTypes.string).isRequired,
    links: PropTypes.arrayOf(
      PropTypes.shape({
        label: PropTypes.string.isRequired,
        url: PropTypes.string.isRequired,
      })
    ),
  }).isRequired,
  index: PropTypes.number.isRequired,
};

const Experience = () => {
  return (
    <SectionWrapper id="experience" className="exp-section">
      <div className="exp-header">
        <span className="exp-label">Career &amp; Credentials</span>
        <h2 className="exp-title">Experience</h2>
      </div>

      <div className="exp-timeline">
        {experiences.map((exp, i) => (
          <TimelineItem key={`${exp.company}-${exp.role}`} exp={exp} index={i} />
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Experience;
