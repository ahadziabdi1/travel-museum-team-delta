import React from "react";
import ArtistCard from "../components/ArtistCard";
import { artistData } from "../data/ArtistsData";

function ArtistPage() {
  return (
    <div>
      <h1>Artists</h1>
      <div className="d-flex flex-row flex-wrap p-3">
        {artistData.map((artist, index) => (
          <div key={index} className="m-3">
            <ArtistCard artist={artist} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ArtistPage;
