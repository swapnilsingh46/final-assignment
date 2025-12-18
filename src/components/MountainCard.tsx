// Author: Swapnil Bhandari
// Final Assignment


import React from "react";
import { Mountain } from "../data";

interface Props {
  mountain: Mountain;
}

const getDifficulty = (height: number) => {
  if (height > 7000) return "Extreme";
  if (height > 4000) return "Hard";
  return "Moderate";
};

const badgeColor = (difficulty: string) => {
  switch (difficulty) {
    case "Extreme":
      return "danger";
    case "Hard":
      return "warning";
    default:
      return "success";
  }
};

const MountainCard: React.FC<Props> = ({ mountain }) => {
  const difficulty = getDifficulty(mountain.height);

  return (
    <div className="card m-3 shadow" style={{ width: "18rem" }}>
      <div className="card-body">
        <h5 className="card-title">{mountain.name}</h5>
        <h6 className="card-subtitle mb-2 text-muted">
          {mountain.height} m
        </h6>
        <p className="card-text">{mountain.description}</p>
        <span className={`badge bg-${badgeColor(difficulty)}`}>
          {difficulty}
        </span>
      </div>
    </div>
  );
};

export default MountainCard;
