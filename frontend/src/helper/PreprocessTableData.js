import { format, parseISO } from 'date-fns';

function filterByCurator(rawData, user, flag) {
  if (flag === "museums") {
    return rawData.filter(item => item.museum_id === user.museum_id);
  }

  if (flag === "artists") {
    return rawData.filter(item => item.user_id === user.id);
  }

  return rawData.filter(
    item =>
      item.user_id === user.id ||
      item.museum_id === user.museum_id
  );
}

export function getTableConfig(flag, rawData, role = "admin", user = {}) {
  let columns = [];
  let data = rawData;

  const curatorFilterFlags = ["museums", "artists", "paintings"];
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
        {
          label: 'Last Updated',
          key: 'updatedAt',
          renderCell: row =>
            row.updatedAt
              ? format(parseISO(row.updatedAt), "yyyy/MM/dd")
              : "—"
        },
      ];
      break;

    case "museums":
      columns = [
        { label: "Name", key: "museum_name", essential: true },
        { label: "Location", key: "museum_location" },
        { label: "Website", key: "website" },
        { label: "Contact", key: "contact" },
      ];
      break;

    case "artists":

      columns = [
        { label: "Name", key: "artist_name", essential: true },
        { label: "Nationality", key: "nationality" },
        { label: "Birth Date", key: "birth_year" },
        { label: "Death Date", key: "death_year" },
      ];
      break;

    case 'exhibitions':
      columns = [
        { label: "Name", key: "exhibition_name" },
        { label: "Museum", key: "museum_name" },
        {
          label: "Start Date",
          key: "start_date",
          renderCell: row =>
            row.start_date
              ? format(parseISO(row.start_date), "yyyy/MM/dd")
              : "—"
        },
        {
          label: "End Date",
          key: "end_date",
          renderCell: row =>
            row.end_date
              ? format(parseISO(row.end_date), "yyyy/MM/dd")
              : "—"
        }
      ];
      break;

    case "paintings":
      columns = [
        { label: "Title", key: "painting_title", essential: true },
        {
          label: "Artist",
          key: "artist_name",
          renderCell: row => row.artist?.artist_name ?? ""
        },
        { label: "Style", key: "style" },
        {
          label: 'Dimensions', key: 'dimensions',
          Cell: ({ value }) =>
            value ? `${value.trim()} cm` : '—'
        },
        { label: "Location", key: "painting_location" },
      ];
      break;

    case "logistics":
      columns = [
        { label: "Status", key: "status" },
        { label: "Location", key: "location" },
        { label: "Damaged", key: "is_damaged", format: (v) => (v ? "Yes" : "No") },
        { label: "In Exhibition", key: "in_exhibition", format: (v) => (v ? "Yes" : "No") },
        {
          label: "Added By",
          key: "createdByUser",
          renderCell: row =>
            row.createdByUser?.username || row.createdByUser?.email || "—"
        },
        {
          label: "Created",
          key: "createdAt",
          renderCell: row =>
            row.createdAt ? format(parseISO(row.createdAt), "yyyy/MM/dd HH:mm") : "—"
        }
      ];
      break;

      case "notifications":
         columns = [
          { label: 'From', key: 'name' },
          { label: 'Email', key: 'email' },
          { label: 'Title', key: 'title' },
          { label: 'Message', key: 'message' },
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
