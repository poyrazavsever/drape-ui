import { Site } from "@/components/site-navbar";
import type { Metadata } from "next";
import "./globals.css";
import "./drape.css";
import "@/web/shell.css";
import { Toaster } from "@drapeui/core/molecules";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
  title: "Drape UI — React components and blocks",
  description: "Explore Drape UI components, blocks and theme presets for React and Tailwind CSS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>
          <Site>{children}</Site>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
