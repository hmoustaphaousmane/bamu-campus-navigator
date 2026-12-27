/** @type {import('next').NextConfig} */

import MapComponent from "@/components/Map";
import CampusSearch from "@/components/CampusSearch";
import "./globals.css";

export const metadata = {
  title: "BAMU Campus Navigator",
  description:
    "Mobile-first campus mapping and navigation for Dr. Babasaheb Ambedkar Marathwada University",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, height: "100%" }}>
        <CampusSearch />

        <MapComponent />

        <main
          style={{ position: "relative", height: "100%", overflow: "hidden" }}
        >
          {children}
        </main>
      </body>
    </html>
  );
}
