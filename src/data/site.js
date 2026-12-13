export const SITE = {
  name: import.meta.env.VITE_SITE_BRAND || "MegCity Foundation",
  email: "eookuro@megcity.org",
  social: [
    { label: "Instagram", url: "https://www.instagram.com/megcityfoundation/" },
    { label: "TikTok", url: "https://www.tiktok.com/@megcityfoundation" },
  ],
  sister: { label: "MegCity Futbol Training", url: import.meta.env.VITE_TRAINING_URL || "" },
};
