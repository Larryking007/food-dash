import type { Metadata } from "next";
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";

export const metadata: Metadata = {
  title: "GoodFood Dashboard",
  description: "Restaurant management dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {/* Sidebar - Fixed */}
        <Sidebar />

        {/* Main Content Area - Offset by sidebar width */}
        <div className="main-content">
          {/* Header */}
          <Header />

          {/* Page Content */}
          <main className="p-6 bg-page-bg min-h-[calc(100vh-64px)]">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
