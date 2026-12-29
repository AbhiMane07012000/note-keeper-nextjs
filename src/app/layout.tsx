
import type { Metadata, Viewport } from "next";
import { Poppins, DM_Sans, Outfit } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const outfitHeading = Outfit({subsets:['latin'],variable:'--font-heading'});

const dmSans = DM_Sans({subsets:['latin'],variable:'--font-sans'});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Note Keeper",
    template: "%s | Note Keeper",
  },

  description:
    "Capture your thoughts, organize your ideas, and manage your notes effortlessly with Note Keeper.",

  applicationName: "Note Keeper",

  authors: [{ name: "Abhijeet Mane" }],

  creator: "Abhijeet Mane",

  keywords: [
  "Note Keeper",
  "Note Keeper App",
  "Note Keeper Web App",
  "Online Note Keeper",
  "Note Taking App",
  "Online Notes",
  "Digital Notes",
  "Personal Notes",
  "Quick Notes",
  "Smart Notes",
  "Simple Notes App",
  "Free Note Taking App",
  "Note Organizer",
  "Notes Manager",
  "Digital Notebook",
  "Productivity App",
  "Personal Productivity",
  "Productivity Tools",
  "Task Organization",
  "Personal Organization",
  "Knowledge Management",
  "Daily Notes",
  "Idea Management",
  "Thought Organization",
  "Second Brain App",
  "Create and Manage Notes",
  "Organize Notes",
  "Pinned Notes",
  "Archived Notes",
  "Search Notes",
  "Note Categories",
  "Note Dashboard",
  "Cloud Notes",
  "Web Based Notes",
  "Responsive Notes App",
],

  icons: {
    icon: [
      {
        url: "/favicon.ico",
        sizes: "any",
      },
      {
        url: "/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  manifest: "/site.webmanifest",
  verification: {
    google: "Iiqhz8xRV6A80AdIX4A2JSBcqNpfGYDi0DOT9oGri4g",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({
  children,
}: RootLayoutProps) {
  return (
    <html lang="en" className={cn("font-sans", poppins.variable, dmSans.variable, outfitHeading.variable)}>
      <body className="min-h-screen flex flex-col font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
