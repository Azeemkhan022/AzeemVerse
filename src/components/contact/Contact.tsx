import "./Contact.css";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";

import { SiLeetcode } from "react-icons/si";

import ContactCard from "./ContactCard";
import { contact } from "../../data/contact";

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);

  const [loading, setLoading] = useState(false);

  const sendEmail = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!form.current) return;

    setLoading(true);

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      alert("✅ Message Sent Successfully!");

      form.current.reset();
    } catch (error) {
      console.error(error);
      alert("❌ Failed to send message.");
    }

    setLoading(false);
  };

  return (
    <section
      className="contact"
      id="contact"
    >
      {/* Background Glow */}

      <div className="contact-blur contact-blur-left"></div>
      <div className="contact-blur contact-blur-right"></div>

      <div className="contact-container">

        <motion.p
          className="section-tag"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          CONTACT
        </motion.p>

        <motion.h2
          className="contact-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: .2 }}
          viewport={{ once: true }}
        >
          Let's Build Something Amazing Together
        </motion.h2>

        <motion.p
          className="contact-subtitle"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: .4 }}
          viewport={{ once: true }}
        >
          I'm always open to discussing internships,
          freelance opportunities, collaborations,
          and software engineering roles.
        </motion.p>

        <div className="contact-wrapper">

          {/* LEFT */}

          <div className="contact-left">

            <ContactCard
              icon={<FaEnvelope />}
              title="Email"
              value={contact.email}
            />

            <ContactCard
              icon={<FaPhoneAlt />}
              title="Phone"
              value={contact.phone}
            />

            <ContactCard
              icon={<FaMapMarkerAlt />}
              title="Location"
              value={contact.location}
            />

            <div className="social-links">

              <a
                href="https://github.com/Azeemkhan022"
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/azeemkh022/"
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://leetcode.com/u/Mohd_Azeem_Khan/"
                target="_blank"
                rel="noreferrer"
              >
                <SiLeetcode />
              </a>

            </div>

          </div>

          {/* RIGHT */}

          <motion.form
            ref={form}
            onSubmit={sendEmail}
            className="contact-form"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >

            <input
              type="text"
              name="user_name"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              name="user_email"
              placeholder="Your Email"
              required
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
            />

            <textarea
              rows={6}
              name="message"
              placeholder="Write your message..."
              required
            />

            <button
              type="submit"
              disabled={loading}
            >
              {loading
                ? "Sending..."
                : "Send Message 🚀"}
            </button>

          </motion.form>

        </div>

      </div>
    </section>
  );
}