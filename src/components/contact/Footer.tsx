import "./Footer.css";

import {
  FaGithub,
  FaLinkedin,
  FaHeart,
  FaArrowUp,
} from "react-icons/fa";

import { SiLeetcode } from "react-icons/si";

import { personal } from "../../data/personal";

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-left">

          <h2>
            {personal.shortName}
            <span>Verse</span>
          </h2>

          <p>
            Software Engineer • Full Stack Developer • Java Developer
          </p>

          <div className="footer-social">

            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href={personal.linkedin}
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

        <div className="footer-right">

          <button
            onClick={scrollTop}
            className="top-btn"
          >
            <FaArrowUp />
          </button>

        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © {year} Mohd Azeem Khan.
          Made with
          <FaHeart className="heart" />
          using React & TypeScript.
        </p>

      </div>

    </footer>
  );
}