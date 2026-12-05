import type { Metadata, Viewport } from "next";
import "./globals.css";
import Motion from "@/components/Motion";

export const metadata: Metadata = {
  title: "Mohamed Nitro — Developer",
  description:
    "Mohamed Nitro, a developer in Cairo building Arabic-first websites, Telegram bots and apps.",
  applicationName: "Mohamed Nitro",
  appleWebApp: { capable: true, title: "Mohamed Nitro", statusBarStyle: "black-translucent" },
  icons: { apple: "/icons/apple-touch-icon.png" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#060b10",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="bg-orbs" aria-hidden="true"><i /><i /></div>
        <Motion>{children}</Motion>
      </body>
    </html>
  );
}
