import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tiaa Egypt — Hurghada Excursions & Red Sea Tours",
    short_name: "Tiaa Egypt",
    description:
      "Explore Red Sea island trips, desert safaris, diving, snorkeling, and day tours from Hurghada with Tiaa Egypt.",
    start_url: "/",
    display: "standalone",
    background_color: "#F6F7F3",
    theme_color: "#075664",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
