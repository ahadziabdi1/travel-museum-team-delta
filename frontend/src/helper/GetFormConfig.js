// src/helpers/getFormConfig.js
import { getAllMuseums } from "@/api/MuseumApi";
import { getAllNationalities, fetchArtists } from "@/api/ArtistApi";
import { getDistinctStyles } from "@/api/PaintingApi";
import DimensionInput from "@/components/common/dimensionInput/DimensionInput";
export function getFormConfig(flag, defaults = {}) {
  switch (flag) {
    case "users":
      return [
        { name: "name", 
          label: "Name", 
          type: "text", 
          required: true, 
          grid: 6 
        },
        { name: "email", 
          label: "Email", 
          type: "email", 
          required: true, 
          grid: 6 },
        {
          name: "password",
          label: "Password",
          type: "password",
          required: !defaults.user_id,
          placeholder: defaults.user_id
            ? "Leave blank to keep current password"
            : "",
          grid: 6,
        },
        {
          name: "role",
          label: "Role",
          type: "select",
          options: ["visitor", "curator", "admin"],
          required: true,
          grid: 6,
        },
        {
          name: "museum_id",
          label: "Museum",
          type: "select",
          optionsFetcher: getAllMuseums,
          grid: 6,
        },
        {
          name: "is_blocked",
          label: "Blocked",
          type: "select",
          options: [true, false],
          grid: 6,
        },
        {
          name: "is_verified",
          label: "Verified",
          type: "select",
          options: [true, false],
          grid: 6,
        },
        {
          name: "failed_attempts",
          label: "Failed Attempts",
          type: "number",
          min: 0,
          required: true,
          grid: 6,
        },
        {
          name: "profilePic",
          label: "Avatar",
          type: "file",
          grid: 3,
        },
      ];

    case "museums":
      return [
        {
          name: "museum_name",
          label: "Name",
          type: "text",
          required: true,
          grid: 6,
        },
        {
          name: "museum_location",
          label: "Location",
          type: "text",
          required: true,
          grid: 6,
        },
        {
          name: "latitude",
          label: "Latitude",
          type: "number",
          min: -90,
          max: 90,
          step: "any",          //  allow decimals
          required: true,
          grid: 6,
        },
        {
          name: "longitude",
          label: "Longitude",
          type: "number",
          min: -180,
          max: 180,
          step: "any",          //  allow decimals
          required: true,
          grid: 6,
        },
        {
          name: "website",
          label: "Website",
          type: "text",
          grid: 6,
        },
        {
          name: "contact",
          label: "Contact Info",
          type: "text",
          grid: 6,
        },
        {
          name: "museum_description",
          label: "Description",
          type: "textarea",
          grid: 12,
        },
        {
          name: "museumPic",
          label: "Museum Picture",
          type: "file",
          grid: 12,
        },
      ];
    case "artists":
      return [
        {
          name: "artist_name",
          label: "Artist Name",
          type: "text",
          required: true,
        },
        {
          name: "birth_year",
          label: "Birth Year",
          type: "number",
          required: true,
        },
        {
          name: "death_year",
          label: "Death Year",
          type: "number",
          required: false,
        },
        {
          name: "nationality",
          label: "Nationality",
          type: "combo", // this is a special case to support both dropdown and new entry
          required: true,
          optionsFetcher: getAllNationalities,
        },
        {
          name: "biography",
          label: "Biography",
          type: "textarea",
          required: true,
        },
        {
          name: "artistPicFile",
          label: "Upload Image",
          type: "file",
        },
        {
          name: "artistPic_url",
          type: "file",
          label: "Artist Picture",
        },
      ];

    case "paintings":
      return [
        {
          name: "painting_title",
          label: "Title",
          type: "text",
          required: true,
          grid: 6,
        },
        {
          name: "artist_id",
          label: "Artist",
          type: "select",
          optionsFetcher: async () => {
            const list = await fetchArtists({ limit: 1000 });
            return list.artists.map(a => ({ value: a.artist_id, label: a.artist_name }));
          },
          required: true,
          grid: 6,
        },
        {
          name: "year",
          label: "Year",
          type: "number",
          grid: 6,
        },
        {
          name: "painting_location",
          label: "Location",
          type: "text",
          required: true,
          grid: 6,
        },
        {
          name: "medium",
          label: "Medium",
          type: "text",
          grid: 6,
        },
        {
          name: "style",
          label: "Style",
          type: "combo",
          optionsFetcher: getDistinctStyles,
          grid: 6,
        },
        {
          name: "dimensions",
          label: "Dimensions (W × H)",
          type: "custom",
          grid: 6,
          render: DimensionInput
        },

        {
          name: "paintingPicFile",
          label: "Upload Image",
          type: "file",
          grid: 6,
        },
        {
          name: "painting_description",
          label: "Description",
          type: "textarea",
          grid: 12,
        },

      ];

    case "exhibitions":
      return [
        {
          name: "exhibition_name",
          label: "Name",
          type: "text",
          required: true,
          grid: 6
        },
        {
          name: "exhibition_description",
          label: "Description",
          type: "textarea",
          required: true,
          grid: 12
        },
        {
          name: "museum_id",
          label: "Museum",
          type: "select",
          optionsFetcher: getAllMuseums,
          required: true,
          grid: 6
        },
        {
          name: "start_date",
          label: "Start Date",
          type: "date",
          required: true,
          grid: 6
        },
        {
          name: "end_date",
          label: "End Date",
          type: "date",
          required: true,
          grid: 6
        }
      ];
      case "logistics":
        return [
          {
            name: "status",
            label: "Status",
            type: "select",
            options: ["good", "damaged", "missing", "other"],
            required: true,
            grid: 6
          },
          {
            name: "location",
            label: "Location",
            type: "text",
            required: true,
            grid: 6
          },
          {
            name: "is_damaged",
            label: "Is Damaged?",
            type: "select",
            required: true,
            grid: 6,
            optionsFetcher: () => Promise.resolve([
              { value: true, label: "Yes" },
              { value: false, label: "No" }
            ])
          },
          {
            name: "in_exhibition",
            label: "In Exhibition?",
            type: "select",
            required: true,
            grid: 6,
            optionsFetcher: () => Promise.resolve([
              { value: true, label: "Yes" },
              { value: false, label: "No" }
            ])
          },
          {
            name: "description",
            label: "Description",
            type: "textarea",
            required: true,
            grid: 12
          },
          {
            name: "damagedPic_url",
            label: "Upload Image",
            type: "file",
            required: true,
            grid: 12
          }
        ];
        case "notifications":
  return [
    {
      name: "name",
      label: "From",
      type: "text",
      disabled: true,
      grid: 6,
    },
    {
      name: "email",
      label: "Email",
      type: "text",
      disabled: true,
      grid: 6,
    },
    {
      name: "title",
      label: "Title",
      type: "text",
      disabled: true,
      grid: 12,
    },
    {
      name: "message",
      label: "Message",
      type: "textarea",
      disabled: true,
      grid: 12,
    },
    {
      name: "createdAt",
      label: "Received",
      type: "text",
      disabled: true,
      grid: 6,
    },
    {
      name: "reply",
      label: "Reply",
      type: "textarea", 
      grid: 12,
    },
  ];

      
  


    default:
      return [];
  }
}
