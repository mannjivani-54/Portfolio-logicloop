import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Logic Loop | Intelligent Systems & Experiences",
  description: "Harsh (AI Engineer) & Mann (Full Stack Developer) - Building scalable applications powered by AI and modern web technologies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-dark text-white font-sans antialiased selection:bg-primary/30 selection:text-white">
        <div className="glow-mesh"></div>
        {children}
      </body>
    </html>
  );
}
