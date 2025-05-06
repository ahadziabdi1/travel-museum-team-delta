import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import PaintingDetails from "@/components/paintings/paintingDetails/PaintingDetails";
import { getCurrentUser } from "@/data/auth"; // ✅ Import this

const PaintingDetailsPage = () => {
  const { id: painting_id } = useParams();
  const [paintings, setPaintings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const user = getCurrentUser(); 
  const userId = user?.id;        

  useEffect(() => {
    axios
      .get(`http://localhost:5050/api/paintings/${painting_id}`)
      .then((res) => {
        setPaintings(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [painting_id]);

  if (loading) return <div className="text-center mt-5">Loading...</div>;
  if (error) return <div className="text-center mt-5 text-danger">Error: {error}</div>;
  if (!paintings) return <div className="text-center mt-5">No paintings found</div>;

  return (
<PaintingDetails {...paintings} userId={userId} paintingId={painting_id} />
  );
};

export default PaintingDetailsPage;
