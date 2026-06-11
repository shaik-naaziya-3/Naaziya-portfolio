import { useState } from "react";

export default function Projects() {
  const projects = [
    {
      title: "Phishing URL Detector",
      description:
        "Built a machine learning-powered cybersecurity application to detect phishing websites using URL-based feature engineering. Implemented classification algorithms to identify malicious URLs and developed a user-friendly interface for real-time predictions.",
      tech:
        "Python • Scikit-learn • Pandas • HTML • CSS",
      github:
        "https://github.com/shaik-naaziya-3/phishing-url-detector",
    },

    {
      title: "Polling Application",
      description:
        "Developed a full-stack polling platform that enables users to create polls, cast votes, and view live results. Designed RESTful APIs and integrated a responsive frontend with MongoDB-backed data storage.",
      tech:
        "Node.js • Express.js • MongoDB • JavaScript",
      github:
        "https://github.com/shaik-naaziya-3/polling-app",
    },

    {
      title: "House Price Prediction",
      description:
        "Created a predictive machine learning model to estimate house prices based on property features. Performed data preprocessing, model training, and evaluation to provide accurate predictions.",
      tech:
        "Python • Pandas • Scikit-learn",
      github: "#",
    },
  ];

  const [selectedProject, setSelectedProject] =
    useState(projects[0]);

  return (
    <div className="content-card">
      <h1>Projects</h1>

      <div className="project-list">
        {projects.map((project) => (
          <button
            key={project.title}
            className="project-tab"
            onClick={() =>
              setSelectedProject(project)
            }
          >
            {project.title}
          </button>
        ))}
      </div>

      <div className="project-details">
        <h2>{selectedProject.title}</h2>

        <p>{selectedProject.description}</p>

        <p className="tech">
          {selectedProject.tech}
        </p>

        <a
          href={selectedProject.github}
          target="_blank"
          rel="noreferrer"
          className="project-btn"
        >
          View on GitHub
        </a>
      </div>
    </div>
  );
}