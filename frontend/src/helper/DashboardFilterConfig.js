import { getAllNationalities, fetchArtists } from "@/api/ArtistApi";
import { getDistinctStyles } from "@/api/PaintingApi";

const filterConfig = {
  users: [
    {
      key: "role",
      label: "All",
      options: [
        { label: "Visitor", value: "visitor" },
        { label: "Curator", value: "curator" },
        { label: "Admin", value: "admin" },
      ],
    },
    {
      key: "activity",
      label: "Activity",
      options: [
        { label: "All", value: "" },
        { label: "Today", value: "1d" },
        { label: "Last 7 Days", value: "7d" },
        { label: "Last 30 Days", value: "30d" },
        { label: "Last 6 Months", value: "180d" },
      ]
    }
  ],

  exhibitions: [
    {
      key: "dateStatus",
      label: "Date Status",
      options: [
        { value: "Past", label: "Past" },
        { value: "Ongoing", label: "Ongoing" },
        { value: "Upcoming", label: "Upcoming" },
      ],
    },
  ],
  drafts: [  
    {
      key: "dateStatus",
      label: "Date Status",
      options: [
        { value: "Past", label: "Past" },
        { value: "Ongoing", label: "Ongoing" },
        { value: "Upcoming", label: "Upcoming" },
      ],
    },
  ],

  paintings: [
    {
      key: "artist",
      label: "Artist",
      // fetch full artist list from your API
      optionsFetcher: async () => {
        const { artists } = await fetchArtists({ limit: 1000 });
        return [
          { label: "All", value: "" },
          ...artists.map(a => ({
            label: a.artist_name,
            value: a.artist_id,
          })),
        ];
      },
    },
    {
      key: "style",
      label: "Style",
      optionsFetcher: async () => {
        const raw = await getDistinctStyles();
        return [
          { label: "All", value: "" },
          ...raw.map(s => ({
            label: s,
            value: s,
          })),
        ];
      },
    },
  ],

  artists: [
    {
      key: "nationality",
      label: "Nationality",
      options: [],
      optionsFetcher: async () => {
        const raw = await getAllNationalities();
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

  logistics: [
    {
        key: "status",
        label: "All",
        options: [
          { label: "Good", value: "good" },
          { label: "Damaged", value: "damaged" },
          { label: "Missing", value: "missing" },
          { label: "Other", value: "other" },
        ],
      
    },
  ],
};

export default filterConfig;
