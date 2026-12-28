import type { Metadata, Viewport } from "next";
import { Providers } from "@/components/Providers";
import { geist } from "@/lib/fonts";
import { siteDescription, siteOgImage, siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Needfire · A Monday brief for SaaS founders",
    template: "%s · Needfire",
  },
  description: siteDescription,
  openGraph: {
    title: "Needfire",
    description: siteDescription,
    type: "website",
    url: siteUrl,
    images: [{ url: siteOgImage }],
  },
  twitter: {
    card: "summary_large_image",
    description: siteDescription,
    images: [siteOgImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#eef3f6",
  colorScheme: "light",
};

const canvasBg = "#eef3f6";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geist.className}`}
      style={{ background: canvasBg }}
    >
      <body style={{ background: canvasBg, margin: 0 }}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}