import React from "react";
import MountainCard from "../components/MountainCard";
import { mountainsData } from "../data";

const Gallery: React.FC = () => {
  const avgHeight =
    mountainsData.reduce((sum, m) => sum + m.height, 0) /
    mountainsData.length;

  return (
    <div className="container py-5">
      <h1 className="mb-4">Mountain Gallery</h1>

      <div className="row text-center mb-4">
        <div className="col">
          <h3>{mountainsData.length}</h3>
          <p>Total Mountains</p>
        </div>
        <div className="col">
          <h3>{Math.round(avgHeight)} m</h3>
          <p>Average Height</p>
        </div>
        <div className="col">
          <h3>🇳🇵</h3>
          <p>Nepal Himalayas</p>
        </div>
      </div>

      <div className="d-flex flex-wrap justify-content-center">
        {mountainsData.map(m => (
          <MountainCard key={m.id} mountain={m} />
        ))}
      </div>
    </div>
  );
};

export default Gallery;
