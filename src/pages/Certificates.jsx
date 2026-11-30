import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, ExternalLink, FileText, X } from "lucide-react";

const CERTIFICATES = [
  {
    id: "autodefencex-copyright",
    group: "tech",
    badge: "Copyright • Registered",
    title: "Copyright Registration Certificate – AutoDefenceX",
    org: "Copyright Office, Government of India (Intellectual Property India)",
    details:
      "Certificate No: SW-2026024301 • Application No: SW-5465/2026-CO • Sole Owner: Borade Kartik Shankar • Stack: Python, JS, React",
    date: "06 November 2026",
    img: "/certs/autodefencex-copyright.jpg",
    pdf: "/certs/autodefencex-copyright.pdf",
    isPortrait: true,
  },
  {
    id: "pragyan-phase2-finalist",
    group: "hackathon",
    badge: "Hackathon • Grand Finalist",
    title: "PRAGYAN 2K26 – Phase 2: Finalist (Certificate of Merit)",
    org: "Sanjivani University, Kopargaon • School of Commerce & Management, IIC & EDC",
    details:
      '24-Hour Innovation Sprint (Phase 2) • National-Level Hackathon ("Innovation & Entrepreneurship for the SDGs 2030") • Team Coders - 25EAED • ID: SU/SCM/PRAG/26/P2/215',
    date: "24–25 October 2026",
    img: "/certs/pragyan-phase2-finalist.jpg",
    pdf: "/certs/pragyan-phase2-finalist.pdf",
  },
  {
    id: "pragyan-phase1-selected",
    group: "hackathon",
    badge: "Hackathon • Phase 1 Selected",
    title: "PRAGYAN 2K26 – Phase 1: Selected (Certificate of Participation)",
    org: "Sanjivani University, Kopargaon • School of Commerce & Management, IIC & EDC",
    details:
      'Phase 1 (Online Mode) • National-Level Hackathon ("Innovation & Entrepreneurship for the SDGs 2030") • Team Coders - E003AA • ID: SU/SCM/PRAG/26/P1/297',
    date: "October 2026",
    img: "/certs/pragyan-phase1.jpg",
    pdf: "/certs/pragyan-phase1.pdf",
  },
  {
    id: "irjet-publication",
    group: "tech",
    badge: "Research Publication",
    title: "IRJET Certificate of Publication – AutoDefenceX",
    org: "International Research Journal of Engineering and Technology (IRJET)",
    details: "Volume 13, Issue 03 • Paper ID: 22",
    date: "March 2026",
    img: "/certs/irjet-publication.jpeg",
  },
  {
    id: "technotsav-2k26",
    group: "hackathon",
    badge: "State-Level Competition",
    title: "TECHNOTSAV-2K26 – Certificate of Achievement",
    org: "Siddhant College of Engineering (AI & ML Dept in association with MTC Group)",
    details: "State-Level Project Competition",
    date: "16 February 2026",
    img: "/certs/technotsav.jpg",
  },
  {
    id: "mastercard-cyber",
    group: "tech",
    badge: "Cybersecurity",
    title: "Mastercard Cybersecurity Simulation",
    org: "Mastercard",
    details: "Practical Security Awareness & Threat Simulation",
    date: "2025",
    img: "/certs/cert1.svg",
  },
  {
    id: "codingseekho-cyber",
    group: "tech",
    badge: "Cybersecurity",
    title: "CodingSeekho Cyber Security Certificate",
    org: "CodingSeekho",
    details: "Verified Cybersecurity Certification",
    date: "Verified Certificate",
    img: "/certs/non.png",
  },
  {
    id: "pcp-idea-4th",
    group: "other",
    badge: "4th Rank",
    title: "4th Rank – Innovative Idea Presentation",
    org: "Pimpri Chinchwad Polytechnic",
    details: "Technical Event 2024–25",
    date: "28 February 2025",
    img: "/certs/pimpri-chinchwad.jpeg",
  },
  {
    id: "elevate-lab-intern",
    group: "other",
    badge: "Internship",
    title: "Internship Certificate – Elevate Lab Cyber Security Intern",
    org: "Elevate Lab",
    details: "Cyber Security Internship Completion",
    date: "2024",
    img: "/certs/cert2.svg",
  },
];

const TABS = [
  { key: "all", label: "All" },
  { key: "tech", label: "Tech & IP" },
  { key: "hackathon", label: "Hackathons & Events" },
  { key: "other", label: "Others" },
];

export default function Certificates() {
  const [tab, setTab] = useState("all");
  const [selectedCert, setSelectedCert] = useState(null);

  const visibleCerts =
    tab === "all"
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.group === tab);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section className="container" style={{ padding: "40px 0" }}>
      <div
        className="card"
        style={{
          background:
            "linear-gradient(160deg, rgba(17, 24, 39, 0.72), rgba(10, 12, 20, 0.92))",
          border: "1px solid rgba(56, 189, 248, 0.16)",
          borderRadius: 18,
          padding: "28px 24px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <div>
            <h2
              style={{
                fontSize: "1.9rem",
                color: "#fff",
                margin: "0 0 6px 0",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <Award size={26} color="#38bdf8" />
              <span>Certificates & Intellectual Property</span>
            </h2>
            <p className="lead" style={{ color: "#94a3b8", margin: 0 }}>
              Verified copyright registration, national-level hackathons,
              research publications, and technical credentials.
            </p>
          </div>
          <span
            style={{
              fontSize: 13,
              color: "#5eead4",
              background: "rgba(0, 255, 200, 0.08)",
              border: "1px solid rgba(0, 255, 200, 0.25)",
              padding: "4px 12px",
              borderRadius: 999,
              fontWeight: 600,
            }}
          >
            {visibleCerts.length} Credentials
          </span>
        </div>

        {/* Tabs */}
        <div
          style={{
            display: "flex",
            gap: 10,
            marginTop: 20,
            flexWrap: "wrap",
          }}
        >
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={tab === t.key ? "tab active" : "tab"}
              style={{
                padding: "8px 18px",
                borderRadius: 999,
                border:
                  tab === t.key
                    ? "1px solid rgba(56, 189, 248, 0.6)"
                    : "1px solid rgba(255, 255, 255, 0.1)",
                cursor: "pointer",
                background:
                  tab === t.key
                    ? "linear-gradient(90deg, #0055bb, #0099ff)"
                    : "rgba(255, 255, 255, 0.04)",
                color: tab === t.key ? "#fff" : "#cbd5e1",
                fontWeight: 600,
                fontSize: 13,
                transition: "all 0.25s ease",
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Certificates Grid */}
        <div
          className="certs-grid"
          style={{
            marginTop: 28,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 20,
          }}
        >
          <AnimatePresence mode="popLayout">
            {visibleCerts.map((c, idx) => (
              <motion.div
                key={c.id}
                layout
                className="cert card"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                whileHover={{
                  y: -4,
                  boxShadow: "0 12px 30px rgba(0, 140, 255, 0.22)",
                }}
                style={{
                  background: "rgba(15, 23, 42, 0.65)",
                  border: "1px solid rgba(56, 189, 248, 0.14)",
                  borderRadius: 14,
                  padding: 16,
                  color: "#fff",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 12,
                }}
              >
                <div>
                  <div
                    onClick={() => setSelectedCert(c)}
                    style={{
                      position: "relative",
                      borderRadius: 10,
                      overflow: "hidden",
                      marginBottom: 12,
                      cursor: "pointer",
                      background: "#070b14",
                      border: "1px solid rgba(255,255,255,0.06)",
                    }}
                  >
                    <img
                      src={c.img}
                      alt={c.title}
                      style={{
                        width: "100%",
                        height: 190,
                        objectFit: "cover",
                        objectPosition: c.isPortrait ? "top center" : "center",
                        display: "block",
                      }}
                    />
                    <span
                      style={{
                        position: "absolute",
                        top: 10,
                        left: 10,
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: "0.04em",
                        textTransform: "uppercase",
                        background: "rgba(5, 10, 20, 0.85)",
                        color: "#5eead4",
                        border: "1px solid rgba(0, 255, 200, 0.35)",
                        padding: "3px 9px",
                        borderRadius: 999,
                        backdropFilter: "blur(6px)",
                      }}
                    >
                      {c.badge}
                    </span>
                  </div>

                  <strong
                    style={{
                      fontSize: 16,
                      color: "#f8fafc",
                      display: "block",
                      lineHeight: 1.4,
                    }}
                  >
                    {c.title}
                  </strong>
                  <div
                    style={{
                      fontSize: 13,
                      color: "#38bdf8",
                      fontWeight: 500,
                      marginTop: 4,
                      lineHeight: 1.45,
                    }}
                  >
                    {c.org}
                  </div>
                  {c.details && (
                    <div
                      style={{
                        fontSize: 12,
                        color: "#94a3b8",
                        marginTop: 6,
                        lineHeight: 1.5,
                      }}
                    >
                      {c.details}
                    </div>
                  )}
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 10,
                    paddingTop: 8,
                    borderTop: "1px solid rgba(255, 255, 255, 0.06)",
                  }}
                >
                  <span style={{ fontSize: 12, color: "#cbd5e1", fontWeight: 500 }}>
                    {c.date}
                  </span>

                  <div style={{ display: "flex", gap: 8 }}>
                    <button
                      className="btn"
                      onClick={() => setSelectedCert(c)}
                      style={{
                        background: "linear-gradient(90deg, #0055bb, #0088ee)",
                        border: "none",
                        color: "white",
                        borderRadius: 8,
                        padding: "6px 14px",
                        cursor: "pointer",
                        fontSize: 13,
                      }}
                    >
                      View
                    </button>
                    {c.pdf && (
                      <a
                        href={c.pdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 5,
                          background: "rgba(56, 189, 248, 0.1)",
                          border: "1px solid rgba(56, 189, 248, 0.3)",
                          color: "#7dd3fc",
                          borderRadius: 8,
                          padding: "6px 12px",
                          fontSize: 13,
                          fontWeight: 600,
                          textDecoration: "none",
                        }}
                      >
                        <FileText size={14} />
                        <span>PDF</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Modal Preview */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            className="modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(3, 6, 15, 0.88)",
              backdropFilter: "blur(8px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: 20,
              zIndex: 1000,
            }}
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                position: "relative",
                maxWidth: 960,
                width: "100%",
                maxHeight: "90vh",
                background: "#0b1120",
                border: "1px solid rgba(56, 189, 248, 0.25)",
                borderRadius: 16,
                padding: 18,
                display: "flex",
                flexDirection: "column",
                gap: 12,
                boxShadow: "0 24px 60px rgba(0, 0, 0, 0.7)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: 12,
                }}
              >
                <div>
                  <h3 style={{ margin: 0, fontSize: 18, color: "#f8fafc" }}>
                    {selectedCert.title}
                  </h3>
                  <p
                    style={{
                      margin: "4px 0 0",
                      fontSize: 13,
                      color: "#38bdf8",
                    }}
                  >
                    {selectedCert.org} • {selectedCert.date}
                  </p>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  {selectedCert.pdf && (
                    <a
                      href={selectedCert.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        background: "rgba(56, 189, 248, 0.14)",
                        border: "1px solid rgba(56, 189, 248, 0.35)",
                        color: "#7dd3fc",
                        borderRadius: 8,
                        padding: "6px 12px",
                        fontSize: 13,
                        fontWeight: 600,
                        textDecoration: "none",
                      }}
                    >
                      <ExternalLink size={14} />
                      <span>Open PDF</span>
                    </a>
                  )}
                  <button
                    onClick={() => setSelectedCert(null)}
                    aria-label="Close preview"
                    style={{
                      background: "rgba(255,255,255,0.08)",
                      border: "1px solid rgba(255,255,255,0.14)",
                      color: "#fff",
                      borderRadius: 8,
                      padding: 6,
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              <div
                style={{
                  overflow: "auto",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  background: "#050811",
                  borderRadius: 10,
                  padding: 8,
                }}
              >
                <img
                  src={selectedCert.img}
                  alt={selectedCert.title}
                  style={{
                    maxWidth: "100%",
                    maxHeight: "72vh",
                    objectFit: "contain",
                    borderRadius: 8,
                  }}
                />
              </div>

              {selectedCert.details && (
                <p style={{ margin: 0, fontSize: 13, color: "#94a3b8" }}>
                  {selectedCert.details}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
