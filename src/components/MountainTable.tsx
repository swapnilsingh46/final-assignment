// Author: Swapnil Bhandari
// Final Assignment


import React, { useEffect, useState } from "react";
import { Mountain, mountainsData } from "../data";

const MountainTable: React.FC = () => {
  const [mountains, setMountains] = useState<Mountain[]>(() => {
    const saved = localStorage.getItem("mountains");
    return saved ? JSON.parse(saved) : mountainsData;
  });

  const [search, setSearch] = useState("");
  const [newMountain, setNewMountain] = useState({
    name: "",
    height: "",
    description: ""
  });

  useEffect(() => {
    localStorage.setItem("mountains", JSON.stringify(mountains));
  }, [mountains]);

  const addMountain = () => {
    if (!newMountain.name || !newMountain.height) return;

    const newEntry: Mountain = {
      id: Date.now(),
      name: newMountain.name,
      height: Number(newMountain.height),
      description: newMountain.description
    };

    setMountains([...mountains, newEntry]);
    setNewMountain({ name: "", height: "", description: "" });
  };

  const removeMountain = (id: number) => {
    setMountains(mountains.filter(m => m.id !== id));
  };

  const filteredMountains = mountains.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container py-5">
      <h2 className="mb-4">Mountain Data Management</h2>

      <input
        className="form-control mb-3"
        placeholder="Search mountain..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="card p-3 mb-4 shadow-sm">
        <input
          className="form-control mb-2"
          placeholder="Mountain name"
          value={newMountain.name}
          onChange={(e) =>
            setNewMountain({ ...newMountain, name: e.target.value })
          }
        />
        <input
          className="form-control mb-2"
          type="number"
          placeholder="Height (meters)"
          value={newMountain.height}
          onChange={(e) =>
            setNewMountain({ ...newMountain, height: e.target.value })
          }
        />
        <input
          className="form-control mb-2"
          placeholder="Description"
          value={newMountain.description}
          onChange={(e) =>
            setNewMountain({ ...newMountain, description: e.target.value })
          }
        />
        <button className="btn btn-success" onClick={addMountain}>
          Add Mountain
        </button>
      </div>

      <table className="table table-striped table-hover shadow">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Height</th>
            <th>Description</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredMountains.map(m => (
            <tr key={m.id}>
              <td>{m.name}</td>
              <td>{m.height}</td>
              <td>{m.description}</td>
              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => removeMountain(m.id)}
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MountainTable;
