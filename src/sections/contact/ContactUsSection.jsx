import { track } from "@vercel/analytics/react";
import "../projects/footersection.css";
import ScheduleButton from "../../components/common/ScheduleButton";
import SectionWrapper from "../../components/layout/SectionWrapper";

const ContactUsSection = () => {
  return (
    <SectionWrapper id="contact-me" className="contact-section">
      <h2 className="contact-title">Work With Me</h2>
      <p className="contact-description">
        Available for full-time remote engineering roles (1099/EOR or India
        remote/relocation), fixed-milestone MVP sprints, and stalled React
        Native or Expo rescues. Direct engineer-to-founder communication —
        responds within 24 hours.
      </p>
      <ScheduleButton />
      <div className="contact-direct-links">
        <a
          id="contact-link-email"
          href="mailto:luckymourya634@gmail.com"
          onClick={() => track("Contacted via Email")}
          className="contact-direct-link"
        >
          luckymourya634@gmail.com
        </a>
        <a
          id="contact-link-whatsapp"
          href="https://wa.me/919165309608?text=Hi%20Lucky!%20I%20saw%20your%20portfolio..."
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("Contacted via WhatsApp")}
          className="contact-direct-link"
        >
          WhatsApp (+91 9165309608)
        </a>
        <a
          id="contact-link-resume"
          href="/Lucky_Mourya_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("Downloaded Resume")}
          className="contact-direct-link"
        >
          Download Resume (PDF)
        </a>
      </div>
    </SectionWrapper>
  );
};

export default ContactUsSection;
