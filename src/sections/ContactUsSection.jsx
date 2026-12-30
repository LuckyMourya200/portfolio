import { track } from "@vercel/analytics/react";
import ScheduleButton from "../components/ScheduleButton";
import SectionWrapper from "../components/SectionWrapper";
import { WHATSAPP_URL } from "../components/WhatsAppButton";

const ContactUsSection = () => {
  return (
    <SectionWrapper id="contact-me" className="contact-section">
      <h2 className="contact-title">Let&apos;s Build Together</h2>
      <p className="contact-description">
        Seeking opportunities to build mobile applications and full-stack
        systems.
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
          href={WHATSAPP_URL}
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
