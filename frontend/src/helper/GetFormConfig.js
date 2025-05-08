// src/helpers/getFormConfig.js
import { getAllMuseums } from "@/api/MuseumApi";
import { getAllNationalities } from "@/api/ArtistApi";

export function getFormConfig(flag, defaults = {}) {
  switch (flag) {
    case "users":
      return [
        { name: "name",          label: "Name",            type: "text",     required: true,  grid: 6 },
        { name: "email",         label: "Email",           type: "email",    required: true,  grid: 6 },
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
          options: ["visitor","curator","admin"],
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
          options: [true,false],
          grid: 6,
        },
        {
          name: "is_verified",
          label: "Verified",
          type: "select",
          options: [true,false],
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
        
    default:
      return [];
  }
}
