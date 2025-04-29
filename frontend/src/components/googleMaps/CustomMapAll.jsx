import { useState, useEffect, useCallback } from "react";
import { GoogleMap, Marker } from "@react-google-maps/api";
import axios from "axios";

const containerStyle = {
  width: "100%",
  height: "700px",
};

const center = {
  lat: 43.8563,
  lng: 18.4131,
};

const CustomMapAll = () => {
  const [museums, setMuseums] = useState([]);
  const onLoad = useCallback((map) => {
    const google = window.google;
  }, []);

  useEffect(() => {
    axios.get("http://localhost:5050/api/museums")
      .then((response) => {
        setMuseums(response.data.data);
      })
      .catch((error) => {
        console.error("Error fetching museums:", error);
      });
  }, []);

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={2}
      onLoad={onLoad}
    >
      {museums.map((museum) => (
        <Marker
          key={museum.museum_id}
          position={{
            lat: parseFloat(museum.latitude),
            lng: parseFloat(museum.longitude),
          }}
          title={museum.museum_name}
          icon={{
            url: "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
            scaledSize: window.google
              ? new window.google.maps.Size(40, 40)
              : undefined,
          }}
        />
      ))}
    </GoogleMap>
  );
};

export default CustomMapAll;
