const certificates = [
  {
    title: "Programming Using Java",
    image: "/certificates/java.jpg",
  },

  {
    title: "CodeChef Problem Solving",
    image: "/certificates/codechef.jpg",
  },

  {
    title: "Power BI",
    image: "/certificates/powerbi.jpg",
  },


  {
    title: "Generative AI",
    image: "/certificates/genai.jpg",
  },
  {
  title: "TECHNOVA 2025 - IQ-TRIVIA (2nd Position)",
  image: "/certificates/technova.jpeg",
  },
  
  {
    title: "German A1 Certification",
    image: "/certificates/german.jpg",
  },

  {
    title: "1st Prize - 10m Pistol Shooting",
    image: "/certificates/pistol.jpg",
  },

];

export default function Certifications() {
  return (
    <div className="content-card">
      <h1>Certifications</h1>

      <div className="certificate-grid">
        {certificates.map((certificate, index) => (
          <div className="certificate-card" key={index}>
            <img
              src={certificate.image}
              alt={certificate.title}
            />

            <h3>{certificate.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}