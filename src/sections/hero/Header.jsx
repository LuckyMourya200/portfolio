import { track } from "@vercel/analytics/react";
import SocialMediaIcons from "../../components/common/SocialMediaIcons";
import SectionWrapper from "../../components/layout/SectionWrapper";
import "./Home.css";

const ReactAtomIcon = ({ color }) => (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    fill="none"
    aria-hidden="true"
    className="hero-stack-icon"
  >
    <circle cx="12" cy="12" r="2.1" fill={color} />
    <ellipse
      cx="12"
      cy="12"
      rx="10"
      ry="4.2"
      stroke={color}
      strokeWidth="1.6"
    />
    <ellipse
      cx="12"
      cy="12"
      rx="10"
      ry="4.2"
      stroke={color}
      strokeWidth="1.6"
      transform="rotate(60 12 12)"
    />
    <ellipse
      cx="12"
      cy="12"
      rx="10"
      ry="4.2"
      stroke={color}
      strokeWidth="1.6"
      transform="rotate(120 12 12)"
    />
  </svg>
);

const CORE_STACK = [
  {
    name: "React Native",
    icon: <ReactAtomIcon color="#087EA4" />,
  },
  {
    name: "React",
    icon: <ReactAtomIcon color="#149ECA" />,
  },
  {
    name: "Next.js",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="none"
        aria-hidden="true"
        className="hero-stack-icon"
      >
        <circle cx="12" cy="12" r="11" fill="#111111" />
        <path
          d="M8.5 16.5V8L16.5 18.2M15.5 8V13.2"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "Python",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="none"
        aria-hidden="true"
        className="hero-stack-icon"
      >
        <path
          d="M11.9 2.5c-4.7 0-4.4 2-4.4 2v2.1h4.5v.7H5.7s-3-.3-3 4.4c0 4.8 2.6 4.6 2.6 4.6h1.6v-2.2s-.1-2.6 2.6-2.6h4.4s2.5 0 2.5-2.4V5s.4-2.5-4.5-2.5Zm-2.5 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
          fill="#3776AB"
        />
        <path
          d="M12.1 21.5c4.7 0 4.4-2 4.4-2v-2.1H12v-.7h6.3s3 .3 3-4.4c0-4.8-2.6-4.6-2.6-4.6h-1.6v2.2s.1 2.6-2.6 2.6h-4.4s-2.5 0-2.5 2.4V19s-.4 2.5 4.5 2.5Zm2.5-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
          fill="#FFD43B"
        />
      </svg>
    ),
  },
  {
    name: "Node.js",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="none"
        aria-hidden="true"
        className="hero-stack-icon"
      >
        <path d="M12 2 20.5 7v10L12 22 3.5 17V7L12 2Z" fill="#5FA04E" />
        <path
          d="M12 6.8 16.5 9.4v5.2L12 17.2l-4.5-2.6V9.4L12 6.8Z"
          fill="#FFFFFF"
          fillOpacity="0.25"
        />
        <path
          d="M10.2 14.4V9.6l3.8 4.8V9.6"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "Django",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="none"
        aria-hidden="true"
        className="hero-stack-icon"
      >
        <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#092E20" />
        <text
          x="12"
          y="16"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="10.5"
          fontWeight="700"
          fontFamily="system-ui, sans-serif"
        >
          dj
        </text>
      </svg>
    ),
  },
  {
    name: "PostgreSQL",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="none"
        aria-hidden="true"
        className="hero-stack-icon"
      >
        <ellipse cx="12" cy="6.2" rx="7.5" ry="3.2" fill="#336791" />
        <path
          d="M4.5 6.2v11.6c0 1.8 3.4 3.2 7.5 3.2s7.5-1.4 7.5-3.2V6.2"
          fill="#336791"
          fillOpacity="0.18"
          stroke="#336791"
          strokeWidth="1.6"
        />
        <path
          d="M4.5 12c0 1.8 3.4 3.2 7.5 3.2s7.5-1.4 7.5-3.2"
          stroke="#336791"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    name: "AWS",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="none"
        aria-hidden="true"
        className="hero-stack-icon"
      >
        <text
          x="12"
          y="12.5"
          textAnchor="middle"
          fill="#232F3E"
          fontSize="8.5"
          fontWeight="800"
          fontFamily="system-ui, sans-serif"
        >
          aws
        </text>
        <path
          d="M4.5 15.8c4.4 3 10.6 3 15 0"
          stroke="#FF9900"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M17.2 14.9 20 15.5 18.8 18.2"
          stroke="#FF9900"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const Header = () => {
  const handleScrollTo = (e, sectionId) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      element.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
      window.history.replaceState(null, "", `#${sectionId}`);
    }
  };

  return (
    <SectionWrapper id="home" className="hero-section">
      <div className="hero-top-bar">
        <a
          id="hero-link-resume"
          href="/Lucky_Mourya_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("Downloaded Resume")}
          className="hero-resume-link"
        >
          Resume / CV
        </a>
      </div>

      <div className="hero-centered">
        <h1 className="hero-title">Lucky Mourya</h1>
        <h2 className="hero-subtitle">
          Full-Stack &amp; Mobile Software Engineer
        </h2>

        <p className="hero-description">
          I build and ship production mobile apps and web platforms end-to-end
          using React Native, React, Next.js, Python, and Node.js — from first
          build to App Store and Google Play release.
        </p>

        <div className="hero-actions">
          <a
            id="header-btn-projects"
            href="#projects"
            onClick={(e) => handleScrollTo(e, "projects")}
            className="hero-btn-primary"
          >
            View Projects
            <span className="hero-btn-arrow" aria-hidden="true">
              →
            </span>
          </a>
          <a
            id="header-btn-contact"
            href="#contact-me"
            onClick={(e) => handleScrollTo(e, "contact-me")}
            className="hero-btn-secondary"
          >
            Contact Me
          </a>
        </div>

        <div className="hero-socials">
          <SocialMediaIcons idPrefix="social-header" />
        </div>

        <ul className="hero-stack" aria-label="Core technologies">
          {CORE_STACK.map((tech) => (
            <li key={tech.name} className="hero-stack-pill">
              {tech.icon}
              <span>{tech.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </SectionWrapper>
  );
};

export default Header;
