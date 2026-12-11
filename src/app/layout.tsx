import type { Metadata, Viewport } from "next";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { JsonLd } from "@/components/layout/JsonLd";
import { BASE_METADATA, buildSchoolJsonLd } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = BASE_METADATA;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#091322",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="antialiased">
      <head>
        <link rel="icon" href="/images/adb.png" />
        <JsonLd data={buildSchoolJsonLd()} />
      </head>
      <body className="min-h-full bg-[#F0F7FE] text-[#091322]">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
