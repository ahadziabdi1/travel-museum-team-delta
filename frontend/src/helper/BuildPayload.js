
export function userPayload(fd) {
  const form = new FormData();
  form.append("name", fd.name);
  form.append("email", fd.email);
  if (fd.password)      form.append("password", fd.password);
  form.append("role", fd.role);

  if (fd.role === "curator" && fd.museum_id) {
    form.append("museum_id", fd.museum_id);
  }

  form.append("is_verified",     fd.is_verified.toString());
  form.append("is_blocked",      fd.is_blocked.toString());
  form.append("failed_attempts", fd.failed_attempts.toString());

  if (fd.profilePicFile) {
    form.append("profilePic", fd.profilePicFile);
  }
  form.append("profilePic_url", fd.profilePic_url || "");
  return form;
}
  export function museumPayload(fd) {
    const form = new FormData();
  
    form.append("museum_name",        fd.museum_name);
    form.append("museum_location",    fd.museum_location);
    form.append("website",            fd.website);
    form.append("contact",            fd.contact);
    form.append("museum_description", fd.museum_description);
    form.append("latitude",           fd.latitude);
    form.append("longitude",          fd.longitude);
    if (fd.museumPicFile) {
      form.append("museumPic", fd.museumPicFile);
    }
    form.append("museumPic_url", fd.museumPic_url || "");
  
    return form;
  }

  export function artistPayload(fd) {
    const form = new FormData();
  
    form.append("artist_name",  fd.artist_name);
    form.append("birth_year",   fd.birth_year);
    form.append("death_year",   fd.death_year ?? ""); // allow null-like empty input
    form.append("nationality",  fd.nationality);
    form.append("biography",    fd.biography);
    form.append("user_id",      fd.user_id);
  
    if (fd.artistPicFile) {
      form.append("artistPic", fd.artistPicFile);
    }
  
    form.append("artistPic_url", fd.artistPic_url || "");
  
    return form;
  }
  