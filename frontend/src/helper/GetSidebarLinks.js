export function getSidebarLinks(role = "curator") {
    const commonLinks = [
      {
        name: "Exhibitions",
        key: "exhibitions",
        icon: "easel",
        submenu: [{ name: "Drafts", key: "drafts", icon: "file-earmark-text" }],
      },
      // { name: "Paintings", key: "paintings", icon: "brush" },
      // { name: "Logistics", key: "logistics", icon: "truck" },
      // { name: "Home", key: "home", icon: "house" },
    ];
  
    if (role === "admin") {
      return [
        { name: "Users", key: "users", icon: "people" },
        ...commonLinks,
        // { name: "Museums", key: "museums", icon: "bank" },
        // { name: "Edit", key: "edit", icon: "pencil-square" },
      ];
    }
  
    return commonLinks;
  }
  