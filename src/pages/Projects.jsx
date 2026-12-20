import React from 'react'
import { motion } from 'framer-motion'
import { Github, ExternalLink, CheckCircle2, FolderKanban } from 'lucide-react'
import './Projects.css'

const PROJECTS = [
  {
    title: 'StudentForge Technology – Project Development & Management Platform',
    category: 'Full-Stack Web Development | SaaS Platform',
    desc: 'StudentForge Technology is a full-stack project development and management platform designed for students, developers, and administrators. It provides a centralized system for requesting academic projects, managing development activities, tracking progress, handling payments, and managing project deployments.',
    features: [
      'Role-based portals for Students, Team Members & Admins',
      'Academic project requests, progress & milestone tracking',
      'Payment handling & automated ReportLab PDF invoices',
      'Deployment management, CMS & Gmail SMTP notifications',
    ],
    tech: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'Python', 'Supabase PostgreSQL', 'SQLAlchemy', 'Vercel'],
    ss: '/studentforge.png',
    code: 'https://github.com/Kartikborade80/StudentForge_Technology',
    live: 'https://studentforge-technology.vercel.app/',
    liveLabel: 'Live Demo',
    codeLabel: 'GitHub',
  },
  {
    title: 'ConceptFlow – Concept Definitions & Process Animations',
    category: 'EdTech | Interactive Visual Learning',
    desc: 'ConceptFlow – Concept Definitions & Process Animations is an interactive educational platform designed to simplify complex academic and technical concepts through visual learning, animated processes, multilingual explanations, and interactive problem-solving tools.',
    features: [
      'Beginner & Advanced Operating Systems concept definitions',
      'Step-by-step CPU scheduling & memory management animations',
      'Multilingual explanations in English, Hindi & Marathi',
      'Interactive Deadlock Avoidance & problem-solving tools',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Interactive SVG', 'Vercel'],
    ss: '/conceptflow.png',
    code: 'https://github.com/Kartikborade80/ConceptFlow',
    live: 'https://concept-flow-five.vercel.app/',
    liveLabel: 'Live Demo',
    codeLabel: 'GitHub',
  },
  {
    title: 'Smart Library Management System – Enterprise Flask & DevOps Platform',
    category: 'Full-Stack Web Development | DevOps & CI/CD',
    desc: 'A production-ready, containerized Flask web application and REST API for library catalog administration, patron quota governance, circulation tracking, and overdue fine management, complete with an interactive dashboard, automated Pytest suite, and CI/CD orchestration.',
    features: [
      'Interactive Circulation Desk with Student & Faculty quota meters',
      'Thread-safe catalog CRUD, search & CSV ledger export',
      'REST API (/api/books, /api/users, /api/loans) & Pytest suite',
      'Docker containerization, Jenkins CI/CD & Kubernetes manifests',
    ],
    tech: ['Python', 'Flask', 'REST API', 'HTML / Jinja2', 'Docker', 'Jenkins CI/CD', 'Kubernetes', 'Pytest'],
    ss: '/smart-library.png',
    code: 'https://github.com/Kartikborade80/Smart-Library-Management-',
    codeLabel: 'GitHub',
  },
  {
    title: 'MyVault – Cloud-Based Document Storage Platform',
    category: 'Full-Stack Web Development | Cloud Storage',
    desc: 'MyVault is a cloud-based document storage platform that allows users to securely upload, store, manage, and access their personal documents from anywhere.',
    features: [
      'Email/Password and Google Authentication',
      'Secure, user-specific document storage',
      'Upload and manage PDFs, images, and other documents',
      'Individual storage allocation of up to 1 GB per user',
      'Modern and responsive dashboard',
      'Easy document management and access',
    ],
    tech: ['Supabase', 'Supabase Authentication', 'Supabase Storage', 'Vercel'],
    ss: '/myvault.png',
    code: 'https://github.com/Kartikborade80/MyVault-clouds',
    live: 'https://myvault-cloud.vercel.app/',
    liveLabel: 'Live Demo',
    codeLabel: 'GitHub',
  },
  {
    title: 'AutoDefenceX – Autonomous Cyber Security Monitoring Tool using Swarm Intelligence',
    category: 'AI & Cybersecurity | Published Research',
    desc: 'Autonomous cyber security monitoring tool utilizing swarm intelligence, machine learning, and proactive threat detection. Research published in the International Research Journal of Engineering and Technology (IRJET), Volume 13 | Issue 03 | March 2026 | Paper ID: 22.',
    features: [
      'Autonomous swarm-intelligence threat detection',
      'Machine learning anomaly analysis & monitoring',
      'Published in IRJET Vol 13, Issue 03 (March 2026)',
      'Registered Indian Software Copyright (SW-2026024301)',
    ],
    tech: ['AI', 'Machine Learning', 'Cybersecurity', 'Threat Detection', 'Security Monitoring', 'Swarm Intelligence', 'Python'],
    ss: '/autodefence.png',
    code: 'https://github.com/Kartikborade80/AutoDefenceX_Tools',
    live: 'https://www.irjet.net',
    liveLabel: 'Publication',
    codeLabel: 'GitHub',
  },
  {
    title: 'Campus Resource Booking System',
    category: 'Database Management | Web Application',
    desc: 'Institutional resource and facility scheduling platform built to streamline room reservations, equipment allocation, and academic asset management.',
    features: [
      'Classroom, lab, and campus facility scheduling',
      'Real-time availability & conflict-free booking flow',
      'Role-based access for students, faculty, and admins',
      'Structured relational database tracking & reports',
    ],
    tech: ['Python', 'SQL', 'Database Management', 'Web Application'],
    ss: '/campus-booking.png',
    code: 'https://github.com/Kartikborade80/campus-resource-booking',
    live: 'https://github.com/Kartikborade80/campus-resource-booking',
    liveLabel: 'Live',
    codeLabel: 'GitHub',
  },
]

export default function Projects() {
  return (
    <motion.section
      className="container"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
      id="projects"
    >
      <div
        className="card"
        style={{
          background: 'linear-gradient(160deg, rgba(17, 24, 39, 0.72), rgba(7, 10, 19, 0.9))',
          border: '1px solid rgba(56, 189, 248, 0.16)',
          borderRadius: 18,
          padding: '28px 26px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: 12,
            marginBottom: 24,
          }}
        >
          <div>
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              style={{
                fontSize: '2rem',
                fontWeight: 800,
                margin: '0 0 6px 0',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                background: 'linear-gradient(90deg, #ffffff 0%, #7dd3fc 55%, #00ffc8 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              <FolderKanban size={26} color="#38bdf8" />
              <span>Projects</span>
            </motion.h2>
            <p style={{ color: '#94a3b8', margin: 0, fontSize: 15 }}>
              A collection of my featured works — blending cloud platforms, AI research, and modern full-stack engineering.
            </p>
          </div>
          <span
            style={{
              fontSize: 13,
              color: '#5eead4',
              background: 'rgba(0, 255, 200, 0.08)',
              border: '1px solid rgba(0, 255, 200, 0.25)',
              padding: '4px 12px',
              borderRadius: 999,
              fontWeight: 600,
            }}
          >
            {PROJECTS.length} Projects
          </span>
        </div>

        <div className="projects-stack">
          {PROJECTS.map((p, idx) => (
            <motion.div
              key={p.title}
              className="project-row-card"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ y: -3, boxShadow: '0 18px 36px rgba(0, 140, 255, 0.18)' }}
              viewport={{ once: true }}
            >
              <motion.div
                className="project-row-media"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.25 }}
              >
                <img src={p.ss} alt={p.title} />
              </motion.div>

              <div className="project-row-body">
                <div>
                  <span
                    style={{
                      display: 'inline-block',
                      fontSize: 11,
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      color: '#5eead4',
                      background: 'rgba(0, 255, 200, 0.09)',
                      border: '1px solid rgba(0, 255, 200, 0.24)',
                      padding: '3px 9px',
                      borderRadius: 999,
                      marginBottom: 8,
                    }}
                  >
                    {p.category}
                  </span>

                  <h3
                    style={{
                      fontSize: 19,
                      fontWeight: 700,
                      color: '#f8fafc',
                      margin: '0 0 8px 0',
                      lineHeight: 1.35,
                    }}
                  >
                    {p.title}
                  </h3>

                  <p
                    style={{
                      fontSize: 14,
                      color: '#cbd5e1',
                      margin: '0 0 12px 0',
                      lineHeight: 1.6,
                    }}
                  >
                    {p.desc}
                  </p>

                  {p.features && p.features.length > 0 && (
                    <ul className="project-row-features">
                      {p.features.map((feat) => (
                        <li
                          key={feat}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: 7,
                            fontSize: 12.5,
                            color: '#94a3b8',
                            lineHeight: 1.45,
                          }}
                        >
                          <CheckCircle2
                            size={14}
                            color="#38bdf8"
                            style={{ marginTop: 2, flexShrink: 0 }}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="project-row-footer">
                  <div className="project-row-tech">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        style={{
                          background: 'rgba(56, 189, 248, 0.08)',
                          border: '1px solid rgba(56, 189, 248, 0.22)',
                          padding: '3px 9px',
                          borderRadius: 999,
                          fontSize: 12,
                          color: '#7dd3fc',
                          fontWeight: 500,
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="project-row-actions">
                    <motion.a
                      href={p.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.96 }}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        background: 'rgba(255,255,255,0.05)',
                        color: '#7dd3fc',
                        padding: '7px 14px',
                        borderRadius: 8,
                        fontSize: 13,
                        fontWeight: 600,
                        border: '1px solid rgba(56, 189, 248, 0.25)',
                        textDecoration: 'none',
                      }}
                    >
                      <Github size={14} /> {p.codeLabel || 'GitHub'}
                    </motion.a>
                    {p.live && (
                      <motion.a
                        href={p.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.96 }}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 6,
                          background: 'linear-gradient(90deg, #0066cc, #06b6d4)',
                          color: '#fff',
                          padding: '7px 14px',
                          borderRadius: 8,
                          fontSize: 13,
                          fontWeight: 600,
                          textDecoration: 'none',
                        }}
                      >
                        <ExternalLink size={14} /> {p.liveLabel || 'Live Demo'}
                      </motion.a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
