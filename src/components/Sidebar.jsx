import { FaGithub, FaLinkedin, FaCode } from "react-icons/fa";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <img
        src="/profile.jpeg"
        alt="Profile"
        className="profile-pic"
      />

      <h2>Shaik Naaziya</h2>

      <p className="role">
        AI & Data Science Student
      </p>

      <div className="info">
        <p>📍 Bhimavaram</p>
        <p>📧 naaziyashaik@gmail.com</p>
      </div>

      <div className="socials">
        <a
          href="https://github.com/shaik-naaziya-3"
          target="_blank"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/naaziya-shaik-1639b0322"
          target="_blank"
        >
          <FaLinkedin />
        </a>

        <a
          href="https://leetcode.com/u/Naaziya_369/"
          target="_blank"
        >
          <FaCode />
        </a>
      </div>
    </div>
  );
}