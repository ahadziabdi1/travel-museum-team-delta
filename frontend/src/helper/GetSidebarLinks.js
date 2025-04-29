export function getSidebarLinks(role = "curator") {
  const mainLinks = [
    // Dashboard first for everyone
    { name: "Dashboard", key: "dashboard", icon: "speedometer2" },

    // Users second, only for admin
    ...(role === "admin" ? [{ name: "Users", key: "users", icon: "people" }] : []),

    {
      name: "Exhibitions",
      key: "exhibitions",
      icon: "easel",
      submenu: [{ name: "Drafts", key: "drafts", icon: "file-earmark-text" }],
    },
    { name: "Paintings", key: "paintings", icon: "brush" },
    { name: "Logistics", key: "logistics", icon: "truck" },
    { name: "Artists", key: "artists", icon: "person-fill" },
    { name: "Museums", key: "museums", icon: "bank" },
  ];

  if (role === "admin") {
    mainLinks.push({ name: "Edit", key: "edit", icon: "pencil-square" });
  }

  const bottomLinks = [{ name: "Home", key: "home", icon: "house", path: "/" }];

  return { mainLinks, bottomLinks };
}
