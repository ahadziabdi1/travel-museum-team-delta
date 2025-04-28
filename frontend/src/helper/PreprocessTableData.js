// src/helper/PreprocessTableData.js

// only filter “owned” items for curators
function filterByCurator(rawData, user, flag) {
  if (flag === "museums") {
    // curators only see *their* museum
    return rawData.filter(item => item.museum_id === user.museum_id);
  }
  // for everything else we fall back to your old logic
  return rawData.filter(
    item =>
      // “addedById” for things *they* created
      item.addedById === user.user_id ||
      // or anything in *their* museum
      item.museum_id === user.museum_id
  );
}

export function getTableConfig(flag, rawData, role = "admin", user = {}) {
  let columns = [];
  let data = rawData;

  // only curators get filtered views on these tabs
  const curatorFilterFlags = ["museums", "artists", "exhibitions", "paintings"];
  if (role === "curator" && curatorFilterFlags.includes(flag)) {
    data = filterByCurator(rawData, user, flag);
  }

  switch (flag) {
    case "users":
      columns = [
        { label: "Username", key: "name", essential: true },
        { label: "Email", key: "email" },
        { label: "Role", key: "role" },
        { label: "Verified", key: "is_verified" },
        { label: "Blocked", key: "is_blocked" },
        { label: "Failed Attempts", key: "failed_attempts" },
        { label: "Last Updated", key: "updatedAt" }
      ];
      break;

    case "museums":
      columns = [
        { label: "Name",     key: "museum_name",     essential: true },
        { label: "Location", key: "museum_location" },
        { label: "Website",  key: "website" },
        { label: "Contact",  key: "contact" },
      ];
      break;

    case "artists":
      columns = [
        { label: "Name",        key: "name",        essential: true },
        { label: "Nationality", key: "nationality" },
        { label: "Birth Date",  key: "birthDate" },
        { label: "Death Date",  key: "deathDate" }
      ];
      break;

    case "exhibitions":
      columns = [
        { label: "Name",        key: "name",        essential: true },
        { label: "Description", key: "description" },
        { label: "Artist",      key: "artist" },
        { label: "Start Date",  key: "start_date" },
        { label: "End Date",    key: "end_date" },
        { label: "Added By",    key: "addedBy" }
      ];
      break;

    case "paintings":
      columns = [
        { label: "Title",      key: "title",      essential: true },
        { label: "Artist",     key: "artist" },
        { label: "Style",      key: "style" },
        { label: "Exhibition", key: "exhibition" },
        { label: "Location",   key: "location" },
      ];
      break;

    default:
      break;
  }

  return {
    columns,
    data
  };
}
