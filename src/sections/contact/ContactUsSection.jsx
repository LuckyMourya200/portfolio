import "../projects/footersection.css";
import ScheduleButton from "../../components/common/ScheduleButton";
import SectionWrapper from "../../components/layout/SectionWrapper";

const ContactUsSection = () => {
  return (
    <SectionWrapper id="contact-me" className="contact-section">
      <h2 className="contact-title">Work With Me</h2>
      <p className="contact-description">
        Open to full-time engineering roles, contract product builds, and React Native or full-stack consulting.
      </p>
      <ScheduleButton />
    </SectionWrapper>
  );
};

export default ContactUsSection;
