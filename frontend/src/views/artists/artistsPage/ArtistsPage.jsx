// src/pages/ArtistPage.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import { toast } from "react-toastify";
import ArtistCard from "@/components/artistCard/ArtistCard";
import { Row, Col, Container } from "react-bootstrap";
import PageTitle from "@/components/common/PageTitle";
import PaginationComponent from "@components/common/paginationComponent/PaginationComponent";

const ARTISTS_PER_PAGE = 20;
const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5050";

// exactly the same helper you use in ArtistDetails
function isAbsoluteUrl(url) {
  return /^[a-z][a-z0-9+.-]*:\/\//i.test(url);
}

function ArtistPage() {
  const [artists, setArtists] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [socket, setSocket] = useState(null);
  const [isConnected, setIsConnected] = useState(false);

  // socket.io init
  useEffect(() => {
    const newSocket = io(API_BASE, {
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });
    setSocket(newSocket);
    return () => newSocket.close();
  }, []);

  // realtime handlers
  useEffect(() => {
    if (!socket) return;
    const onConnect = () => setIsConnected(true);
    const onDisconnect = () => setIsConnected(false);
    const onError = (err) => {
      console.error("Socket error:", err);
      toast.error("Realtime disconnected");
    };
    const onCreated = (newArtist) => {
      toast.success(`New artist: ${newArtist.artist_name}`);
      setArtists((prev) =>
        currentPage === 1
          ? [newArtist, ...prev.slice(0, ARTISTS_PER_PAGE - 1)]
          : prev
      );
    };
    const onUpdated = (upd) => {
      toast.info(`Updated: ${upd.artist_name}`);
      setArtists((prev) =>
        prev.map((a) => (a.artist_id === upd.artist_id ? upd : a))
      );
    };
    const onDeleted = ({ artist_id, artist }) => {
      toast.warning(`Deleted: ${artist?.artist_name || "?"}`);
      setArtists((prev) => prev.filter((a) => a.artist_id !== artist_id));
    };

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("connect_error", onError);
    socket.on("artist:created", onCreated);
    socket.on("artist:updated", onUpdated);
    socket.on("artist:deleted", onDeleted);
    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("connect_error", onError);
      socket.off("artist:created", onCreated);
      socket.off("artist:updated", onUpdated);
      socket.off("artist:deleted", onDeleted);
    };
  }, [socket, currentPage]);

  // fetch & resolve image URLs
  useEffect(() => {
    const fetchArtists = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_BASE}/api/artists`, {
          params: { page: currentPage, limit: ARTISTS_PER_PAGE },
        });
        if (!res.data?.artists) throw new Error("Bad format");
        const fixed = res.data.artists.map((a) => ({
          ...a,
          artistPic_url: a.artistPic_url
            ? isAbsoluteUrl(a.artistPic_url)
              ? a.artistPic_url
              : `${API_BASE}${a.artistPic_url}`
            : "/placeholder.png",
        }));
        setArtists(fixed);
        setTotalPages(res.data.totalPages);
      } catch (e) {
        console.error(e);
        setError("Could not load artists");
        toast.error("Failed to load artists");
      } finally {
        setLoading(false);
      }
    };
    fetchArtists();
  }, [currentPage]);

  return (
    <Container fluid className="pt-3">
      <Row className="m-2 mb-3">
        <Col>
          <PageTitle>Discover & Explore Artists</PageTitle>
          {!isConnected && (
            <div className="text-warning small">
              Realtime updates disconnected
            </div>
          )}
        </Col>
      </Row>

      {loading ? (
        <div className="text-center my-5">Loading artists...</div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : artists.length === 0 ? (
        <div className="alert alert-info">No artists found</div>
      ) : (
        <>
          <Row xs={1} sm={2} md={3} lg={4} className="g-4 px-3">
            {artists.map((artist) => (
              <Col key={artist.artist_id}>
                <ArtistCard artist={artist} />
              </Col>
            ))}
          </Row>
          {totalPages > 1 && (
            <div className="w-100 d-flex justify-content-center mt-3 mt-sm-4">
              <PaginationComponent
                totalPages={totalPages}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
              />
            </div>
          )}
        </>
      )}
    </Container>
  );
}

export default ArtistPage;
