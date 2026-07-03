import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { SiteChromeFooter, SiteChromeHeader } from "@/components/site-chrome";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Voxility Case Studies",
  description:
    "Client case studies from Voxility — revenue architecture for appointment-driven service businesses.",
  metadataBase: new URL("https://voxility.ai"),
};

const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem('voxility-theme');
    var theme = stored || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.classList.add(theme);
    document.documentElement.setAttribute('data-color-scheme', theme);
  } catch (e) {
    document.documentElement.classList.add('light');
    document.documentElement.setAttribute('data-color-scheme', 'light');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} light`}
      data-color-scheme="light"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <meta name="theme-color" content="#FAF7F4" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#070708" media="(prefers-color-scheme: dark)" />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <ThemeProvider>
          <SiteChromeHeader />
          {children}
          <SiteChromeFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
