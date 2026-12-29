import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const siteUrl = "https://iham-port.vercel.app";
const siteName = "iHamboxTeam — Minecraft & Roblox Modder / 3D Artist";
const description =
  "Portafolio de iHamboxTeam. Modelador, texturizador y programador. Modder de Minecraft y creador en Roblox. Blockbench, Geckolib, Lua y Luau.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s | iHamboxTeam`,
  },
  description,
  keywords: [
    "iHamboxTeam",
    "Minecraft modder",
    "Roblox modder",
    "Roblox developer",
    "Blockbench",
    "Geckolib",
    "Lua",
    "Luau",
    "modelado 3D",
    "texturizado",
    "portafolio",
    "CurseForge",
  ],
  authors: [{ name: "iHamboxTeam", url: siteUrl }],
  creator: "iHamboxTeam",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: siteUrl,
    siteName: "iHamboxTeam",
    title: siteName,
    description,
    images: [
      {
        url: "https://media.forgecdn.net/avatars/thumbnails/1014/97/256/256/638539170202705921.png",
        width: 256,
        height: 256,
        alt: "Avatar de iHamboxTeam",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: siteName,
    description,
    images: [
      "https://media.forgecdn.net/avatars/thumbnails/1014/97/256/256/638539170202705921.png",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
  category: "portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      data-bs-theme="dark"
      className={`${dmSans.variable} ${dmSerif.variable} h-100`}
      suppressHydrationWarning
    >
      <body className="d-flex flex-column min-vh-100">{children}</body>
    </html>
  );
}
