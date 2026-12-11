import type { MetadataRoute } from "next";
import { SITE_INFO } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_INFO.name,
    short_name: SITE_INFO.shortName,
    description: SITE_INFO.description,
    start_url: "/",
    display: "standalone",
    background_color: "#FFFBF5",
    theme_color: "#163A24",
    icons: [
      {
        src: "/images/logo.png",
        sizes: "323x187",
        type: "image/png",
      },
    ],
  };
}
