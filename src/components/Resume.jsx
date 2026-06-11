export default function Resume() {
  return (
    <div className="content-card">
      <h1>Resume</h1>

      <h2>Education</h2>
      <p>
        <strong>B.Tech - CSE (AI & DS)</strong>
        <br />
        Shri Vishnu Engineering College for Women
        <br />
        2024 - 2028 | CGPA: 9.30
      </p>

      <h2>Experience</h2>
      <p>
        <strong>Data Science Intern - Geonixa</strong>
        <br />
        2025 - Present
      </p>

      <h2>Skills</h2>

      <ul>
        <li>Python</li>
        <li>Java</li>
        <li>Machine Learning</li>
        <li>Power BI</li>
        <li>Node.js</li>
        <li>MongoDB</li>
      </ul>

      <a
        href="/resume.pdf"
        target="_blank"
        rel="noreferrer"
        className="resume-btn"
      >
        View My Resume
      </a>
    </div>
  );
}