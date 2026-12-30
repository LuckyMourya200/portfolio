import "./sectionWrapper.css";

const SectionWrapper = ({ children, id, className = "" }) => {
  return (
    <section id={id} className={`section-wrapper ${className}`}>
      <div className="section-content">{children}</div>
    </section>
  );
};

export default SectionWrapper;
