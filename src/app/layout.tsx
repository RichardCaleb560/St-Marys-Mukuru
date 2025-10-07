import type { Metadata } from "next"; 
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "react-hot-toast"
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "St. Marys Mukuru Parish",
  description: "St. Mary's Catholic Parish Mukuru - Building Faith and Community",
  icons: {
    icon: [
      // Multiple sizes for different devices
      { url: "/mary2.png" },
      { url: "/mary2.png", sizes: "16x16", type: "image/png" },
      { url: "/mary2.png", sizes: "32x32", type: "image/png" },
      { url: "/mary2.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/mary2.png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Toaster position="top-right" reverseOrder={false} />
      </body>
    </html>
  );
}