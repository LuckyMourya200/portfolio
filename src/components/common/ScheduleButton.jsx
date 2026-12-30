import { track } from "@vercel/analytics/react";
import "../../sections/projects/footersection.css";

const ScheduleButton = () => {
  const calendlyUrl = "https://calendly.com/luckymourya9000/30min";

  const handleScheduleClick = () => {
    track("Clicked Calendly");
  };

  return (
    <a
      id="contact-btn-schedule"
      href={calendlyUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleScheduleClick}
      className="schedule-button"
    >
      Schedule a Meeting
    </a>
  );
};

export default ScheduleButton;
