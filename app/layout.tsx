import type { Metadata } from "next";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { THEME_INIT_SCRIPT } from "@/lib/theme";

export const metadata: Metadata = {
  title: "School Book Order Operations",
  description: "Order sheet workflow dashboard for school-book processing"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Use the built-in themes so Dark Reader does not mutate HTML before hydration. */}
        <meta name="darkreader-lock" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        <div className="min-h-screen lg:flex">
          <Navigation />
          <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
        </div>
      </body>
    </html>
  );
}
