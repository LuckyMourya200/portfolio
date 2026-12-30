import { track } from "@vercel/analytics/react";
import "../../sections/projects/footersection.css";
import SocialMediaIcons from "../common/SocialMediaIcons";

const Footer = () => {
  const handleScroll = (e, section) => {
    e.preventDefault();
    const sectionId = section.toLowerCase().replace(/\s+/g, "-");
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

  const links = [
    "Home",
    "Projects",
    "Experience",
    "About",
    "FAQ",
    "Contact me",
  ];

  return (
    <footer className="footer-root">
      <div className="footer-inner">
        {/* Top row */}
        <div className="footer-top">
          {/* Brand */}
          <div className="footer-brand">
            <span className="footer-name">Lucky Mourya</span>
            <p className="footer-tagline">
              Full-Stack &amp; Mobile Engineer (Developer Lucky) · React Native
              · Expo · Next.js · Django · NestJS · AWS
            </p>
          </div>

          {/* Quick links */}
          <div className="footer-col">
            <h2 className="footer-col-heading">Quick Links</h2>
            <nav aria-label="Footer navigation">
              <ul className="footer-nav">
                {links.map((l) => {
                  const sectionId = l.toLowerCase().replace(/\s+/g, "-");
                  return (
                    <li key={l}>
                      <a
                        href={`#${sectionId}`}
                        id={`footer-link-${sectionId}`}
                        className="footer-nav-link"
                        onClick={(e) => handleScroll(e, l)}
                      >
                        {l}
                      </a>
                    </li>
                  );
                })}
                <li>
                  <a
                    href="/Lucky_Mourya_Resume.pdf"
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

          {/* Connect */}
          <div className="footer-col">
            <h2 className="footer-col-heading">Connect</h2>
            <SocialMediaIcons idPrefix="social-footer" />
            <a
              id="footer-email-link"
              href="mailto:luckymourya634@gmail.com"
              className="footer-email"
            >
              luckymourya634@gmail.com
            </a>
          </div>
        </div>

        {/* Bottom row */}
        <div className="footer-bottom">
          <span className="footer-copy" suppressHydrationWarning>
            © {new Date().getFullYear()} Lucky Mourya. All rights reserved.
          </span>
          <span className="footer-made">
            Built with <span className="footer-heart">♥</span> &amp; React
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
