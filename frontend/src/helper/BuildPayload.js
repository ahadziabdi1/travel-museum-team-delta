import { getCurrentUser } from "@/data/auth";

export function userPayload(fd) {
  const form = new FormData();
  form.append("name", fd.name);
  form.append("email", fd.email);
  if (fd.password) form.append("password", fd.password);
  form.append("role", fd.role);

  if (fd.role === "curator" && fd.museum_id) {
    form.append("museum_id", fd.museum_id);
  }

  form.append("is_verified", fd.is_verified.toString());
  form.append("is_blocked", fd.is_blocked.toString());
  form.append("failed_attempts", fd.failed_attempts.toString());

  if (fd.profilePicFile) {
    form.append("profilePic", fd.profilePicFile);
  }
  form.append("profilePic_url", fd.profilePic_url || "");
  return form;
}
export function museumPayload(fd) {
  const form = new FormData();

  form.append("museum_name", fd.museum_name);
  form.append("museum_location", fd.museum_location);
  form.append("website", fd.website);
  form.append("contact", fd.contact);
  form.append("museum_description", fd.museum_description);
  form.append("latitude", fd.latitude);
  form.append("longitude", fd.longitude);
  if (fd.museumPicFile) {
    form.append("museumPic", fd.museumPicFile);
  }
  form.append("museumPic_url", fd.museumPic_url || "");

  return form;
}

export const artistPayload = (form) => {
  const fd = new FormData();

  fd.append("artist_name", form.artist_name);
  fd.append("birth_year", form.birth_year || "");
  fd.append("death_year", form.death_year || "");
  fd.append("nationality", form.nationality);
  fd.append("biography", form.biography || "");

  const currentUser = getCurrentUser();
  if (currentUser?.id) {
    fd.append("user_id", currentUser.id);
  } else {
    console.warn("Missing logged-in user ID");
  }

  if (form.artistPicFile) {
    fd.append("artistPic", form.artistPicFile);
    fd.append("artistPic_url", "");
  } else {
    fd.append("artistPic_url", form.artistPic_url || "null");
  }

  for (let pair of fd.entries()) {
    console.log(pair[0], pair[1]);
  }

  return fd;
};

export function paintingPayload(form) {
  const fd = new FormData();
  fd.append("painting_title", form.painting_title);
  fd.append("artist_id", form.artist_id);
  fd.append("year", form.year);
  if (form.medium) fd.append("medium", form.medium);
  fd.append("style", form.style || "");
  if (form.dimensions) {
    const dims = form.dimensions.trim();
    fd.append("dimensions", dims.endsWith("cm")
      ? dims
      : `${dims} cm`
    );
  }
  if (form.painting_location) fd.append("painting_location", form.painting_location);
  if (form.paintingPicFile) {
    fd.append("paintingPic", form.paintingPicFile);
    fd.append("paintingPic_url", "");
  } else {
    fd.append("paintingPic_url", form.paintingPic_url || "");
  }
  if (form.painting_description) fd.append("painting_description", form.painting_description);
  fd.append("favorite", form.favorite === "true" ? "true" : "false");
  const user = getCurrentUser();
  if (user?.id) fd.append("user_id", user.id);

  return fd;
}

export const exhibitionPayload = (formData) => {
  if (!formData) return {}; // Optional fallback

  return {
    exhibition_name: formData.exhibition_name,
    exhibition_description: formData.exhibition_description,
    start_date: formData.start_date,
    end_date: formData.end_date,
    museum_id: formData.museum_id || null,
    painting_ids: formData.painting_ids || [],
    is_published: !!formData.is_published,
  };
};

export const buildLogisticsPayload = (data) => {
  const formData = new FormData();

  formData.append("status", data.status);
  formData.append("location", data.location);
  if (data.is_damaged !== undefined && data.is_damaged !== "") {
    formData.append("is_damaged", data.is_damaged === "Yes" || data.is_damaged === true ? "true" : "false");
  }
  if (data.in_exhibition !== undefined && data.in_exhibition !== "") {
    formData.append("in_exhibition", data.in_exhibition === "Yes" || data.in_exhibition === true ? "true" : "false");
  }
  formData.append("description", data.description);
  
  
  if (data.damagedPicFile instanceof File) {
    formData.append("damagedPic", data.damagedPicFile);
  } else if (typeof data.damagedPic_url === "string" && data.damagedPic_url.trim()) {
    formData.append("damagedPic_url", data.damagedPic_url.trim());
  }
  console.log("📦 damagedPic typeof:", typeof data.damagedPic);
console.log("📦 damagedPic value:", data.damagedPic);
  return formData;
};
