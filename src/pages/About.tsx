import React from "react";

const About: React.FC = () => {
  return (
    <div className="container py-5">
      <h1>About This Project</h1>
      <p className="mt-3">
        This application was developed as a final React + TypeScript project.
        It combines data handling, routing, UI design, and personal storytelling.
      </p>
      <p>
        All data is stored temporarily in memory and browser local storage.
        No backend or database is used.
      </p>
    </div>
  );
};

export default About;
