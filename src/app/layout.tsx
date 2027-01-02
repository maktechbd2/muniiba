import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SessionHydrator } from "@/core/auth/SessionHydrator";
import { siteConfig } from "@/core/config/site";
import { QueryProvider } from "@/core/providers/query-provider";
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
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <QueryProvider>
          <SessionHydrator />
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}
