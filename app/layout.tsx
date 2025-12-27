import type { Metadata } from "next";
import { Inter } from "next/font/google"; // or Outfit if preferred
import "./globals.css";
import { Navigation } from "@/components/layout/Navigation";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Personal Finance Risk Dashboard",
  description: "Visualize returns across different asset classes",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-background text-foreground antialiased flex min-h-screen`}>
        {/* Sidebar */}
        <aside className="w-64 border-r border-border bg-card/50 hidden md:flex flex-col p-6 backdrop-blur-xl">
          <div className="flex items-center gap-2 mb-10">
            <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-primary-foreground" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M2 12h20" /></svg>
            </div>
            <span className="text-xl font-bold tracking-tight">RiskDash</span>
          </div>
          <div className="flex-1">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4 px-2">Assets</p>
            <Navigation />
          </div>
          <div className="text-xs text-muted-foreground px-2">
            © 2024 RiskDash
          </div>
        </aside>

        {/* Mobile Nav (simplified for now) */}

        <main className="flex-1 overflow-y-auto bg-background">
          <div className="mx-auto max-w-6xl p-8">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
