import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { GoogleMap, LoadScript, Marker, InfoWindow } from "@react-google-maps/api";
import Description from "../common/description/Description";

const center = {
  lat: 43.8563,  // for Sarajevo
  lng: 18.4131,
};
const containerStyle = {
  width: "72%",
  height: "500px",
  display: "flex",
  justifyContent: "center", 
  alignItems: "center",     
  margin: "0 auto 50px"
};
const CustomMap = () => {
  const [selectedMarker, setSelectedMarker] = useState(null);
  const [googleMaps, setGoogleMaps] = useState(null);
  const [museums, setMuseums] = useState([]);

  const onLoad = useCallback((map) => {
    const google = window.google;
    if (google) {
      setGoogleMaps(google);  
    }
  }, []);

  useEffect(() => {
    axios.get("http://localhost:5050/api/museums")  
      .then(response => {
        setMuseums(response.data.data); 
      })
      .catch(error => {
        console.error("Failed to fetch museums:", error);
      });
  }, []);

  return (
    <LoadScript googleMapsApiKey="AIzaSyBb12AOVmqJNQ8LcR3hrbnUG0az2QN3sKY">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={2} 
        onLoad={onLoad}  
      >
        {museums.map((museum) => (
          <Marker
            key={museum.museum_id}
            position={{ lat: parseFloat(museum.latitude), lng: parseFloat(museum.longitude) }}
            onClick={() => setSelectedMarker(museum)}
            title={museum.museum_name}
            icon={{
              url: "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
              scaledSize: googleMaps ? new googleMaps.maps.Size(40, 40) : null,
            }}
          />
        ))}

        {selectedMarker && (
          <InfoWindow
            position={{
              lat: parseFloat(selectedMarker.latitude),
              lng: parseFloat(selectedMarker.longitude),
            }}
            onCloseClick={() => setSelectedMarker(null)}
          >
            <div>
              <Description className="fw-bold">{selectedMarker.museum_name}</Description>
              <Description>{selectedMarker.museum_description}</Description>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </LoadScript>
  );
};

export default CustomMap;