import { GoogleMap, Marker } from "@react-google-maps/api";

const containerStyle = {
  width: "100%",
  height: "550px",
};

const CustomMapSingle = ({ lat, lng }) => {
  const center = {
    lat: parseFloat(lat),
    lng: parseFloat(lng),
  };

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={14}
    >
      <Marker
        position={center}
        title="Museum Location"
        icon={{
          url: "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
          scaledSize: window.google
            ? new window.google.maps.Size(40, 40)
            : undefined,
        }}
      />
    </GoogleMap>
  );
};

export default CustomMapSingle;
