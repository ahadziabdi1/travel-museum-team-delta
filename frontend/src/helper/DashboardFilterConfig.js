// src/helper/DashboardFilterConfig.js

const filterConfig = {
  users: [
    {
      key: "role",
      label: "Role",
      options: [
        { label: "All", value: "" },
        { label: "Visitor", value: "visitor" },
        { label: "Curator", value: "curator" },
        { label: "Admin", value: "admin" },
      ],
    },
    // {
    //   key: "registrationDate",
    //   label: "Registration Date",
    //   options: [
    //     { label: "All", value: "" },
    //     { label: "Last 7 days", value: "last7days" },
    //     { label: "Last 30 days", value: "last30days" },
    //     { label: "Last year", value: "lastYear" },
    //   ],
    // },
  ],
  exhibitions: [
    {
      key: "dateStatus",
      label: "Date Status",
      options: [
        { value: "all", label: "All" },
        { value: "past", label: "Past" },
        { value: "ongoing", label: "Ongoing" },
        { value: "upcoming", label: "Upcoming" }
      ]
    }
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
      options: [
        { label: "All", value: "" },
        { label: "American", value: "american" },
        { label: "French", value: "french" },
        { label: "Italian", value: "italian" },
        { label: "Dutch", value: "dutch" },
        { label: "Spanish", value: "spanish" },
        { label: "Mexican", value: "mexican" },
      ],
    },
  ],
};

export default filterConfig;
