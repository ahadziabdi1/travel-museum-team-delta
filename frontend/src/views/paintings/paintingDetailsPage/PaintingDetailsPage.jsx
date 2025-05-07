import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import PaintingDetails from "@/components/paintings/paintingDetails/PaintingDetails";
import { getCurrentUser } from "@/data/auth";

const PaintingDetailsPage = () => {
  const { id: painting_id } = useParams();
  const [painting, setPainting] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const user = getCurrentUser();
  const userId = user?.id;

  useEffect(() => {
    axios
      .get(`http://localhost:5050/api/paintings/${painting_id}`)
      .then((res) => {
        setPainting(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [painting_id]);

  if (loading) return <div className="text-center mt-5">Loading...</div>;
  if (error) return <div className="text-center mt-5 text-danger">Error: {error}</div>;
  if (!painting) return <div className="text-center mt-5">No painting found</div>;

  return (
    <PaintingDetails
      {...painting}
      userId={userId}
      paintingId={painting_id}
      userRole={user?.role}
    />
  );
};

export default PaintingDetailsPage;