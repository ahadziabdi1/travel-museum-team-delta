import React from "react";
import ArtistCard from "../components/ArtistCard";
import { artistData } from "../data/ArtistsData";

function ArtistPage() {
  return (
    <div>
      <h1>Artists</h1>
      <div className="p-3">
        {artistData.map((artist, index) => (
          <div key={index}>
            <ArtistCard artist={artist} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ArtistPage;
