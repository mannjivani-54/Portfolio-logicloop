import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Logic Loop | Intelligent Systems & Digital Experiences",
  description: "Harsh (AI Engineer) & Mann (Full Stack Developer) - Crafting future-ready applications powered by AI and modern web technologies.",
  keywords: ["AI Engineer", "Full Stack Developer", "Next.js", "Portfolio", "Intelligent Systems"],
  authors: [{ name: "Logic Loop" }],
  openGraph: {
    title: "Logic Loop | Intelligent Systems & Digital Experiences",
    description: "Crafting future-ready applications powered by AI and modern web technologies.",
    type: "website",
  }
};

export const viewport: Viewport = {
  themeColor: "#0f172a",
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
      <body className="bg-dark text-white/90 font-sans antialiased selection:bg-primary/40 selection:text-white overflow-x-hidden">
        <div className="glow-mesh"></div>
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}
