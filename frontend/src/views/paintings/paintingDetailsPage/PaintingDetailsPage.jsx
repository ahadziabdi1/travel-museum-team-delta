import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import PaintingDetails from "@/components/paintings/paintingDetails/PaintingDetails";
import { getCurrentUser } from "@/data/auth";
import { normalizeUrl } from "@/utils/normalizeUrl";

const PaintingDetailsPage = () => {
  const { id: painting_id } = useParams();
  const [painting, setPainting] = useState(null);
  const [artist, setArtist] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const user = getCurrentUser();
  const userId = user?.id;

  useEffect(() => {
    axios
      .get(`http://localhost:5050/api/paintings/${painting_id}`)
      .then((res) => {
        const p = res.data;
        p.paintingPic_url = normalizeUrl(p.paintingPic_url);
        setPainting(p);
        axios
          .get(`http://localhost:5050/api/artists/${res.data.artist_id}`)
          .then((artistRes) => {
            const a = artistRes.data;
            a.artistPic_url = normalizeUrl(a.artistPic_url);
            setArtist(a);
            setLoading(false);
          })
          .catch((err) => {
            setError(err.message);
            setLoading(false);
          });
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [painting_id]);

  if (loading) return <div className="text-center mt-5">Loading...</div>;
  if (error) return <div className="text-center mt-5 text-danger">Error: {error}</div>;
  if (!painting || !artist) return <div className="text-center mt-5">No painting or artist found</div>;
  if (!painting || !artist) return <div className="text-center mt-5">No painting or artist found</div>;

  return (
    <PaintingDetails
      paintingId={painting.painting_id}
      paintingPic_url={painting.paintingPic_url}
      painting_title={painting.painting_title}
      year={painting.year}
      artist={{
        artist_id: artist.artist_id,
        picture: artist.artistPic_url,
        artist_name: artist.artist_name
      }}
      painting_location={painting.painting_location}
      painting_description={painting.painting_description}
      style={painting.style}
      userId={userId}
      userRole={user?.role}
    />
  );
};

export default PaintingDetailsPage;
