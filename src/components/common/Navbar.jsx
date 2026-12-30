import { useState, useEffect, useRef } from "react";
import { track } from "@vercel/analytics/react";
import "./navbar.css";

const Navbar = ({
  menuItems = ["Home", "Projects", "Experience", "About", "FAQ", "Contact me"],
  buttonText = "Resume",
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuBtnRef = useRef(null);

  useEffect(() => {
    const handleScrollEvent = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScrollEvent();
    window.addEventListener("scroll", handleScrollEvent, { passive: true });
    return () => window.removeEventListener("scroll", handleScrollEvent);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };

    const desktopQuery = window.matchMedia("(min-width: 769px)");
    const handleDesktopChange = (e) => {
      if (e.matches) setIsMobileMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    desktopQuery.addEventListener("change", handleDesktopChange);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      desktopQuery.removeEventListener("change", handleDesktopChange);
    };
  }, [isMobileMenuOpen]);

  const handleResumeClick = () => {
    setIsMobileMenuOpen(false);
    track("Downloaded Resume");
  };

  const handleScroll = (e, section) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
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

  return (
    <>
      <nav
        aria-label="Primary navigation"
        className={`navbar-container ${isScrolled ? "scrolled" : ""}`}
      >
        <div className="navbar-content">
          <button
            ref={menuBtnRef}
            type="button"
            className="mobile-menu-btn mobile-only"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            <div
              className={`hamburger ${isMobileMenuOpen ? "open" : ""}`}
              aria-hidden="true"
            >
              <span></span>
              <span></span>
            </div>
          </button>

          <div className="menu-items desktop-only">
            {menuItems.map((item) => {
              const sectionId = item.toLowerCase().replace(/\s+/g, "-");
              return (
                <a
                  href={`#${sectionId}`}
                  id={`nav-link-${sectionId}`}
                  onClick={(e) => handleScroll(e, item)}
                  key={item}
                  className="menu-link"
                >
                  {item}
                </a>
              );
            })}
          </div>

          <div className="nav-actions">
            <a
              id="nav-btn-resume"
              href="/Lucky_Mourya_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="download-btn"
              onClick={handleResumeClick}
            >
              {buttonText}
            </a>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!isMobileMenuOpen}
        inert={!isMobileMenuOpen}
        className={`mobile-drawer ${isMobileMenuOpen ? "open" : ""}`}
      >
        <div className="mobile-drawer-content">
          {menuItems.map((item) => {
            const sectionId = item.toLowerCase().replace(/\s+/g, "-");
            return (
              <a
                href={`#${sectionId}`}
                onClick={(e) => handleScroll(e, item)}
                key={item}
                className="mobile-menu-link"
              >
                {item}
              </a>
            );
          })}
          <a
            href="/Lucky_Mourya_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="download-btn mobile-drawer-btn"
            onClick={handleResumeClick}
          >
            {buttonText}
          </a>
        </div>
      </div>
    </>
  );
};

export default Navbar;
