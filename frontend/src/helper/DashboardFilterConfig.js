// src/helper/DashboardFilterConfig.js
import { getAllNationalities } from "@/api/ArtistApi";

const filterConfig = {
  users: [
    {
      key: "role",
      label: "All",
      options: [
        { label: "All", value: "" },
        { label: "Visitor", value: "visitor" },
        { label: "Curator", value: "curator" },
        { label: "Admin", value: "admin" },
      ],
    },
  ],

  exhibitions: [
    {
      key: "dateStatus",
      label: "Date Status",
      options: [
        { value: "all", label: "All" },
        { value: "past", label: "Past" },
        { value: "ongoing", label: "Ongoing" },
        { value: "upcoming", label: "Upcoming" },
      ],
    },
  ],

  paintings: [
    {
      key: "artist",
      label: "Artist",
      options: [
        { label: "All", value: "" },
        { label: "Vincent van Gogh", value: "Vincent van Gogh" },
        { label: "Leonardo da Vinci", value: "Leonardo da Vinci" },
        { label: "Modern Artist", value: "Modern Artist" },
        { label: "Ivan Aivazovsky", value: "Ivan Aivazovsky" },
        { label: "Contemporary Artist", value: "Contemporary Artist" },
      ],
    },
    {
      key: "style",
      label: "Style",
      options: [
        { label: "All", value: "" },
        { label: "Post-Impressionism", value: "Post-Impressionism" },
        { label: "Renaissance", value: "Renaissance" },
        { label: "Abstract", value: "Abstract" },
        { label: "Realism", value: "Realism" },
        { label: "Contemporary", value: "Contemporary" },
      ],
    },
    {
      key: "exhibition",
      label: "Exhibition",
      options: [
        { label: "All", value: "" },
        { label: "Modern Echoes", value: "Modern Echoes" },
        { label: "Origins Unveiled", value: "Origins Unveiled" },
        { label: "Silent Geometry", value: "Silent Geometry" },
        { label: "Fragments of Time", value: "Fragments of Time" },
        { label: "Chromatic Horizons", value: "Chromatic Horizons" },
      ],
    },
  ],

  artists: [
    {
      key: "nationality",
      label: "Nationality",
      options: [], // static fallback
      optionsFetcher: async () => {
        const raw = await getAllNationalities(); // e.g. ['bosnian','italian',…]
        return [
          { label: "All", value: "" },
          ...raw.map((n) => ({
            label: n.charAt(0).toUpperCase() + n.slice(1),
            value: n,
          })),
        ];
      },
    },
  ],
};

export default filterConfig;
