import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { site } from "@/config/site";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
});

const siteOrigin = process.env.SITE_URL?.trim();
const metadataBase = siteOrigin ? new URL(siteOrigin) : undefined;

export const metadata: Metadata = {
  metadataBase,
  alternates: metadataBase ? { canonical: "/" } : undefined,
  applicationName: site.name,
  title: site.title,
  description: site.description,
  openGraph: {
    type: "website",
    url: metadataBase ? "/" : undefined,
    locale: "id_ID",
    siteName: site.name,
    title: site.title,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={plusJakartaSans.variable}>
      <body>{children}</body>
    </html>
  );
}
