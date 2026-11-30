import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Brain,
  Database,
  ShieldCheck,
  Sparkles,
  GraduationCap,
  Briefcase,
  Award,
  MapPin,
  ArrowRight,
  FileText,
  BookOpen,
  Trophy,
  Users,
} from "lucide-react";
import photo from "../../public/photo.jpg";
import "./About.css";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const QUICK_STATS = [
  { value: "91.29%", label: "Diploma in AI & ML (MSBTE)" },
  { value: "IRJET", label: "Published AI Security Research" },
  { value: "2+ Roles", label: "System Eng. & Cyber Intern" },
  { value: "B.Tech", label: "AI & Data Science (2026–28)" },
];

const TECHNICAL_PILLARS = [
  {
    title: "AI & Machine Learning",
    icon: Brain,
    mint: false,
    description:
      "Designing predictive models, swarm intelligence algorithms, and applied ML pipelines for real-world automation.",
    items: [
      "Artificial Intelligence",
      "Machine Learning",
      "Predictive Analytics",
      "Model Evaluation",
      "Swarm Intelligence",
    ],
  },
  {
    title: "Data Science & Analytics",
    icon: Database,
    mint: true,
    description:
      "Transforming raw datasets into clear insights through structured cleaning, exploratory analysis, and visualization.",
    items: [
      "Python",
      "NumPy",
      "Pandas",
      "Scikit-learn",
      "Matplotlib",
      "EDA",
      "SQL & MySQL",
    ],
  },
  {
    title: "Generative AI & Engineering",
    icon: Sparkles,
    mint: true,
    description:
      "Exploring modern LLM workflows, prompt engineering, and full-stack tooling to build practical software systems.",
    items: [
      "Generative AI",
      "LLM Fundamentals",
      "Prompt Engineering",
      "C++",
      "Java",
      "Git & GitHub",
    ],
  },
  {
    title: "Cybersecurity & Systems",
    icon: ShieldCheck,
    mint: false,
    description:
      "Combining AI-driven anomaly detection with hands-on infrastructure, network diagnostics, and endpoint security.",
    items: [
      "Threat Detection",
      "Security Monitoring",
      "Network Security",
      "Wireshark & Nmap",
      "Windows & Linux",
    ],
  },
];

const EDUCATION = [
  {
    degree: "B.Tech — Artificial Intelligence and Data Science",
    institution: "Sanjivani University, Kopargaon",
    period: "2026 – 2028",
    badge: "Current",
    featured: true,
    detail:
      "Currently pursuing undergraduate engineering via Direct Admission to Second Year, focusing on advanced AI systems, data engineering, and applied research.",
  },
  {
    degree: "Diploma — Artificial Intelligence and Machine Learning",
    institution: "D. Y. Patil Educational Campus, Ambi, Pune (MSBTE)",
    period: "Completed",
    badge: "Graduated",
    featured: false,
    score: "Aggregate Score: 91.29%",
    detail:
      "Built a strong academic and practical foundation in Python programming, machine learning, databases, and software systems.",
  },
];

const EXPERIENCE = [
  {
    role: "System Engineer",
    company: "Fencer Services Pvt. Ltd., Pune",
    period: "Nov 2025 – Feb 2026",
    featured: true,
    detail:
      "Client Site: Ador Welding, Chinchwad — Managed enterprise IT infrastructure, Windows/Linux troubleshooting, LAN/Wi-Fi, routers, switches, endpoint security, and Nmap/Wireshark diagnostics.",
  },
  {
    role: "Cyber Security Analysis Intern",
    company: "HummingByte Technology, Nashik",
    period: "Internship",
    featured: false,
    detail:
      "Gained practical exposure to security monitoring fundamentals, threat assessment, vulnerability review, and AI-assisted security workflows.",
  },
];

const ACHIEVEMENTS = [
  {
    tag: "Publication",
    title: "Research Publication in IRJET",
    detail:
      "AutoDefenceX: Autonomous Cyber Security Monitoring Tool using Swarm Intelligence — IRJET Vol 13, Issue 03, March 2026 (Paper ID: 22).",
    icon: BookOpen,
  },
  {
    tag: "4th Rank",
    title: "Innovative Idea Presentation",
    detail:
      "Secured 4th Rank at Technical Event 2024–25 hosted by Pimpri Chinchwad Polytechnic (28 February 2025).",
    icon: Trophy,
  },
  {
    tag: "Competition",
    title: "TECHNOTSAV-2K26 State-Level Event",
    detail:
      "State-Level Project Competition Participant at Siddhant College of Engineering in association with MTC Group (16 February 2026).",
    icon: Award,
  },
  {
    tag: "Leadership",
    title: "Head of Social Media Team",
    detail:
      "Led creative media strategy, digital outreach, and campus event coverage at D. Y. Patil Polytechnic, Pune.",
    icon: Users,
  },
  {
    tag: "Industry",
    title: "Client-Site System Engineer",
    detail:
      "Delivered on-site enterprise IT & network operations for Fencer Services Pvt. Ltd. at Ador Welding, Chinchwad.",
    icon: Briefcase,
  },
  {
    tag: "Security",
    title: "Cybersecurity Internship & Simulations",
    detail:
      "Completed Cyber Security Analysis Internship at HummingByte Technology along with Mastercard and Elevate Lab security certifications.",
    icon: ShieldCheck,
  },
];

export default function AboutMe() {
  return (
    <section className="about-page" aria-labelledby="about-heading">
      <div className="about-shell">
        {/* 1. Hero Overview + Snapshot Card */}
        <div className="about-hero-grid">
          <motion.div
            className="about-surface about-intro-card"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.05}
          >
            <div>
              <div className="about-status-pill">
                <span className="about-pulse-dot" />
                <span>B.Tech AI & Data Science • Open to Opportunities</span>
              </div>

              <h1 id="about-heading" className="about-hero-heading">
                Turning <span>AI, Data & Security</span> into practical systems.
              </h1>

              <div className="about-bio">
                <p>
                  I am currently pursuing a{" "}
                  <strong>
                    B.Tech in Artificial Intelligence and Data Science
                  </strong>{" "}
                  at <strong>Sanjivani University, Kopargaon</strong>, following
                  a{" "}
                  <strong>
                    Diploma in Artificial Intelligence and Machine Learning
                  </strong>{" "}
                  completed with <strong>91.29%</strong>.
                </p>
                <p>
                  My core focus spans{" "}
                  <strong>
                    Artificial Intelligence, Machine Learning, Data Science,
                    Data Analytics, Python, and Generative AI
                  </strong>
                  . I enjoy building practical solutions that connect analytical
                  models with clean, dependable software.
                </p>
                <p>
                  Alongside AI engineering, I bring hands-on industry exposure
                  in <strong>System Engineering</strong> and{" "}
                  <strong>Cybersecurity</strong> — exploring autonomous threat
                  detection and AI-powered security monitoring.
                </p>
              </div>
            </div>

            <div className="about-cta-row">
              <Link to="/projects" className="about-btn-primary">
                <span>Explore Projects</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/resume" className="about-btn-secondary">
                <FileText size={16} />
                <span>View Resume</span>
              </Link>
              <Link to="/contact" className="about-btn-secondary">
                <span>Contact Me</span>
              </Link>
            </div>
          </motion.div>

          <motion.aside
            className="about-surface about-profile-card"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.14}
          >
            <div className="about-profile-top">
              <div className="about-avatar-ring">
                <img src={photo} alt="Kartik Borade" />
              </div>
              <div>
                <h2 className="about-profile-name">Kartik Borade</h2>
                <p className="about-profile-role">
                  AI & Data Science Engineer
                </p>
                <div className="about-profile-loc">
                  <MapPin size={14} />
                  <span>Talegaon, Pune, Maharashtra</span>
                </div>
              </div>
            </div>

            <div className="about-stats-grid">
              {QUICK_STATS.map((stat) => (
                <div key={stat.label} className="about-stat-tile">
                  <div className="about-stat-value">{stat.value}</div>
                  <div className="about-stat-label">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="about-focus-strip">
              <strong>Current Focus:</strong> Building applied ML & data
              analytics workflows while researching swarm-intelligence security
              monitoring.
            </div>
          </motion.aside>
        </div>

        {/* 2. Technical Interests & Skills */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          custom={0.05}
        >
          <div className="about-section-head">
            <div>
              <div className="about-eyebrow">Capabilities & Interests</div>
              <h2 className="about-title">Technical Focus Areas</h2>
            </div>
            <p className="about-subtitle">
              Core disciplines across AI engineering, analytics, and security
            </p>
          </div>

          <div className="about-pillars-grid">
            {TECHNICAL_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="about-pillar-card">
                  <div className="about-pillar-top">
                    <span
                      className={`about-icon-badge ${
                        pillar.mint ? "mint" : ""
                      }`}
                    >
                      <Icon size={21} />
                    </span>
                    <h3 className="about-pillar-title">{pillar.title}</h3>
                  </div>

                  <p className="about-pillar-desc">{pillar.description}</p>

                  <div className="about-chip-row">
                    {pillar.items.map((item) => (
                      <span key={item} className="about-chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* 3. Education & Industry Experience */}
        <motion.div
          className="about-journey-grid"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          custom={0.08}
        >
          {/* Education Timeline */}
          <div className="about-surface about-journey-panel">
            <h2 className="about-panel-title">
              <GraduationCap size={22} color="#38bdf8" />
              <span>Education</span>
            </h2>

            <div className="about-timeline">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className={`about-timeline-item ${
                    edu.featured ? "featured" : ""
                  }`}
                >
                  <span className="about-timeline-dot" />
                  <div className="about-item-header">
                    <h3 className="about-item-title">{edu.degree}</h3>
                    <span
                      className={`about-badge ${edu.featured ? "live" : ""}`}
                    >
                      {edu.badge} • {edu.period}
                    </span>
                  </div>
                  <p className="about-item-org">{edu.institution}</p>
                  <p className="about-item-meta">{edu.detail}</p>
                  {edu.score && (
                    <span className="about-score-pill">{edu.score}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Experience Timeline */}
          <div className="about-surface about-journey-panel">
            <h2 className="about-panel-title">
              <Briefcase size={22} color="#00ffc8" />
              <span>Experience</span>
            </h2>

            <div className="about-timeline">
              {EXPERIENCE.map((exp) => (
                <div
                  key={exp.role}
                  className={`about-timeline-item ${
                    exp.featured ? "featured" : ""
                  }`}
                >
                  <span className="about-timeline-dot" />
                  <div className="about-item-header">
                    <h3 className="about-item-title">{exp.role}</h3>
                    <span
                      className={`about-badge ${exp.featured ? "live" : ""}`}
                    >
                      {exp.period}
                    </span>
                  </div>
                  <p className="about-item-org">{exp.company}</p>
                  <p className="about-item-meta">{exp.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* 4. Achievements, Research & Leadership */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          custom={0.08}
        >
          <div className="about-section-head">
            <div>
              <div className="about-eyebrow">Recognition & Impact</div>
              <h2 className="about-title">Achievements & Leadership</h2>
            </div>
            <p className="about-subtitle">
              Research publications, technical competitions, and campus
              leadership
            </p>
          </div>

          <div className="about-achievements-grid">
            {ACHIEVEMENTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="about-achievement-card">
                  <div>
                    <div className="about-achievement-top">
                      <span className="about-achievement-tag">
                        {item.tag}
                      </span>
                      <Icon size={18} color="#38bdf8" />
                    </div>
                    <h3
                      className="about-achievement-title"
                      style={{ marginTop: "0.75rem" }}
                    >
                      {item.title}
                    </h3>
                  </div>
                  <p className="about-achievement-detail">{item.detail}</p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
