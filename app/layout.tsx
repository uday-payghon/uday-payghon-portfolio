import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "@/styles/globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Uday Payghon | App, Web & Security Developer",
  description:
    "Portfolio of Uday Payghon, a computer science student focused on Android, web development, and practical application security.",
  keywords: [
    "Uday Payghon",
    "full-stack developer",
    "AI solutions",
    "cyber security",
    "VAPT",
    "Cyber Uday",
    "Next.js portfolio",
    "software engineer",
    "app developer",
    "web developer",
  ],
  authors: [{ name: "Uday Payghon" }],
  creator: "Uday Payghon",
  openGraph: {
    title: "Uday Payghon | App, Web & Security Developer",
    description:
      "Selected projects, experience, and education from Uday Payghon.",
    type: "website",
    locale: "en_US",
    siteName: "Uday Payghon Portfolio",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#05070d",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${spaceGrotesk.variable} ${jetBrainsMono.variable} min-h-screen bg-background text-foreground antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
