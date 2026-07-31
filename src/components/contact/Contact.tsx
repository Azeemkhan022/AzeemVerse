import "./Contact.css";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

import ContactCard from "./ContactCard";
import { contact } from "../../data/contact";

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);

  const [loading, setLoading] = useState(false);

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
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
    <section className="contact" id="contact">
      <div className="contact-container">
        <p className="section-tag">CONTACT</p>

        <h2 className="contact-title">
          Let's Build Something Amazing
        </h2>

        <div className="contact-grid">
          <ContactCard title="Email" value={contact.email} />
          <ContactCard title="Phone" value={contact.phone} />
          <ContactCard title="Location" value={contact.location} />
        </div>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="contact-form"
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
            placeholder="Your Message"
            required
          />

          <button
            type="submit"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>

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

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=azeem.khan02207@gmail.com"
            target="_blank"
            rel="noreferrer"
          >
            <FaEnvelope />
          </a>
        </div>
      </div>
    </section>
  );
}