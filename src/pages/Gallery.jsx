import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import "./Gallery.css";

const POSTS = [
  {
    id: 101,
    category: "events",
    badge: "24-Hour Hackathon • Finalist",
    title: "PRAGYAN 2K26 — Phase 2 (24-Hour Innovation Sprint)",
    date: "24–25 October 2026 • Sanjivani University",
    featured: true,
    caption:
      "Representing Team Coders (25EAED) as Grand Finalists during the intense 24-hour National-Level Hackathon themed \"Innovation & Entrepreneurship for the SDGs 2030\" at Sanjivani University, Kopargaon.",
    photos: [
      {
        src: "/gallery/pragyan-hackathon-team.jpg",
        label: "Team Coders (25EAED) building during the 24-hour sprint",
      },
      {
        src: "/gallery/pragyan-hackathon-stage.jpg",
        label: "PRAGYAN 2K26 National-Level Hackathon Auditorium Stage",
      },
    ],
  },
  {
    id: 1,
    category: "college",
    badge: "Leadership",
    title: "Head of Social Media Team",
    date: "D. Y. Patil Polytechnic, Pune",
    caption:
      "Leading creative media strategy, campus event coverage, and digital outreach at D. Y. Patil Polytechnic, Pune.",
    photos: [
      {
        src: "/gallery/social_media_team.jpg",
        label: "Social Media Team at D. Y. Patil Polytechnic",
      },
    ],
  },
  {
    id: 2,
    category: "college",
    badge: "Academics",
    title: "Final Year AI & ML Project Submission",
    date: "D. Y. Patil Campus, Ambi",
    caption:
      "Final Year Artificial Intelligence & Machine Learning project report submission at D. Y. Patil Polytechnic Campus, Ambi, Pune.",
    photos: [
      {
        src: "/gallery/college_project.jpg",
        label: "Final Year AI & ML Project Report Submission",
      },
    ],
  },
  {
    id: 6,
    category: "events",
    badge: "Competitions",
    title: "Technical Competitions & Presentations",
    date: "2025 – 2026",
    caption:
      "State-level project competition participation at TECHNOTSAV-2K26 and 4th Rank award at Pimpri Chinchwad Polytechnic.",
    photos: [
      {
        src: "/certs/technotsav.jpg",
        label: "TECHNOTSAV-2K26 State-Level Project Competition",
      },
      {
        src: "/certs/pimpri-chinchwad.jpeg",
        label: "4th Rank – Innovative Idea Presentation",
      },
    ],
  },
  {
    id: 3,
    category: "travel",
    badge: "Travel",
    title: "Prem Mandir, Vrindavan",
    date: "Spiritual Journey",
    caption:
      "Spiritual journey and serene architecture at Prem Mandir, Vrindavan.",
    photos: [
      {
        src: "/gallery/vrindavan.jpg",
        label: "Prem Mandir, Vrindavan",
      },
    ],
  },
  {
    id: 4,
    category: "travel",
    badge: "Trekking",
    title: "Sahyadri Monsoon Fort Treks",
    date: "Maharashtra",
    caption:
      "Monsoon trek across Maharashtra's historic forts and misty peaks.",
    photos: [
      {
        src: "/gallery/fort_trek.jpg",
        label: "Historic Fort Trek",
      },
      {
        src: "/gallery/misty_hills.jpg",
        label: "Misty Peaks",
      },
    ],
  },
  {
    id: 5,
    category: "travel",
    badge: "Expedition",
    title: "Coastal Sea Fort Exploration",
    date: "Konkan Coast",
    caption: "Coastal expedition and sea fort exploration.",
    photos: [
      {
        src: "/gallery/beach_fort.jpg",
        label: "Coastal Sea Fort",
      },
    ],
  },
];

const TABS = [
  { key: "all", label: "All Highlights" },
  { key: "events", label: "Hackathons & Events" },
  { key: "college", label: "College & Leadership" },
  { key: "travel", label: "Travel & Expeditions" },
];

const pageVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Gallery() {
  const [tab, setTab] = useState("all");
  const [zoom, setZoom] = useState({ img: null, post: null, index: 0 });

  const filteredPosts =
    tab === "all" ? POSTS : POSTS.filter((p) => p.category === tab);

  const openZoom = (post, index) =>
    setZoom({ img: post.photos[index], post, index });

  const closeZoom = () => setZoom({ img: null, post: null, index: 0 });

  const nextImage = () => {
    if (!zoom.post) return;
    const nextIndex = (zoom.index + 1) % zoom.post.photos.length;
    setZoom({ ...zoom, img: zoom.post.photos[nextIndex], index: nextIndex });
  };

  const prevImage = () => {
    if (!zoom.post) return;
    const prevIndex =
      (zoom.index - 1 + zoom.post.photos.length) % zoom.post.photos.length;
    setZoom({ ...zoom, img: zoom.post.photos[prevIndex], index: prevIndex });
  };

  useEffect(() => {
    if (!zoom.img) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeZoom();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  return (
    <motion.section
      className="gallery-container"
      variants={pageVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="gallery-header">
        <h2 className="gallery-title">Gallery & Moments</h2>
        <p className="gallery-subtitle">
          Highlights from 24-hour national hackathons, college leadership,
          technical competitions, and travel expeditions.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="tab-buttons">
        {TABS.map((t) => (
          <motion.button
            key={t.key}
            className={`tab ${tab === t.key ? "active" : ""}`}
            onClick={() => setTab(t.key)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            {t.label}
          </motion.button>
        ))}
      </div>

      {/* Gallery Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          className="post-feed"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.35 }}
        >
          {filteredPosts.map((post) => (
            <motion.div
              key={post.id}
              className={`post-card ${post.featured ? "featured" : ""}`}
              whileHover={{ y: -4 }}
            >
              <div>
                <div className="post-meta-row">
                  <span className="post-badge">{post.badge}</span>
                  <span className="post-date">{post.date}</span>
                </div>
                <h3 className="post-title">{post.title}</h3>
                <p className="caption">{post.caption}</p>
              </div>

              <div
                className={`photo-grid ${
                  post.photos.length > 1 ? "multi" : "single"
                }`}
              >
                {post.photos.map((photo, i) => (
                  <motion.div
                    key={photo.src}
                    className="photo-item"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 260 }}
                    onClick={() => openZoom(post, i)}
                  >
                    <img src={photo.src} alt={photo.label} />
                    <span className="photo-hover-label">{photo.label}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Lightbox Zoom Overlay */}
      <AnimatePresence>
        {zoom.img && (
          <motion.div
            className="zoom-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeZoom}
          >
            <motion.img
              key={zoom.img.src}
              src={zoom.img.src}
              alt={zoom.img.label}
              className="zoom-img"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            />

            <div className="zoom-caption-bar" onClick={(e) => e.stopPropagation()}>
              <span>{zoom.img.label}</span>
              {zoom.post?.photos.length > 1 && (
                <span className="zoom-counter">
                  ({zoom.index + 1} / {zoom.post.photos.length})
                </span>
              )}
            </div>

            {zoom.post?.photos.length > 1 && (
              <>
                <button
                  className="nav-btn left"
                  onClick={(e) => {
                    e.stopPropagation();
                    prevImage();
                  }}
                  aria-label="Previous photo"
                >
                  <ChevronLeft size={28} />
                </button>
                <button
                  className="nav-btn right"
                  onClick={(e) => {
                    e.stopPropagation();
                    nextImage();
                  }}
                  aria-label="Next photo"
                >
                  <ChevronRight size={28} />
                </button>
              </>
            )}
            <button
              className="close-btn"
              onClick={closeZoom}
              aria-label="Close zoom overlay"
            >
              <X size={24} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
