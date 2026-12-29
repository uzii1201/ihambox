import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "iHamboxTeam — Minecraft & Roblox Modder / 3D Artist",
    short_name: "iHamboxTeam",
    description:
      "Portafolio de iHamboxTeam. Modelador, texturizador y programador. Modder de Minecraft y creador en Roblox.",
    start_url: "/",
    display: "standalone",
    background_color: "#12110f",
    theme_color: "#12110f",
    lang: "es",
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
