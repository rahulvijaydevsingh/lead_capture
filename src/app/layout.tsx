import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

// Elegant serif font for headings (like MAHARAJA text)
const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

// Modern sans-serif font for body (like MARBLE & GRANITES text)
const poppins = Poppins({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Maharaja Marble & Granites | Premium Natural Stone Supplier",
  description: "Maharaja Marble & Granites - High Quality, That Creates Impressions. Premium Marble, Quartz, Granite, Onyx & Natural Stones for homeowners, interior designers, architects & builders.",
  keywords: ["Marble", "Granite", "Quartz", "Onyx", "Natural Stone", "Countertops", "Kitchen", "Maharaja", "Kishangarh", "Rajasthan"],
  authors: [{ name: "Maharaja Marble & Granites" }],
  icons: {
    icon: "/crown-logo.jpg",
  },
  openGraph: {
    title: "Maharaja Marble & Granites",
    description: "High Quality, That Creates Impressions - Premium Natural Stone Supplier",
    url: "https://maharajamarble.com",
    siteName: "Maharaja Marble & Granites",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Maharaja Marble & Granites",
    description: "High Quality, That Creates Impressions - Premium Natural Stone Supplier",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${poppins.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
