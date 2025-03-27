export function getTableConfig(flag, rawData, role = "admin", user = {}) {
    let columns = [];
    let filteredData = rawData;
  
    if (flag === "users") {
      columns = [
        { label: "Username", key: "username" },
        { label: "Email", key: "email" },
        { label: "Role", key: "role" }
      ];
    }
  
    if (flag === "exhibitions") {
      columns = [
        { label: "Name", key: "name" },
        { label: "Description", key: "description" },
        { label: "Artist", key: "artist" },
        { label: "Start Date", key: "startDate" },
        { label: "End Date", key: "endDate" },
        { label: "Museum", key: "museum" },
        { label: "Added By", key: "addedBy" }
      ];
  
      if (role === "curator") {
        filteredData = rawData.filter(
          (item) =>
            item.addedById === user.id || item.museumId === user.museumId
        );
      }
    }
  
    return {
      columns,
      data: filteredData
    };
  }
  