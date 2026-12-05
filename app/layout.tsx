import type { Metadata } from "next";
import { Dosis, Roboto } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-roboto",
});

const dosis = Dosis({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dosis",
});

export const metadata: Metadata = {
  title: {
    default: site.title,
    template: `%s · ${site.title}`,
  },
  description: site.description,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${roboto.variable} ${dosis.variable} antialiased`}>{children}</body>
    </html>
  );
}
