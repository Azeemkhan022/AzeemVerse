import { useEffect, useState } from "react";
import {
  FaBars,
  FaTimes,
  FaDownload,
  FaMoon,
  FaSun,
} from "react-icons/fa";

import { useTheme } from "../../context/ThemeContext";

import "./Navbar.css";

const navLinks = [
  { name: "Home", id: "hero" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Certificates", id: "certificates" },
  { name: "Projects", id: "projects" },
  { name: "Journey", id: "timeline" },
  { name: "Contact", id: "contact" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  const [active, setActive] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        threshold: 0.55,
      }
    );

    sections.forEach((section) =>
      observer.observe(section)
    );

    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () => {
      observer.disconnect();
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  const closeMenu = () =>
    setMenuOpen(false);

  return (
    <header
      className={`navbar ${
        scrolled
          ? "navbar-scroll"
          : ""
      }`}
    >
      <a
        href="#hero"
        className="logo"
      >
        <span>Azeem</span>Verse
      </a>

      <nav
        className={
          menuOpen
            ? "nav nav-open"
            : "nav"
        }
      >
        {navLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={
              active === link.id
                ? "active-link"
                : ""
            }
            onClick={closeMenu}
          >
            {link.name}
          </a>
        ))}
      </nav>

      <div className="navbar-right">
        <button
          className="theme-btn"
          onClick={toggleTheme}
        >
          {theme === "dark" ? (
            <FaSun />
          ) : (
            <FaMoon />
          )}
        </button>

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="resume-btn"
        >
          <FaDownload />
          Resume
        </a>

        <button
          className="menu-btn"
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
        >
          {menuOpen ? (
            <FaTimes />
          ) : (
            <FaBars />
          )}
        </button>
      </div>
    </header>
  );
}