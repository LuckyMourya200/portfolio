import { useState } from "react";
import SectionWrapper from "../../components/layout/SectionWrapper";
import "./footersection.css";
import oaysis from "../../assets/projects/oaysis.webp";
import slaydImg from "../../assets/projects/slayd.webp";
import poppygridImg from "../../assets/projects/poppygrid.webp";
import thisOrThatImg from "../../assets/projects/this-or-that.webp";
import codewordsImg from "../../assets/projects/codewords.webp";
import { track } from "@vercel/analytics/react";

const CATEGORIES = [
  { id: 1, name: "All" },
  { id: 2, name: "Commerce & Social" },
  { id: 3, name: "Multiplayer Games" },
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
      "Full-stack fashion commerce across React Native (iOS & Android), React web, and Django REST.",
    points: [
      "Cut React Native feed re-renders by 30%, redundant API calls by 35%, and production crash rates by 20% via virtualization, Redux Toolkit memoization, and request deduplication",
      "Engineered end-to-end Razorpay checkout and cryptographic one-time claim-token auto-login across React Native, React web, and Django REST APIs",
      "Shipped server-driven homepage widgets and size-matched Complete-the-Set PDP upsell sheets (+20% PDP load speed) with PostHog and Meta Pixel funnels",
      "Replaced legacy vision tagging with Gemini LLM + FashionSigLIP vector classification and Top-CTR feed ranking; hardened universal deep linking to 95%+ reliability and cut UI regressions by 40%",
    ],
    details:
      "Owned end-to-end commerce reliability across mobile, web, and Django REST. In addition to feed virtualization and payment checkout flows, shipped a 2-level interactive Experiment Launch voting system spanning gesture-driven React Native bottom sheets (Reanimated and Gesture Handler), atomic Django batch APIs, and a live React operations dashboard, while resolving iOS viewport and lifecycle divergences.",
    category: "Commerce & Social",
  },
  {
    title: "Oaysis",
    image: oaysis,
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
      "US consumer social platform contract — rescued and shipped a full-screen Stories module in React Native.",
    points: [
      "Built camera capture, real-time filter rendering, gesture-driven editing, and resilient cloud media upload pipelines in React Native",
      "Delivered a stalled production release where prior contractors failed, earning a 5.0/5.0 verified client review",
    ],
    details:
      "Stepped into a blocked mobile milestone for a US social platform to untangle media capture reliability, gesture layering, and intermittent upload failures. Stabilized the Stories creation and upload pipeline from camera initialization through resilient cloud media persistence so the feature could ship to production cleanly.",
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
      "Paired consumer and merchant React Native (Expo) Android suite for real-time messaging and business workflows.",
    points: [
      "Architected bidirectional WebSocket chat with client-side image compression, manipulation, and multi-file upload flows across both apps",
      "Integrated OAuth, Firebase Auth, targeted FCM push routing, and Google Play release pipelines (Android)",
    ],
    details:
      "Built and released two synchronized Android applications serving opposite sides of a consumer-to-merchant marketplace in React Native (Expo). Shared real-time WebSocket message contracts, client-side media optimization prior to upload, and role-targeted Firebase Cloud Messaging routing across consumer and business clients.",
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
      "Cross-platform social party game built with React Native and Firebase at Lazy Trunk.",
    points: [
      "Engineered offline-first deck caching with background Firebase sync, analytics funnels, and In-App Purchases",
      "Scaled past 10,000+ organic Google Play installs with +25% D7 retention across published titles",
    ],
    details:
      "Designed local-first prompt deck caching so gameplay starts immediately even on unstable mobile networks, syncing content updates and purchase entitlements cleanly in the background with Firebase analytics instrumentation.",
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
      "Real-time multiplayer word-deduction Android game synchronized over Firebase Realtime Database at Lazy Trunk.",
    points: [
      "Built low-latency room matchmaking, synchronized turn timers, and live board state sync in React Native",
      "Shipped on Google Play with 5,000+ installs (part of 15,000+ combined installs and +25% D7 retention)",
    ],
    details:
      "Implemented deterministic room state synchronization on Firebase Realtime Database so turn timers, clue submissions, and board reveals stay consistent across concurrent players with In-App Purchase support.",
    category: "Multiplayer Games",
  },
];

const ProjectsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  const handleCategoryClick = (categoryName) => {
    setSelectedCategory(categoryName);
  };

  const handleProjectClick = (projectName) => {
    track("Viewed Project", { project: projectName });
  };

  return (
    <SectionWrapper id="projects" className="projects-section">
      <div className="section-header">
        <h2 className="section-title">Live Shipped Work</h2>
        <p className="section-subtitle">
          Five production apps and full-stack platforms currently live on the
          App Store, Google Play, and the web — with verifiable engineering
          metrics.
        </p>
      </div>

      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-value">2.5+</div>
          <div className="metric-label">Years Shipping Production</div>
        </div>
        <div className="metric-card">
          <div className="metric-value">15,000+</div>
          <div className="metric-label">Google Play Installs</div>
        </div>
        <div className="metric-card">
          <div className="metric-value">-30% / -35%</div>
          <div className="metric-label">RN Re-Renders &amp; API Calls</div>
        </div>
        <div className="metric-card">
          <div className="metric-value">5.0 / 5.0</div>
          <div className="metric-label">Upwork Verified Client Rating</div>
        </div>
      </div>

      <div className="categories-menu">
        {CATEGORIES.map((category) => (
          <button
            key={category.id}
            type="button"
            id={`project-category-btn-${category.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
            onClick={() => handleCategoryClick(category.name)}
            aria-pressed={selectedCategory === category.name}
            className={`category-button ${selectedCategory === category.name ? "active" : ""}`}
          >
            {category.name}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project) => (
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

              {project.details && (
                <details className="project-details">
                  <summary className="project-details-summary">
                    Architecture Deep-Dive
                  </summary>
                  <p className="project-details-body">{project.details}</p>
                </details>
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
                      onClick={() => handleProjectClick(project.title)}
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
  );
};

export default ProjectsSection;
