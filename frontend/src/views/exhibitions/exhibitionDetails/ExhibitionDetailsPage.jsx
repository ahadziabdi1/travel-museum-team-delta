import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Row, Alert, Spinner } from "react-bootstrap";
import axios from "axios";
import ExhibitionBlock from "@components/exhibition/exhibitionDetails/ExhibitionDetails";
import GalleryGrid from "@components/galleryGrid/GalleryGrid";
import { normalizeUrl } from "@/utils/normalizeUrl";


const ExhibitionDetailsPage = () => {
  const { id } = useParams();
  const [exhibition, setExhibition] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExhibition = async () => {
      try {
        const res = await axios.get(`http://localhost:5050/api/exhibitions/${id}`);
        const data = res.data;

        setExhibition({
          exhibition_id: data.exhibition_id,
          name: data.exhibition_name,
          description: data.exhibition_description,
          start_date: data.start_date,
          end_date: data.end_date,
          images: data.paintings?.map(p => normalizeUrl(p.paintingPic_url)) || [],
          paintings: data.paintings || [],
          museum: data.museum_name ?? "Unknown", 
          city: data.museum_location ?? "Unknown", 
        });
      } catch (err) {
        console.error("Error fetching exhibition:", err);
        setExhibition(null);
      } finally {
        setLoading(false);
      }
    };

    fetchExhibition();
  }, [id]);

  if (loading) {
    return (
      <Container className="mt-4 text-center">
        <Spinner animation="border" />
      </Container>
    );
  }

  if (!exhibition) {
    return (
      <Container className="mt-4">
        <Alert variant="danger">Exhibition not found.</Alert>
      </Container>
    );
  }

  return (
    <Container className="p-3">
      <Row>
        <ExhibitionBlock exhibition={exhibition} />
      </Row>
      <Row>
        <GalleryGrid exhibition={exhibition} />
      </Row>
    </Container>
  );
};

export default ExhibitionDetailsPage;
