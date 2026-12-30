import { useEffect, useRef } from "react";
import { Analytics, track } from "@vercel/analytics/react";
import oaysisImg from "./assets/projects/oaysis.webp";
import slaydImg from "./assets/projects/slayd.webp";
import poppygridImg from "./assets/projects/poppygrid.webp";
import thisOrThatImg from "./assets/projects/this-or-that.webp";
import codewordsImg from "./assets/projects/codewords.webp";

const EMAIL = "luckymourya634@gmail.com";
const CALENDLY_URL = "https://calendly.com/luckymourya9000/30min";
const RESUME_URL = "/Lucky_Mourya_Resume.pdf";
const WHATSAPP_URL = `https://wa.me/919165309608?text=${encodeURIComponent(
  "Hi Lucky! I saw your portfolio...",
)}`;

function useReveal(index) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top <= window.innerHeight) return;

    const delayMs = index * 80;
    let fallbackTimer = null;

    const clearDelay = () => {
      el.style.transitionDelay = "";
      el.removeEventListener("transitionend", handleEnd);
      el.removeEventListener("transitioncancel", handleEnd);
      if (fallbackTimer !== null) {
        window.clearTimeout(fallbackTimer);
        fallbackTimer = null;
      }
    };

    const handleEnd = (e) => {
      if (e.target !== el) return;
      clearDelay();
    };

    el.style.transitionDelay = `${delayMs}ms`;
    el.dataset.reveal = "hidden";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          delete el.dataset.reveal;
          el.addEventListener("transitionend", handleEnd);
          el.addEventListener("transitioncancel", handleEnd);
          fallbackTimer = window.setTimeout(clearDelay, delayMs + 500);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(el);
    return () => {
      delete el.dataset.reveal;
      clearDelay();
      observer.disconnect();
    };
  }, [index]);

  return ref;
}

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
  { name: "React Native", icon: <ReactAtomIcon color="#087EA4" /> },
  { name: "React", icon: <ReactAtomIcon color="#149ECA" /> },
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

const SOCIAL_ICONS = [
  {
    id: "linkedin",
    url: "https://www.linkedin.com/in/lucky-mourya-968b6126b/",
    alt: "LinkedIn",
    svg: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 50 50"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M41,4H9C6.24,4,4,6.24,4,9v32c0,2.76,2.24,5,5,5h32c2.76,0,5-2.24,5-5V9C46,6.24,43.76,4,41,4z M17,20v19h-6V20H17z M11,14.47c0-1.4,1.2-2.47,3-2.47s2.93,1.07,3,2.47c0,1.4-1.12,2.53-3,2.53C12.2,17,11,15.87,11,14.47z M39,39h-6c0,0,0-9.26,0-10 c0-2-1-4-3.5-4.04h-0.08C27,24.96,26,27.02,26,29c0,0.91,0,10,0,10h-6V20h6v2.56c0,0,1.93-2.56,5.81-2.56 c3.97,0,7.19,2.73,7.19,8.26V39z"></path>
      </svg>
    ),
  },
  {
    id: "upwork",
    url: "https://www.upwork.com/freelancers/~010bd78117629f4623",
    alt: "Upwork",
    svg: (
      <svg
        fill="currentColor"
        viewBox="0 0 32 32"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M24.75 17.542c-1.469 0-2.849-0.62-4.099-1.635l0.302-1.432 0.010-0.057c0.276-1.521 1.13-4.078 3.786-4.078 1.99 0 3.604 1.615 3.604 3.604 0 1.984-1.615 3.599-3.604 3.599zM24.75 6.693c-3.385 0-6.016 2.198-7.083 5.818-1.625-2.443-2.865-5.38-3.583-7.854h-3.646v9.484c-0.005 1.875-1.521 3.391-3.396 3.396-1.875-0.005-3.391-1.526-3.396-3.396v-9.484h-3.646v9.484c0 3.885 3.161 7.068 7.042 7.068 3.885 0 7.042-3.182 7.042-7.068v-1.589c0.708 1.474 1.578 2.974 2.635 4.297l-2.234 10.495h3.729l1.62-7.615c1.417 0.906 3.047 1.479 4.917 1.479 4 0 7.25-3.271 7.25-7.266 0-4-3.25-7.25-7.25-7.25z"></path>
      </svg>
    ),
  },
  {
    id: "github",
    url: "https://github.com/DEveL0perLuckY",
    alt: "GitHub",
    svg: (
      <svg
        fill="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M12 1A10.89 10.89 0 0 0 1 11.77 10.79 10.79 0 0 0 8.52 22c.55.1.75-.23.75-.52v-1.83c-3.06.65-3.71-1.44-3.71-1.44a2.86 2.86 0 0 0-1.22-1.58c-1-.66.08-.65.08-.65a2.31 2.31 0 0 1 1.68 1.11 2.37 2.37 0 0 0 3.2.89 2.33 2.33 0 0 1 .7-1.44c-2.44-.27-5-1.19-5-5.32a4.15 4.15 0 0 1 1.11-2.91 3.78 3.78 0 0 1 .11-2.84s.93-.29 3 1.1a10.68 10.68 0 0 1 5.5 0c2.1-1.39 3-1.1 3-1.1a3.78 3.78 0 0 1 .11 2.84A4.15 4.15 0 0 1 19 11.2c0 4.14-2.58 5.05-5 5.32a2.5 2.5 0 0 1 .75 2v2.95c0 .35.2.63.75.52A10.8 10.8 0 0 0 23 11.77 10.89 10.89 0 0 0 12 1"></path>
      </svg>
    ),
  },
  {
    id: "twitter",
    url: "https://x.com/LuckyMoury93731",
    alt: "X (Twitter)",
    svg: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 30 30"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M26.37,26l-8.795-12.822l0.015,0.012L25.52,4h-2.65l-6.46,7.48L11.28,4H4.33l8.211,11.971L12.54,15.97L3.88,26h2.65 l7.182-8.322L19.42,26H26.37z M10.23,6l12.34,18h-2.1L8.12,6H10.23z"></path>
      </svg>
    ),
  },
];

const PROJECTS = [
  {
    title: "Slayd",
    image: slaydImg,
    width: 400,
    height: 400,
    alt: "Slayd full-stack fashion commerce platform shipped across React Native iOS, Android, and React web by Lucky Mourya",
    links: [
      { label: "Web App", url: "https://slayd.in/" },
      {
        label: "iOS App Store",
        url: "https://apps.apple.com/in/app/slayd-trend-shopping-app/id6749233916",
      },
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.slayd.tech&hl=en_IN",
      },
    ],
    description:
      "Fashion shopping app and website live on iOS, Android, and the web (React Native, React & Django).",
    points: [
      "Improved app speed and stability — 30% smoother feeds, 35% fewer server calls, and 20% fewer crashes",
      "Built end-to-end Razorpay checkout, instant guest login, and Gemini AI product search",
      "Made product pages 20% faster with reliable app deep links (95%+ success)",
    ],
    category: "Commerce & Social",
  },
  {
    title: "Oaysis",
    image: oaysisImg,
    width: 512,
    height: 512,
    alt: "Oaysis consumer social platform featuring the rescued React Native Stories camera, filter, and upload module",
    links: [
      { label: "Website", url: "https://www.oaysis.com/" },
      {
        label: "Upwork Verified (5.0/5)",
        url: "https://www.upwork.com/freelancers/~010bd78117629f4623?p=2023040514272751616",
      },
    ],
    description:
      "US social app — stepped in to rescue and launch a full-screen Stories feature (React Native).",
    points: [
      "Built camera capture, live filters, touch editing, and reliable cloud uploads",
      "Delivered a stalled launch where earlier contractors failed, earning a 5.0/5 verified client rating",
    ],
    category: "Commerce & Social",
  },
  {
    title: "PoppyGrid & PoppyGrid Business",
    image: poppygridImg,
    width: 400,
    height: 400,
    alt: "PoppyGrid and PoppyGrid Business paired Android consumer and merchant apps built in React Native and Expo",
    links: [
      {
        label: "Consumer App (Play Store)",
        url: "https://play.google.com/store/apps/details?id=com.tocoroyo.poppygrid.prod",
      },
      {
        label: "Business App (Play Store)",
        url: "https://play.google.com/store/apps/details?id=com.tocoroyo.poppygrid.biz",
      },
    ],
    description:
      "Paired customer and merchant Android apps for live chat and business workflows (React Native & Expo).",
    points: [
      "Built real-time chat with fast image compression and multi-photo uploads across both apps",
      "Set up user login (OAuth & Firebase), push notifications, and Google Play launches",
    ],
    category: "Commerce & Social",
  },
  {
    title: "This or That",
    image: thisOrThatImg,
    width: 480,
    height: 480,
    alt: "This or That social party mobile game on Google Play with 10,000+ installs built with React Native and Firebase",
    links: [
      {
        label: "Google Play (10K+)",
        url: "https://play.google.com/store/apps/details?id=com.lazytrunk.thisorthat",
      },
    ],
    description:
      "Social party mobile game live on Google Play (React Native & Firebase).",
    points: [
      "Built offline-ready gameplay with background cloud sync and In-App Purchases",
      "Reached 10,000+ organic installs with 25% higher 7-day player retention",
    ],
    category: "Multiplayer Games",
  },
  {
    title: "Codewords: Online Multiplayer",
    image: codewordsImg,
    width: 480,
    height: 480,
    alt: "Codewords Online Multiplayer word-deduction Android game synced with Firebase Realtime Database and 5,000+ installs",
    links: [
      {
        label: "Google Play (5K+)",
        url: "https://play.google.com/store/apps/details?id=com.lazytrunk.codenames.secretagent.codewords",
      },
    ],
    description:
      "Real-time multiplayer word game live on Google Play (React Native & Firebase).",
    points: [
      "Built live game rooms, synced turn timers, and instant multiplayer board updates",
      "Shipped on Google Play with 5,000+ installs and smooth real-time matches",
    ],
    category: "Multiplayer Games",
  },
];

const EXPERIENCES = [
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

const SERVICES = [
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="service-card-icon"
        aria-hidden="true"
      >
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
        <line x1="12" y1="18" x2="12.01" y2="18"></line>
      </svg>
    ),
    title: "Mobile Apps (React Native & Expo)",
    description:
      "Consumer and business apps for iOS and Android — smooth UI, push alerts, in-app purchases, and full store publishing.",
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="service-card-icon"
        aria-hidden="true"
      >
        <polyline points="16 18 22 12 16 6"></polyline>
        <polyline points="8 6 2 12 8 18"></polyline>
        <line x1="14" y1="4" x2="10" y2="20"></line>
      </svg>
    ),
    title: "Web Development (React & Next.js)",
    description:
      "Clean, fast customer websites, e-commerce storefronts, and operations dashboards built with TypeScript.",
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="service-card-icon"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
        <line x1="6" y1="6" x2="6.01" y2="6"></line>
        <line x1="6" y1="18" x2="6.01" y2="18"></line>
      </svg>
    ),
    title: "Backend & Databases (Python, Node, Java)",
    description:
      "APIs, user authentication, Razorpay payments, and fast PostgreSQL & MongoDB databases built for real traffic.",
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="service-card-icon"
        aria-hidden="true"
      >
        <path d="M18 10h-.01c.01-.16.01-.32.01-.48A5.5 5.5 0 0 0 12.5 4a5.52 5.52 0 0 0-5.11 3.5C4.45 8 2 10.45 2 13.5A5.5 5.5 0 0 0 7.5 19h10a4.5 4.5 0 0 0 4.5-4.5 4.5 4.5 0 0 0-4-4.5z"></path>
      </svg>
    ),
    title: "Cloud & AI (AWS, Docker & LLMs)",
    description:
      "Reliable cloud setup, automated releases, and AI-powered search and automation features.",
  },
];

const FOOTER_LINKS = ["Home", "Projects", "Experience", "About", "Contact me"];

const SectionWrapper = ({ children, id, className = "" }) => (
  <section id={id} className={`section-wrapper ${className}`}>
    <div className="section-content">{children}</div>
  </section>
);

const SectionDivider = () => (
  <div
    aria-hidden="true"
    style={{
      height: "1px",
      width: "100%",
      background: "var(--border-subtle)",
      margin: "0 auto",
    }}
  />
);

const SocialMediaIcons = ({ style, idPrefix = "social" }) => (
  <div className="social-icons" style={style}>
    {SOCIAL_ICONS.map((icon) => (
      <a
        key={icon.id}
        id={`${idPrefix}-${icon.id}`}
        href={icon.url}
        target="_blank"
        rel="me noopener noreferrer"
        className="social-icon"
        aria-label={icon.alt}
      >
        {icon.svg}
      </a>
    ))}
  </div>
);

const TimelineItem = ({ exp, index }) => {
  const ref = useReveal(index);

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

const ServiceCard = ({ icon, title, description, index }) => {
  const cardRef = useReveal(index);

  return (
    <article className="service-card" ref={cardRef}>
      <div className="service-card-icon-wrap">{icon}</div>
      <h3 className="service-card-title">{title}</h3>
      <p className="service-card-desc">{description}</p>
    </article>
  );
};

function App() {
  return (
    <div style={{ backgroundColor: "var(--bg-primary)" }}>
      <main>
        <SectionWrapper id="home" className="hero-section">
          <div className="hero-top-bar">
            <a
              id="hero-link-resume"
              href={RESUME_URL}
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
              I build and ship production mobile apps and web platforms
              end-to-end using React Native, React, Next.js, Python, and Node.js
              — from first build to App Store and Google Play release.
            </p>

            <div className="hero-actions">
              <a
                id="header-btn-projects"
                href="#projects"
                className="hero-btn-primary"
              >
                View Projects
              </a>
              <a
                id="header-btn-contact"
                href="#contact-me"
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

        <SectionDivider />

        <SectionWrapper id="projects" className="projects-section">
          <div className="section-header">
            <h2 className="section-title">Live Shipped Work</h2>
            <p className="section-subtitle">
              Five production apps currently live on the App Store, Google Play,
              and the web.
            </p>
          </div>

          <div className="metrics-grid">
            <div className="metric-card">
              <div className="metric-value">2.5+</div>
              <div className="metric-label">Years Experience</div>
            </div>
            <div className="metric-card">
              <div className="metric-value">15,000+</div>
              <div className="metric-label">Play Store Installs</div>
            </div>
            <div className="metric-card">
              <div className="metric-value">5.0 / 5</div>
              <div className="metric-label">Verified Client Rating</div>
            </div>
          </div>

          <div className="projects-grid">
            {PROJECTS.map((project) => (
              <article key={project.title} className="project-card">
                <div className="card-media">
                  <img
                    src={project.image}
                    alt={project.alt}
                    className="project-image"
                    width={project.width}
                    height={project.height}
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="card-content">
                  <span className="project-category">{project.category}</span>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  {project.points && project.points.length > 0 && (
                    <ul className="project-points">
                      {project.points.map((point, pointIndex) => (
                        <li key={pointIndex}>{point}</li>
                      ))}
                    </ul>
                  )}

                  {project.links && project.links.length > 0 && (
                    <div className="project-links">
                      {project.links.map((item) => (
                        <a
                          key={item.label}
                          id={`project-link-${project.title.toLowerCase().replace(/[^a-z0-9]/g, "-")}-${item.label.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            track("Viewed Project", { project: project.title })
                          }
                          className="project-link"
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </SectionWrapper>

        <SectionDivider />

        <SectionWrapper id="experience" className="exp-section">
          <div className="exp-header">
            <span className="exp-label">Career &amp; Verified Credentials</span>
            <h2 className="exp-title">Experience</h2>
          </div>

          <div className="exp-timeline">
            {EXPERIENCES.map((exp, i) => (
              <TimelineItem
                key={`${exp.company}-${exp.role}`}
                exp={exp}
                index={i}
              />
            ))}
          </div>
        </SectionWrapper>

        <SectionDivider />

        <SectionWrapper id="about" className="about-section">
          <div className="about-content-wrapper">
            <div className="about-text-col">
              <span className="about-label">What I Ship</span>
              <h2 className="about-title">Skills &amp; Focus</h2>
              <p className="about-description">
                I handle mobile apps, websites, and backend systems end-to-end —
                helping teams ship faster without splitting work across multiple
                handoffs.
              </p>
            </div>

            <div className="about-cards-grid">
              {SERVICES.map((service, i) => (
                <ServiceCard key={service.title} index={i} {...service} />
              ))}
            </div>
          </div>
        </SectionWrapper>

        <SectionDivider />

        <SectionWrapper id="contact-me" className="contact-section">
          <h2 className="contact-title">Let&apos;s Build Together</h2>
          <p className="contact-description">
            Seeking opportunities to build mobile applications and full-stack
            systems.
          </p>
          <a
            id="contact-btn-schedule"
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("Clicked Calendly")}
            className="schedule-button"
          >
            Schedule a Meeting
          </a>
          <div className="contact-direct-links">
            <a
              id="contact-link-email"
              href={`mailto:${EMAIL}`}
              onClick={() => track("Contacted via Email")}
              className="contact-direct-link"
            >
              {EMAIL}
            </a>
            <a
              id="contact-link-whatsapp"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("Contacted via WhatsApp")}
              className="contact-direct-link"
            >
              WhatsApp (+91 9165309608)
            </a>
            <a
              id="contact-link-resume"
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("Downloaded Resume")}
              className="contact-direct-link"
            >
              Download Resume (PDF)
            </a>
          </div>
        </SectionWrapper>
      </main>

      <footer className="footer-root">
        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-brand">
              <span className="footer-name">Lucky Mourya</span>
              <p className="footer-tagline">
                Shipping mobile and web products, end to end.
              </p>
            </div>

            <div className="footer-col">
              <h2 className="footer-col-heading">Quick Links</h2>
              <nav aria-label="Footer navigation">
                <ul className="footer-nav">
                  {FOOTER_LINKS.map((l) => {
                    const sectionId = l.toLowerCase().replace(/\s+/g, "-");
                    return (
                      <li key={l}>
                        <a
                          href={`#${sectionId}`}
                          id={`footer-link-${sectionId}`}
                          className="footer-nav-link"
                        >
                          {l}
                        </a>
                      </li>
                    );
                  })}
                  <li>
                    <a
                      href={RESUME_URL}
                      id="footer-link-resume"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-nav-link"
                      onClick={() => track("Downloaded Resume")}
                    >
                      Resume (PDF)
                    </a>
                  </li>
                  <li>
                    <a
                      href="/llms.txt"
                      id="footer-link-llms"
                      className="footer-nav-link"
                    >
                      llms.txt
                    </a>
                  </li>
                </ul>
              </nav>
            </div>

            <div className="footer-col">
              <h2 className="footer-col-heading">Connect</h2>
              <SocialMediaIcons idPrefix="social-footer" />
              <a
                id="footer-email-link"
                href={`mailto:${EMAIL}`}
                onClick={() => track("Contacted via Email")}
                className="footer-email"
              >
                {EMAIL}
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <span className="footer-copy" suppressHydrationWarning>
              © {new Date().getFullYear()} Lucky Mourya. All rights reserved.
            </span>
            <span className="footer-made">Built with ♥ &amp; React</span>
          </div>
        </div>
      </footer>

      <div className="whatsapp-button">
        <a
          id="whatsapp-floating-btn"
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          onClick={() => track("Contacted via WhatsApp")}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="50"
            height="50"
            viewBox="0 0 48 48"
            aria-hidden="true"
          >
            <path
              fill="#fff"
              d="M4.868,43.303l2.694-9.835C5.9,30.59,5.026,27.324,5.027,23.979C5.032,13.514,13.548,5,24.014,5c5.079,0.002,9.845,1.979,13.43,5.566c3.584,3.588,5.558,8.356,5.556,13.428c-0.004,10.465-8.522,18.98-18.986,18.98c-0.001,0,0,0,0,0h-0.008c-3.177-0.001-6.3-0.798-9.073-2.311L4.868,43.303z"
            ></path>
            <path
              fill="#fff"
              d="M4.868,43.803c-0.132,0-0.26-0.052-0.355-0.148c-0.125-0.127-0.174-0.312-0.127-0.483l2.639-9.636c-1.636-2.906-2.499-6.206-2.497-9.556C4.532,13.238,13.273,4.5,24.014,4.5c5.21,0.002,10.105,2.031,13.784,5.713c3.679,3.683,5.704,8.577,5.702,13.781c-0.004,10.741-8.746,19.48-19.486,19.48c-3.189-0.001-6.344-0.788-9.144-2.277l-9.875,2.589C4.953,43.798,4.911,43.803,4.868,43.803z"
            ></path>
            <path
              fill="#cfd8dc"
              d="M24.014,5c5.079,0.002,9.845,1.979,13.43,5.566c3.584,3.588,5.558,8.356,5.556,13.428c-0.004,10.465-8.522,18.98-18.986,18.98h-0.008c-3.177-0.001-6.3-0.798-9.073-2.311L4.868,43.303l2.694-9.835C5.9,30.59,5.026,27.324,5.027,23.979C5.032,13.514,13.548,5,24.014,5 M24.014,42.974C24.014,42.974,24.014,42.974,24.014,42.974C24.014,42.974,24.014,42.974,24.014,42.974 M24.014,42.974C24.014,42.974,24.014,42.974,24.014,42.974C24.014,42.974,24.014,42.974,24.014,42.974 M24.014,4C24.014,4,24.014,4,24.014,4C12.998,4,4.032,12.962,4.027,23.979c-0.001,3.367,0.849,6.685,2.461,9.622l-2.585,9.439c-0.094,0.345,0.002,0.713,0.254,0.967c0.19,0.192,0.447,0.297,0.711,0.297c0.085,0,0.17-0.011,0.254-0.033l9.687-2.54c2.828,1.468,5.998,2.243,9.197,2.244c11.024,0,19.99-8.963,19.995-19.98c0.002-5.339-2.075-10.359-5.848-14.135C34.378,6.083,29.357,4.002,24.014,4L24.014,4z"
            ></path>
            <path
              fill="#40c351"
              d="M35.176,12.832c-2.98-2.982-6.941-4.625-11.157-4.626c-8.704,0-15.783,7.076-15.787,15.774c-0.001,2.981,0.833,5.883,2.413,8.396l0.376,0.597l-1.595,5.821l5.973-1.566l0.577,0.342c2.422,1.438,5.2,2.198,8.032,2.199h0.006c8.698,0,15.777-7.077,15.78-15.776C39.795,19.778,38.156,15.814,35.176,12.832z"
            ></path>
            <path
              fill="#fff"
              fillRule="evenodd"
              d="M19.268,16.045c-0.355-0.79-0.729-0.806-1.068-0.82c-0.277-0.012-0.593-0.011-0.909-0.011c-0.316,0-0.83,0.119-1.265,0.594c-0.435,0.475-1.661,1.622-1.661,3.956c0,2.334,1.7,4.59,1.937,4.906c0.237,0.316,3.282,5.259,8.104,7.161c4.007,1.58,4.823,1.266,5.693,1.187c0.87-0.079,2.807-1.147,3.202-2.255c0.395-1.108,0.395-2.057,0.277-2.255c-0.119-0.198-0.435-0.316-0.909-0.554s-2.807-1.385-3.242-1.543c-0.435-0.158-0.751-0.237-1.068,0.238c-0.316,0.474-1.225,1.543-1.502,1.859c-0.277,0.317-0.554,0.357-1.028,0.119c-0.474-0.238-2.002-0.738-3.815-2.354c-1.41-1.257-2.362-2.81-2.639-3.285c-0.277-0.474-0.03-0.731,0.208-0.968c0.213-0.213,0.474-0.554,0.712-0.831c0.237-0.277,0.316-0.475,0.474-0.791c0.158-0.317,0.079-0.594-0.04-0.831C20.612,19.329,19.69,16.983,19.268,16.045z"
              clipRule="evenodd"
            ></path>
          </svg>
        </a>
      </div>

      <Analytics />
    </div>
  );
}

export default App;
