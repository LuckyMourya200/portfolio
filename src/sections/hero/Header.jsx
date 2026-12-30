import profileImage from "../../assets/images/profile.webp";
import SocialMediaIcons from "../../components/common/SocialMediaIcons";
import SectionWrapper from "../../components/layout/SectionWrapper";
import "./Home.css";
import { track } from "@vercel/analytics/react";

const Header = () => {
  const handleCalendlyClick = () => {
    track("Clicked Calendly");
  };

  const handleConnectClick = () => {
    track("Contacted via Email");
  };

  const handleResumeClick = () => {
    track("Downloaded Resume");
  };

  return (
    <SectionWrapper id="home" className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <p className="hero-eyebrow">
            Indore, India · Remote Worldwide (US EST/PST Overlap)
          </p>
          <h1 className="hero-title">Lucky Mourya</h1>
          <h2 className="hero-subtitle">
            Full-Stack &amp; Mobile Software Engineer
          </h2>
          <p className="hero-description">
            Full-stack and mobile engineer (online as Developer Lucky) with 2.5+
            years shipping production React Native (Expo) apps, React and
            Next.js storefronts, and Python (Django REST), NestJS, and Java 17
            Spring Boot backends — from Razorpay checkouts and Gemini AI
            pipelines to App Store and Google Play releases.
          </p>
          <div className="hero-actions">
            <a
              id="header-btn-calendly"
              href="https://calendly.com/luckymourya9000/30min"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleCalendlyClick}
              className="btn-primary"
            >
              Book a 30-Min Call
            </a>
            <a
              id="header-btn-connect"
              href="mailto:luckymourya634@gmail.com"
              onClick={handleConnectClick}
              className="btn-secondary"
            >
              luckymourya634@gmail.com
            </a>
          </div>
          <a
            id="header-link-resume"
            href="/Lucky_Mourya_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleResumeClick}
            className="hero-resume-link"
          >
            Download Resume (PDF)
          </a>
        </div>
        <div className="hero-visual">
          <div className="profile-image-container">
            <img
              src={profileImage}
              alt="Portrait of Lucky Mourya, Full-Stack and React Native Mobile Software Engineer based in Indore, India"
              className="profile-image"
              width="400"
              height="400"
              loading="eager"
              fetchPriority="high"
              decoding="sync"
            />
          </div>
          <SocialMediaIcons idPrefix="social-header" />
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Header;
