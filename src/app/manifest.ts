import type { MetadataRoute } from "next";

/** Web app manifest: name, colours and the icons Android and "install app" use. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ArgusLane",
    short_name: "ArgusLane",
    description:
      "Applied AI consulting and AI-native wayfinding: decide with evidence and deploy with control.",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#092328",
    icons: [
      { src: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-512x512-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
