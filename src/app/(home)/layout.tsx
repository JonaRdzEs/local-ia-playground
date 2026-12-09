import type { Metadata } from "next";
import { Inter, Fira_Code } from "next/font/google";
import "../globals.css";
import { Topbar, MobileMenu, Sidebar } from "@/components/ui";

const interSans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const firaMono = Fira_Code({
  variable: "--font-fira-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LocalLab",
  description: "Local IA Playground",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${interSans.variable} ${firaMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background">
        <div className="md:flex">
          <Topbar className="md:hidden" rightComponent={<MobileMenu />} />
          <Sidebar />
          <section>
            {children}
          </section>
        </div>
        
      </body>
    </html>
  );
}
