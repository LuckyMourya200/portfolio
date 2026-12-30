import SectionWrapper from "../../components/layout/SectionWrapper";
import "./faq.css";

const FAQ_ITEMS = [
  {
    question:
      'Who is Lucky Mourya ("Developer Lucky") and what does he specialize in?',
    answer:
      "Lucky Mourya, known online as Developer Lucky (developerlucky.in), is a Full-Stack and Mobile Software Engineer based in Indore, India with 2.5+ years of production experience. He specializes in React Native, Expo, React, Next.js, TypeScript, Python (Django REST), Node.js, NestJS, Java 17 (Spring Boot), and AWS across end-to-end consumer products.",
  },
  {
    question:
      "What live production apps and platforms has Lucky Mourya shipped?",
    answer:
      "Lucky Mourya has shipped five verifiable live products: Slayd across web (slayd.in), iOS, and Android; the Stories pipeline rescue for US consumer social platform Oaysis; the paired PoppyGrid and PoppyGrid Business Android apps; and Lazy Trunk's This or That and Codewords multiplayer games, totaling 15,000+ Google Play installs.",
  },
  {
    question:
      "What measurable engineering results has Lucky Mourya delivered in production?",
    answer:
      "At Slayd Tech, Lucky reduced React Native UI re-renders by 30%, redundant API calls by 35%, crashes by 20%, and UI regressions by 40%, while improving PDP load speed by 20% and deep linking past 95%. Earlier roles cut MongoDB latency by 50%, Java duplicate logic by 60%, and lifted game D7 retention by 25%.",
  },
  {
    question:
      "Is Lucky Mourya available for US and global remote roles, and how does contracting work?",
    answer:
      "Yes. Lucky Mourya works remotely worldwide from Indore, India (IST, UTC+5:30) with regular US morning EST and PST overlap. As an Indian citizen, he requires no US visa sponsorship for international independent contractor (1099), B2B, or Employer of Record (EOR) engagements, and is also open to India remote roles or metro relocation.",
  },
  {
    question:
      "What is Lucky Mourya's notice period, availability, and hardware setup?",
    answer:
      "For full-time roles, Lucky Mourya has a negotiable 15-day notice period. For scoped freelance projects, milestone sprints, or urgent mobile rescues, he is available to start immediately. He works on an Apple MacBook M4 with 16 GB RAM running macOS, fully equipped for native iOS Xcode builds, Android releases, and containerized Docker workflows.",
  },
  {
    question:
      "Can Lucky Mourya rescue a stalled React Native or Expo app and ship store releases?",
    answer:
      "Yes. Lucky specializes in stepping into stalled React Native and Expo codebases, fixing performance bottlenecks, and shipping App Store and Google Play releases. For US client Oaysis, he rescued a blocked Stories module where prior contractors failed — delivering camera capture, real-time filters, gesture editing, and resilient cloud uploads to earn a 5.0/5.0 verified review.",
  },
  {
    question:
      "What backend, database, and cloud stack does Lucky Mourya engineer with?",
    answer:
      "On the backend, Lucky builds production REST APIs and real-time services using Python (Django REST), Node.js, NestJS, and Java 17 (Spring Boot). His data and infrastructure experience spans PostgreSQL, MongoDB, Firebase Auth and Realtime Database, WebSockets, Razorpay checkouts, JWT RBAC, OAuth 2.0, Docker, NGINX reverse proxies, CI/CD pipelines, and AWS EC2 and S3.",
  },
  {
    question:
      "Does Lucky Mourya have verified AI engineering experience and certifications?",
    answer:
      "Yes. In production at Slayd Tech, Lucky replaced legacy vision tagging with Gemini LLM and FashionSigLIP vector-similarity product classification alongside Top-CTR feed ranking. He also holds two verified March 2026 certifications from Anthropic: Claude Code in Action (credential ID qt5kzngojiw3) and Claude 101 (credential ID o7zntg6cbciq), both publicly verifiable on Skilljar.",
  },
  {
    question: "Is Lucky Mourya an agency or an individual software engineer?",
    answer:
      "Lucky Mourya is an individual Full-Stack and Mobile Software Engineer, not an agency or outsourcing shop. Founders, CTOs, and hiring teams work directly with the engineer architecting, writing, reviewing, and shipping mobile, web, and backend code — eliminating account-manager layers, contractor handoffs, and communication lag across sprint delivery and App Store or Google Play releases.",
  },
  {
    question:
      "How can recruiters, CTOs, or founders contact Lucky Mourya directly?",
    answer:
      "You can book a 30-minute technical intro directly on Calendly at calendly.com/luckymourya9000/30min or email luckymourya634@gmail.com. For quick scheduling or India hiring coordination, reach him on WhatsApp at +91 9165309608. His current one-page resume is always available for direct download at developerlucky.in/Lucky_Mourya_Resume.pdf, alongside live code on GitHub at github.com/DEveL0perLuckY.",
  },
];

const FaqSection = () => {
  return (
    <SectionWrapper id="faq" className="faq-section">
      <div className="faq-header">
        <span className="faq-label">Recruiters, Founders &amp; Teams</span>
        <h2 className="faq-title">Frequently Asked Questions</h2>
        <p className="faq-subtitle">
          Direct answers on shipped production work, technical stack, global
          remote logistics, and how to connect.
        </p>
      </div>

      <div className="faq-list">
        {FAQ_ITEMS.map((item) => (
          <details key={item.question} className="faq-item">
            <summary className="faq-question">{item.question}</summary>
            <p className="faq-answer">{item.answer}</p>
          </details>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default FaqSection;
