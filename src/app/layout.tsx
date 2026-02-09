import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "MortgagePath - UK Mortgage Education",
  description:
    "Clear, educational guidance to help you understand how UK mortgages are typically assessed - with no pressure and no obligation.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
      <body className="min-h-screen bg-emerald-950 text-slate-100">

        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <main className="flex-1">
            <div className="mx-auto max-w-6xl px-4 py-10">{children}</div>
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
