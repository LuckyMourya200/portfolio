import profileImage from "../../assets/images/profile.webp";
import SocialMediaIcons from "../../components/common/SocialMediaIcons";
import SectionWrapper from "../../components/layout/SectionWrapper";
import "./Home.css";

const Header = () => {
  return (
    <SectionWrapper id="home" className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <p className="hero-eyebrow">Indore, India · Remote Worldwide</p>
          <h1 className="hero-title">Lucky Mourya</h1>
          <h2 className="hero-subtitle">
            Full-Stack &amp; Mobile Software Engineer
          </h2>
          <p className="hero-description">
            I build and ship production mobile apps and web platforms end-to-end
            using React Native, React, Next.js, Python, and Node.js — from first
            build to App Store and Google Play release.
          </p>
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
