import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { ConvexClientProvider } from "./ConvexClientProvider";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import "./globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://guidr.app",
  ),
  title: "Guidr",
  description:
    "Rollouts, migrations, onboarding. Guidr sits on every desktop and talks each employee through the real task, click by click.",
  icons: { icon: "/brand/guidr-icon.png" },
  openGraph: {
    title: "Guidr",
    description:
      "Rollouts, migrations, onboarding. Guidr sits on every desktop and talks each employee through the real task, click by click.",
    images: ["/brand/guidr-logo-full.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${ibmPlexSans.variable} ${ibmPlexMono.variable} antialiased`}
      >
        <SmoothScrollProvider>
          <ConvexClientProvider>{children}</ConvexClientProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
