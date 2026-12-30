import SectionWrapper from "../../components/layout/SectionWrapper";
import "./footersection.css";
import oaysis from "../../assets/projects/oaysis.webp";
import slaydImg from "../../assets/projects/slayd.webp";
import poppygridImg from "../../assets/projects/poppygrid.webp";
import thisOrThatImg from "../../assets/projects/this-or-that.webp";
import codewordsImg from "../../assets/projects/codewords.webp";
import { track } from "@vercel/analytics/react";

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

const ProjectsSection = () => {
  const handleProjectClick = (projectName) => {
    track("Viewed Project", { project: projectName });
  };

  return (
    <SectionWrapper id="projects" className="projects-section">
      <div className="section-header">
        <h2 className="section-title">Live Shipped Work</h2>
        <p className="section-subtitle">
          Five production apps currently live on the App Store, Google Play, and
          the web.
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
