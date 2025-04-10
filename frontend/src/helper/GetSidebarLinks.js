export function getSidebarLinks(role = "curator") {
  const mainLinks = [
    {
      name: "Exhibitions",
      key: "exhibitions",
      icon: "easel",
      submenu: [{ name: "Drafts", key: "drafts", icon: "file-earmark-text" }],
    },
    { name: "Paintings", key: "paintings", icon: "brush" },
   { name: "Logistics", key: "logistics", icon: "truck" },
    { name: "Artists", key: "artists", icon: "person-fill" }
  ]; 


  if (role === "admin") {
    mainLinks.unshift({ name: "Users", key: "users", icon: "people" });
    mainLinks.push({ name: "Museums", key: "museums", icon: "bank" });
    mainLinks.push({ name: "Edit", key: "edit", icon: "pencil-square" });
  }

  const bottomLinks = [{ name: "Home", key: "home", icon: "house" }];

  return { mainLinks, bottomLinks };
}
