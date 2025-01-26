import type { Metadata } from "next";
import { ReactNode } from "react";

import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Rachit Bharadwaj",
    template: "%s | Rachit Bharadwaj",
  },
  description:
    "A passionate software developer and a self-taught full-stack developer who is always looking for new challenges and opportunities to learn and grow.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.className} antialiased bg-black text-gray-100`}
      >
        {children}
      </body>
    </html>
  );
}
