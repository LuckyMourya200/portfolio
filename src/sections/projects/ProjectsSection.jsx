import { useEffect, useMemo, useState } from "react";
import SectionWrapper from "../../components/layout/SectionWrapper";
import "./footersection.css";
import oaysis from "../../assets/projects/oaysis.webp";
import { track } from "@vercel/analytics/react";

const ProjectsSection = () => {
  const categories = useMemo(
    () => [
      { id: 1, name: "All" },
      { id: 2, name: "Commerce & Social" },
      { id: 3, name: "Multiplayer Games" },
    ],
    []
  );

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
    const timer = setTimeout(() => setAnimate(false), 500);
    return () => clearTimeout(timer);
  }, [selectedCategory]);

  const projects = [
    {
      title: "Slayd",
      image:
        "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a5/78/6b/a5786be3-d653-c35b-c35d-d0e1f6bc29c1/Placeholder.mill/400x400bb-75.webp",
      links: [
        { label: "Web App", url: "https://slayd.in/" },
        {
          label: "iOS App Store",
          url: "https://apps.apple.com/in/app/slayd-app/id6749233916",
        },
        {
          label: "Google Play",
          url: "https://play.google.com/store/apps/details?id=com.slayd.tech&hl=en_IN",
        },
      ],
      description:
        "Full-stack fashion commerce across React Native (iOS & Android), React web, and Django REST.",
      points: [
        "Engineered end-to-end Razorpay checkout and one-time claim-token guest auto-login across mobile, web, and Django",
        "Cut React Native feed re-renders by 30%, redundant API calls by 35%, and production crash rates by 20%",
        "Replaced legacy vision tagging with Gemini + FashionSigLIP vector classification and Top-CTR feed ranking",
        "Shipped server-driven homepage widgets, size-matched PDP upsell sheets, and a live React vote-batch admin dashboard",
      ],
      category: "Commerce & Social",
    },
    {
      title: "Oaysis",
      image: oaysis,
      links: [
        { label: "Website", url: "https://www.oaysis.com/" },
        {
          label: "Upwork Verified (5.0/5)",
          url: "https://www.upwork.com/freelancers/~010bd78117629f4623?p=2023040514272751616",
        },
      ],
      description:
        "US consumer social contract on Upwork — brought in to rescue and ship an Instagram-style Stories module.",
      points: [
        "Built camera capture, real-time filter rendering, gesture editing, and resilient media upload pipelines in React Native",
        "Delivered a stalled production release where prior contractors failed, earning a 5.0/5.0 verified client review",
      ],
      category: "Commerce & Social",
    },
    {
      title: "PoppyGrid & PoppyGrid Business",
      image:
        "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f3/8c/0c/f38c0c96-14f9-335d-251f-b18602cdabeb/Placeholder.mill/400x400bb-75.webp",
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
        "Paired consumer and merchant React Native (Expo) suite for real-time messaging and business workflows.",
      points: [
        "Architected bidirectional WebSocket chat with client-side image compression and multi-file upload flows",
        "Integrated OAuth, Firebase Auth, targeted FCM push routing, and Google Play release pipelines across both apps",
      ],
      category: "Commerce & Social",
    },
    {
      title: "This or That",
      image:
        "https://play-lh.googleusercontent.com/tcC8Dd40wm4zhxMA4U2iH1XnUieu6Rt8lCG6EJAJPQ-B_SxLJAs296YaUP1kVfm9uIk=w480-h960-rw",
      links: [
        {
          label: "Google Play (10K+)",
          url: "https://play.google.com/store/apps/details?id=com.lazytrunk.thisorthat",
        },
      ],
      description:
        "Cross-platform social party game built with React Native and Firebase.",
      points: [
        "Engineered offline-first deck caching with background Firebase sync and In-App Purchases",
        "Scaled past 10,000+ organic Google Play installs with +25% D7 retention",
      ],
      category: "Multiplayer Games",
    },
    {
      title: "Codewords: Online Multiplayer",
      image:
        "https://play-lh.googleusercontent.com/U-VbrEXlvrDzqP1jjOHlNuCj0JS_Gnhhf09IHIRzi2y9Sw-maeex_HSb60ytYhTrnKEh=w480-h960-rw",
      links: [
        {
          label: "Google Play (5K+)",
          url: "https://play.google.com/store/apps/details?id=com.lazytrunk.codenames.secretagent.codewords",
        },
      ],
      description:
        "Real-time multiplayer word-deduction game synchronized over Firebase Realtime Database.",
      points: [
        "Built low-latency room matchmaking, turn timers, and live board state sync in React Native",
        "Shipped on Google Play with 5,000+ installs and crash-free multiplayer sessions",
      ],
      category: "Multiplayer Games",
    },
  ];

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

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
          Production apps and full-stack systems currently live in the App Store, Google Play, and on the web.
        </p>
      </div>

      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-value">2.5+</div>
          <div className="metric-label">Years Shipping</div>
        </div>
        <div className="metric-card">
          <div className="metric-value">15K+</div>
          <div className="metric-label">Play Store Installs</div>
        </div>
        <div className="metric-card">
          <div className="metric-value">5.0 / 5</div>
          <div className="metric-label">Upwork Verified</div>
        </div>
      </div>

      <div className="categories-menu">
        {categories.map((category) => (
          <button
            key={category.id}
            id={`project-category-btn-${category.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
            onClick={() => handleCategoryClick(category.name)}
            className={`category-button ${selectedCategory === category.name ? "active" : ""} ${animate ? "scale-up" : ""}`}
          >
            {category.name}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project, index) => (
          <article
            key={project.title}
            className="project-card"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="card-media">
              <img
                src={project.image}
                alt={`Screenshot of ${project.title}`}
                className="project-image"
                width="400"
                height="300"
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
