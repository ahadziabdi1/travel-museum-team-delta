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

function ArtistPage() {
  const [artists, setArtists] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [socket, setSocket] = useState(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const newSocket = io(API_BASE, {
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });
    setSocket(newSocket);

    return () => {
      newSocket.close();
    };
  }, []);

  useEffect(() => {
    if (!socket) return;

    const handleConnect = () => {
      setIsConnected(true);
      console.log("Socket connected");
    };

    const handleDisconnect = () => {
      setIsConnected(false);
      console.log("Socket disconnected");
    };

    const handleConnectError = (err) => {
      console.error("Socket connection error:", err);
      toast.error("Realtime connection failed. Updates may be delayed.");
    };

    const handleArtistCreated = (newArtist) => {
      toast.success(`New artist added: ${newArtist.artist_name}`);
      setArtists((prev) => {
        if (currentPage === 1) {
          return [newArtist, ...prev.slice(0, ARTISTS_PER_PAGE - 1)];
        }
        return prev;
      });
    };

    const handleArtistUpdated = (updatedArtist) => {
      toast.info(`Artist updated: ${updatedArtist.artist_name}`);
      setArtists((prev) =>
        prev.map((artist) =>
          artist.artist_id === updatedArtist.artist_id ? updatedArtist : artist
        )
      );
    };

    const handleArtistDeleted = (data) => {
      toast.warning(`Artist deleted: ${data.artist?.artist_name || 'Unknown artist'}`);
      setArtists((prev) => {
        const updatedArtists = prev.filter((artist) => artist.artist_id !== data.artist_id);

        if (updatedArtists.length < ARTISTS_PER_PAGE && currentPage < totalPages) {
          setCurrentPage(currentPage + 1);
          setTimeout(() => setCurrentPage(currentPage), 0);
        }

        return updatedArtists;
      });
    };

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("connect_error", handleConnectError);
    socket.on("artist:created", handleArtistCreated);
    socket.on("artist:updated", handleArtistUpdated);
    socket.on("artist:deleted", handleArtistDeleted);

    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("connect_error", handleConnectError);
      socket.off("artist:created", handleArtistCreated);
      socket.off("artist:updated", handleArtistUpdated);
      socket.off("artist:deleted", handleArtistDeleted);
    };
  }, [socket, currentPage]);

  useEffect(() => {
    const fetchArtists = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_BASE}/api/artists`, {
          params: {
            page: currentPage,
            limit: ARTISTS_PER_PAGE,
          },
        });

        if (res.data?.artists) {
          const normalize = (url) => {
            if (!url) return "/placeholder.png";
            // matches http://, https://, //host, or www.
            if (/^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(url) || /^www\./i.test(url)) {
              // add https:// to bare www
              return url.startsWith("www.") ? `https://${url}` : url;
            }
            // otherwise treat as upload path
            return `${API_BASE}${url}`;
          };
        
          const fixed = res.data.artists.map((a) => ({
            ...a,
            artistPic_url: normalize(a.artistPic_url),
          }));
          setArtists(fixed);
          setTotalPages(res.data.totalPages);
        }else {
          throw new Error("Invalid response format");
        }
      } catch (err) {
        console.error("Error fetching artists:", err);
        setError("Could not load artists. Please try again later.");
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
              Realtime updates disconnected - refreshing may be delayed
            </div>
          )}
        </Col>
      </Row>

      {loading ? (
        <div className="text-center my-5">
          Loading artists...
        </div>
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