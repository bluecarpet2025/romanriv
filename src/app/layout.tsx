import type { Metadata } from "next";
import "./globals.css";
import SiteNav from "./SiteNav";

import { createSupabaseServer } from "@/lib/supabaseAuth";

export const metadata: Metadata = {
  title: "romanriv.com",
  description: "Roman Rivera's personal playground.",
  icons: {
    icon: "/icon-32.png",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
    other: [
      {
        rel: "mask-icon",
        url: "/maskable-icon-512.png",
      },
    ],
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Server-side auth check (createSupabaseServer returns a Promise in your project)
  const supabase = await createSupabaseServer();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  const isAdmin = Boolean(session);

  return (
    <html lang="en">
      <body>
        <SiteNav isAdmin={isAdmin} />

        {/* Page content */}
        <main>{children}</main>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-inner">
            <span>&copy; {new Date().getFullYear()} Roman Rivera</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
