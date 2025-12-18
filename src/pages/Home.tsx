// Author: Swapnil Bhandari
// Final Assignment


import React from "react";

const Home: React.FC = () => {
  return (
    <div
      className="text-light text-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(https://destinationmanagementinc.com/wp-content/uploads/bfi_thumb/beautiful-machhapuchre-himalayas-himalayas-destination-management-inc-best-adventure-trip-photos-dmi-nepal-ngq4fcuufjpw9uhmv4iiv7ehcrbizwwpxzcd1ivflo.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "90vh",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div className="container">
        <h1 className="display-4 fw-bold">
          Mountains of My Childhood
        </h1>
        <p className="lead mt-3">
          Growing up in Nepal, these mountains shaped my imagination,
          curiosity, and respect for nature.
        </p>
      </div>
    </div>
  );
};

export default Home;
