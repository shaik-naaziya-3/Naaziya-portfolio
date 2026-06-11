import { useState } from "react";

export default function Highlights() {
  const highlights = [
    {
      title: "🥇 1st Prize - 10m Pistol Shooting",
      image: "/certificates/pistol.jpg",
    },
    {
      title: "🇩🇪 German A1 Certificate",
      image: "/certificates/german.jpg",
    },
    {
      title: "🥈 TECHNOVA 2025",
      image: "/certificates/technova.jpg",
    },
  ];

  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="content-card">
      <h1>Highlights</h1>

      <div className="highlight-list">
        {highlights.map((item) => (
          <button
            key={item.title}
            className="highlight-btn"
            onClick={() => setSelectedImage(item.image)}
          >
            {item.title}
          </button>
        ))}
      </div>

      {selectedImage && (
        <div
          className="modal"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage}
              alt="Certificate"
            />

            <button
              className="close-btn"
              onClick={() => setSelectedImage(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}