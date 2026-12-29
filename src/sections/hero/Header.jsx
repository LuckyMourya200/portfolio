import profileImage from "../../assets/images/profile.webp";
import SocialMediaIcons from "../../components/common/SocialMediaIcons";
import SectionWrapper from "../../components/layout/SectionWrapper";
import "./Home.css";
import { track } from "@vercel/analytics/react";

const Header = () => {
  const handleConnectClick = () => {
    track("Contacted via Email");
  };

  return (
    <SectionWrapper id="home" className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">Lucky Mourya</h1>
          <h2 className="hero-subtitle">Full-Stack &amp; Mobile Software Engineer</h2>
          <p className="hero-description">
            I ship production React Native apps, React web storefronts, and Django, NestJS, and Spring Boot backends — from payment checkouts and AI product pipelines to App Store and Play Store releases.
          </p>
          <a
            id="header-btn-connect"
            href="mailto:luckymourya634@gmail.com"
            onClick={handleConnectClick}
            className="btn-primary"
          >
            Get in Touch
          </a>
        </div>
        <div className="hero-visual">
          <div className="profile-image-container">
            <img
              src={profileImage}
              alt="Profile of Lucky Mourya"
              className="profile-image"
              width="400"
              height="400"
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <SocialMediaIcons idPrefix="social-header" />
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Header;
