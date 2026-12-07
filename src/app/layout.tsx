import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Toaster } from "@/components/kit/drop-toast";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { ThemeProvider } from "@/components/site/theme-provider";

export const metadata: Metadata = {
  metadataBase: new URL("https://github.com/it-is-amit/physics-ui-kit"),
  title: {
    default: "Kinetix UI | Spring-powered React components",
    template: "%s | Kinetix UI",
  },
  description: "Production-minded React components with spring physics you can interrupt, feel, and trust.",
  applicationName: "Kinetix UI",
  authors: [{ name: "Amit Verma", url: "https://github.com/it-is-amit" }],
  creator: "Amit Verma",
  keywords: ["React", "Next.js", "TypeScript", "spring physics", "UI components", "Motion"],
  openGraph: {
    type: "website",
    title: "Kinetix UI | Spring-powered React components",
    description: "Production-minded React components with spring physics you can interrupt, feel, and trust.",
    siteName: "Kinetix UI",
    url: "https://github.com/it-is-amit/physics-ui-kit",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kinetix UI | Spring-powered React components",
    description: "Production-minded React components with spring physics you can interrupt, feel, and trust.",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#0B0B0C",
  colorScheme: "dark light",
};

const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem('kinetix-theme');
    var theme = stored === 'light' || stored === 'dark' ? stored :
      (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    document.documentElement.dataset.theme = theme;
    var motion = localStorage.getItem('kinetix-motion');
    if (motion === 'reduced') document.documentElement.dataset.motion = 'reduced';
  } catch (_) {}
})();`;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeProvider>
          <Toaster position="top-center" />
          <a className="skip-link" href="#main-content">Skip to content</a>
          <div className="site-shell">
            <SiteHeader />
            {children}
            <SiteFooter />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
