import { track } from "@vercel/analytics/react";
import SocialMediaIcons from "./SocialMediaIcons";

const FOOTER_LINKS = ["Home", "Projects", "Experience", "About", "Contact me"];

const Footer = () => {
  return (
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

          <div className="footer-col">
            <h2 className="footer-col-heading">Connect</h2>
            <SocialMediaIcons idPrefix="social-footer" />
            <a
              id="footer-email-link"
              href="mailto:luckymourya634@gmail.com"
              onClick={() => track("Contacted via Email")}
              className="footer-email"
            >
              luckymourya634@gmail.com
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
  );
};

export default Footer;
