import type { MetadataRoute } from "next";
import { DESCRIPTION } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Lorenzo Maiuri",
    short_name: "L. Maiuri",
    description: DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#fffcf7",
    theme_color: "#1f4a7a",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icon-96.png",
        sizes: "96x96",
        type: "image/png",
      },
    ],
  };
}
