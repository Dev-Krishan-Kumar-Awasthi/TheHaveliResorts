import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Haveli Resort | Luxury Hotel & Restaurant in Karera, Shivpuri",
  description:
    "Experience luxury at The Haveli Resort - Premium hotel, pure veg restaurant, swimming pool & event venue on Jhansi-Shivpuri Highway, Karera. Book your stay now!",
  keywords:
    "the haveli resort, Haveli Resort, Hotel Karera, Shivpuri Hotel, Swimming Pool, Veg Restaurant, Wedding Venue, Highway Hotel, Luxury Resort Madhya Pradesh",
  openGraph: {
    title: "The Haveli Resort | Luxury Hotel & Restaurant in Karera, Shivpuri",
    description:
      "Premium resort with AC dining, swimming pool, water slides & event spaces on Jhansi-Shivpuri Highway.",
    type: "website",
    locale: "en_IN",
  },
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
};

import SmoothScroll from "@/components/SmoothScroll";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
