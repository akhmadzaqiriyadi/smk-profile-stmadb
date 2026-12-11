import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SMK Negeri 1 Adiwerna",
    short_name: "STMADB",
    description: "Profil resmi SMK Negeri 1 Adiwerna Kabupaten Tegal.",
    start_url: "/",
    display: "standalone",
    background_color: "#F0F7FE",
    theme_color: "#091322",
  };
}
