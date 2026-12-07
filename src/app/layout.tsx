import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { ToastProvider } from "@/components/kit/gravity-toast";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { ThemeProvider } from "@/components/site/theme-provider";

export const metadata: Metadata = {
  metadataBase: new URL("https://github.com/it-is-amit/physics-ui-kit"),
  title: {
    default: "Kinetix UI | Physics-based React components",
    template: "%s | Kinetix UI",
  },
  description: "Open-source React components that fall, bounce and settle like real objects.",
  applicationName: "Kinetix UI",
  authors: [{ name: "Amit Verma", url: "https://github.com/it-is-amit" }],
  creator: "Amit Verma",
  keywords: ["React", "Next.js", "TypeScript", "physics", "UI components", "Matter.js"],
  openGraph: {
    type: "website",
    title: "Kinetix UI | Physics-based React components",
    description: "Open-source React components that fall, bounce and settle like real objects.",
    siteName: "Kinetix UI",
    url: "https://kinetix-ui.dev",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kinetix UI | Physics-based React components",
    description: "Open-source React components that fall, bounce and settle like real objects.",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#F4F1EA",
  colorScheme: "light dark",
};

const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem('kinetix-theme');
    var theme = stored === 'light' || stored === 'dark' ? stored :
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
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
          <ToastProvider>
            <a className="skip-link" href="#main-content">
              Skip to content
            </a>
            <div className="site-shell">
              <SiteHeader />
              {children}
              <SiteFooter />
            </div>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
