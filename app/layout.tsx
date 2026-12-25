import type { Metadata } from "next";
import { Fraunces, IBM_Plex_Mono, Source_Sans_3 } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const sans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://sampathmora.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sampath Mora — Staff Software Engineer",
    template: "%s · Sampath Mora",
  },
  description:
    "Staff Software Engineer in Atlanta building end-to-end web applications with clean, scalable architecture and a focus on business-critical impact.",
  applicationName: "Sampath Mora",
  authors: [{ name: "Sampath Mora", url: siteUrl }],
  keywords: [
    "Sampath Mora",
    "Staff Software Engineer",
    "Atlanta",
    "Full-stack engineer",
    "Java",
    "Spring Boot",
    "Angular",
    "React",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Sampath Mora",
    title: "Sampath Mora — Staff Software Engineer",
    description:
      "Staff Software Engineer in Atlanta building end-to-end web applications with clean, scalable architecture.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sampath Mora — Staff Software Engineer",
    description:
      "Staff Software Engineer in Atlanta building end-to-end web applications with clean, scalable architecture.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem("theme");
    var theme = stored === "light" || stored === "dark"
      ? stored
      : (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "light");
  }
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-bg font-sans text-ink">
        <Script id="theme-init" strategy="beforeInteractive">
          {themeScript}
        </Script>
        <a
          href="#top"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-bg-elev focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
