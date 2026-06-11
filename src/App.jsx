import { useState } from "react";

import Sidebar from "./components/Sidebar";
import About from "./components/About";
import Resume from "./components/Resume";
import Projects from "./components/Projects";
import Highlights from "./components/Highlights";
import Contact from "./components/Contact";

import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("About");

  const renderContent = () => {
    switch (activeTab) {
      case "About":
        return <About />;

      case "Resume":
        return <Resume />;

      case "Projects":
        return <Projects />;

      case "Highlights":
        return <Highlights />;;

      case "Contact":
        return <Contact />;

      default:
        return <About />;
    }
  };

  return (
    <div className="container">
      <Sidebar />

      <div className="main-content">
        <div className="tabs">
          {[
            "About",
            "Resume",
            "Projects",
            "Highlights",
            "Contact",
          ].map((tab) => (
            <button
              key={tab}
              className={
                activeTab === tab
                  ? "tab active-tab"
                  : "tab"
              }
              onClick={() =>
                setActiveTab(tab)
              }
            >
              {tab}
            </button>
          ))}
        </div>

        {renderContent()}
      </div>
    </div>
  );
}

export default App;