import React, { useState } from "react";
import { motion } from "framer-motion";

import githubLogo from "../../public/github.png";
import linkedinLogo from "../../public/linkedin.png";
import gmailLogo from "../../public/gmail.png";
import whatsappLogo from "../../public/whatsapp.png";
import instagramLogo from "../../public/insta.png";
import facebookLogo from "../../public/facebook.png";

const RECIPIENT_EMAIL = (
  import.meta.env.VITE_CONTACT_EMAIL || "kartikborade8010@gmail.com"
).trim();
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`;

const STATUS_COLORS = {
  success: "#00ffc8",
  warning: "#facc15",
  error: "#f87171",
  info: "#0ff",
};

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    contact: "",
    subject: "",
    message: "",
    _honey: "",
  });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const name = form.name.trim();
    const contact = form.contact.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (!name || !contact || !subject || !message) {
      setStatus({ type: "warning", text: "⚠️ Please fill in all fields." });
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isEmail = emailPattern.test(contact);
    const digitsOnly = contact.replace(/\D/g, "");
    const isPhone =
      /^\+?[\d\s\-().]+$/.test(contact) &&
      digitsOnly.length >= 7 &&
      digitsOnly.length <= 15;

    if (!isEmail && !isPhone) {
      setStatus({
        type: "warning",
        text: "⚠️ Please enter a valid email address or phone number.",
      });
      return;
    }

    const payload = {
      name,
      contact,
      subject,
      message,
      submitted_at: new Date().toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        dateStyle: "medium",
        timeStyle: "short",
      }),
      _subject: `New Portfolio Enquiry: ${subject}`,
      _template: "table",
      _captcha: "false",
      _honey: form._honey,
    };

    if (isEmail) {
      payload.email = contact;
      payload._replyto = contact;
    }

    setIsSubmitting(true);
    setStatus({ type: "info", text: "Sending your enquiry..." });

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));
      const isSuccess =
        response.ok && (data.success === true || data.success === "true");

      if (isSuccess) {
        setStatus({
          type: "success",
          text: "✅ Message sent successfully! Thank you for reaching out.",
        });
        setForm({
          name: "",
          contact: "",
          subject: "",
          message: "",
          _honey: "",
        });
      } else {
        const msg = typeof data.message === "string" ? data.message : "";
        if (msg.toLowerCase().includes("activat")) {
          setStatus({
            type: "warning",
            text: `⚠️ One-time activation needed: please check ${RECIPIENT_EMAIL} and click the FormSubmit activation link.`,
          });
        } else {
          setStatus({
            type: "error",
            text:
              msg ||
              "❌ Failed to send message. Please try again or email directly.",
          });
        }
      }
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setStatus({
        type: "error",
        text: "❌ Network error while sending. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const quickLinks = [
    { img: githubLogo, title: "GitHub", link: "https://github.com/Kartikborade80" },
    {
      img: linkedinLogo,
      title: "LinkedIn",
      link: "https://www.linkedin.com/in/kartikborade/",
    },
    { img: gmailLogo, title: "Email", link: "mailto:kartikborade8010@gmail.com" },
    { img: whatsappLogo, title: "WhatsApp", link: "https://wa.me/message/PLRPNDIQLJFZH1" },
    { img: instagramLogo, title: "Instagram", link: "https://www.instagram.com/kb_kartikborade/" },
    { img: facebookLogo, title: "Facebook", link: "https://www.facebook.com/kartik.borade.545" },
  ];

  return (
    <section
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        background: "radial-gradient(circle at 25% 25%, rgba(0,255,200,0.08), transparent 80%)",
        color: "#fff",
        padding: "2rem 1.5rem 4rem",
        textAlign: "center",
      }}
    >
      <motion.h1
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        style={{
          fontSize: "2.6rem",
          margin: "1.5rem 0 0.5rem 0",
          background: "linear-gradient(90deg, var(--accent), var(--accent-2))",
          WebkitBackgroundClip: "text",
          color: "transparent",
        }}
      >
        Let’s Connect & Collaborate 🤝
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        style={{
          fontSize: "1.1rem",
          color: "rgba(255,255,255,0.8)",
          maxWidth: "700px",
          marginBottom: "2rem",
          lineHeight: 1.6,
        }}
      >
        Whether it’s a new project, a collaboration, or just to say hi — I’d love to hear from you!
      </motion.p>

      {/* 🌟 Quick Links */}
      <motion.div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "25px",
          marginBottom: "2.2rem",
        }}
      >
        {quickLinks.map((item, i) => (
          <motion.a
            key={i}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.15, rotate: 5 }}
            transition={{ type: "spring", stiffness: 250 }}
          >
            <motion.img
              src={item.img}
              alt={item.title}
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 3 + i * 0.3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "2px solid var(--accent)",
                background: "rgba(255,255,255,0.05)",
                padding: "8px",
              }}
            />
          </motion.a>
        ))}
      </motion.div>

      {/* 💌 Contact Form */}
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.9 }}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "14px",
          width: "100%",
          maxWidth: "500px",
        }}
      >
        <input
          type="text"
          name="_honey"
          value={form._honey}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          style={{ display: "none" }}
        />
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          disabled={isSubmitting}
          required
          aria-label="Your name"
          style={inputStyle}
        />
        <input
          type="text"
          name="contact"
          placeholder="Your Email or Phone"
          value={form.contact}
          onChange={handleChange}
          disabled={isSubmitting}
          required
          aria-label="Your contact info"
          style={inputStyle}
        />
        <input
          type="text"
          name="subject"
          placeholder="Subject"
          value={form.subject}
          onChange={handleChange}
          disabled={isSubmitting}
          required
          aria-label="Subject"
          style={inputStyle}
        />
        <textarea
          name="message"
          placeholder="Your Message..."
          value={form.message}
          onChange={handleChange}
          disabled={isSubmitting}
          required
          rows="5"
          aria-label="Your message"
          style={{ ...inputStyle, resize: "none" }}
        />
        <motion.button
          type="submit"
          disabled={isSubmitting}
          whileHover={isSubmitting ? undefined : { scale: 1.05 }}
          whileTap={isSubmitting ? undefined : { scale: 0.95 }}
          style={{
            padding: "12px",
            background: "linear-gradient(90deg, var(--accent), var(--accent-2))",
            border: "none",
            borderRadius: "8px",
            color: "#fff",
            fontWeight: "600",
            cursor: isSubmitting ? "not-allowed" : "pointer",
            opacity: isSubmitting ? 0.7 : 1,
          }}
        >
          {isSubmitting ? "⏳ Sending..." : "🚀 Send Message"}
        </motion.button>

        {/* Animated status */}
        {status.text && (
          <motion.p
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              marginTop: 10,
              color: STATUS_COLORS[status.type] || "#0ff",
              fontWeight: 500,
              lineHeight: 1.5,
            }}
          >
            {status.text}
          </motion.p>
        )}
      </motion.form>
    </section>
  );
}

const inputStyle = {
  padding: "12px",
  borderRadius: "8px",
  border: "none",
  background: "rgba(255,255,255,0.08)",
  color: "#fff",
  outline: "none",
};
