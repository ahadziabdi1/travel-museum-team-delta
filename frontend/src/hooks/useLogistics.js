import { useState } from "react";
import { toast } from "react-toastify";

const paintingOptions = [
  { id: 1, name: "The Night Watch (1880)" },
  { id: 2, name: "Christina’s World (1948)" },
  { id: 3, name: "The Ninth Wave (1850)" },
];

export const useLogistics = () => {
  const [logisticsData, setLogisticsData] = useState([]);
  const [formData, setFormData] = useState({
    paintingId: "",
    location: "",
    status: "",
    exhibition: "",
    storage: "",
    damaged: false,
    image: null,
  });

  const handleChange = (key, value) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, image: file }));
    }
  };

  const validate = () => {
    const { paintingId, location, status, exhibition, storage } = formData;
    return paintingId && location && status && exhibition && storage;
  };

  const handleSubmit = () => {
    if (!validate()) {
      toast.error("Please fill all fields except image.");
      return;
    }

    const paintingName = paintingOptions.find(p => p.id === Number(formData.paintingId))?.name || "";

    const newEntry = {
      id: Date.now(),
      ...formData,
      paintingName,
    };

    setLogisticsData((prev) => [newEntry, ...prev]);

    // Clear form
    setFormData({
      paintingId: "",
      location: "",
      status: "",
      exhibition: "",
      storage: "",
      damaged: false,
      image: null,
    });

    toast.success("Logistics data added successfully!");
  };

  return {
    formData,
    handleChange,
    handleImageUpload,
    handleSubmit,
    logisticsData,
    paintingOptions,
  };
};
