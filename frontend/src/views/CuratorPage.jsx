import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';

const CuratorPage = () => {
  const [selected, setSelected] = useState("profile");

  return (
    <div className="d-flex">
      <Sidebar role="curator" onSelect={setSelected} />
      <div className="p-4 flex-grow-1">
        <h2>Curator Page - Selected: {selected}</h2>
      </div>
    </div>
  );
};

export default CuratorPage;
