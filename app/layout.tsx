import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Staten Island Greenbelt — 2,800 Acres of Urban Wilderness",
  description:
    "Explore New York City's largest park preserve. Trails, events, history, and everything you need to visit the Staten Island Greenbelt.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
