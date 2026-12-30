import { useEffect, useRef } from "react";
import SectionWrapper from "../../components/layout/SectionWrapper";
import "./aboutme.css";

const services = [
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
    title: "Mobile Engineering",
    description:
      "React Native, Expo (EAS Build & OTA), TypeScript, Redux Toolkit, Reanimated, and Gesture Handler — engineered for 60fps virtualized feeds, universal deep linking, FCM push, In-App Purchases, and App Store / Google Play releases.",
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
    title: "Frontend & Web",
    description:
      "React.js, Next.js, TypeScript, JavaScript (ES6+), Vite, Tailwind CSS, and server-driven UI systems instrumented with PostHog and Meta Pixel conversion funnels.",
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
    title: "Backend & APIs",
    description:
      "Python (Django REST), Node.js, NestJS, and Java 17 (Spring Boot) REST and WebSocket services with Razorpay payments, cryptographic auth tokens, JWT RBAC, and OAuth 2.0.",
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
    title: "Data, Cloud & AI",
    description:
      "PostgreSQL, MongoDB aggregation tuning, Firebase (Auth & Realtime Database), AWS (EC2, S3), Docker, NGINX, CI/CD pipelines, Gemini LLM + FashionSigLIP vector search, and Anthropic Claude Code workflows.",
  },
];

const ServiceCard = ({ icon, title, description, index }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    const currentCard = cardRef.current;
    if (!currentCard || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (currentCard.getBoundingClientRect().top <= window.innerHeight * 0.95) {
      return;
    }

    currentCard.dataset.reveal = "hidden";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          delete currentCard.dataset.reveal;
          observer.unobserve(currentCard);
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(currentCard);
    return () => {
      delete currentCard.dataset.reveal;
      observer.disconnect();
    };
  }, []);

  return (
    <article
      className="service-card"
      ref={cardRef}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="service-card-icon-wrap">{icon}</div>
      <h3 className="service-card-title">{title}</h3>
      <p className="service-card-desc">{description}</p>
    </article>
  );
};

const AboutSection = () => {
  return (
    <SectionWrapper id="about" className="about-section">
      <div className="about-content-wrapper">
        <div className="about-text-col">
          <span className="about-label">What I Ship</span>
          <h2 className="about-title">Stack &amp; Focus</h2>
          <p className="about-description">
            I own consumer and B2B products end-to-end — mobile UI, web
            storefronts, backend APIs, payment checkouts, and App Store or
            Google Play releases — without splitting ownership across three
            handoffs.
          </p>
          <p className="about-logistics">
            Based in Indore, Madhya Pradesh, India (IST) with daily US morning
            EST/PST overlap. Available for remote international independent
            contractor (1099 / B2B / EOR) roles and India remote or relocation
            (15-day negotiable notice; immediate start for scoped sprints) on an
            Apple MacBook M4.
          </p>
        </div>

        <div className="about-cards-grid">
          {services.map((service, i) => (
            <ServiceCard key={service.title} index={i} {...service} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default AboutSection;
