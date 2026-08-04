import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, Space_Grotesk } from "next/font/google";
import { APP_NAME } from "@labourera/config";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${APP_NAME} — Hire trusted labour, find work that pays`,
    template: `%s | ${APP_NAME}`,
  },
  description:
    "LabourEra is the trusted marketplace connecting skilled workers with people who need work done. Register as a labour, post a job as a customer, or hire a verified professional in minutes.",
  applicationName: APP_NAME,
  keywords: [
    "labour",
    "labour app",
    "hire workers",
    "find jobs",
    "construction",
    "electrician",
    "plumber",
    "home services",
  ],
  authors: [{ name: APP_NAME }],
  openGraph: {
    title: APP_NAME,
    description:
      "Hire trusted labour. Find work that pays. The LabourEra marketplace.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

// Inline script that runs before React hydrates and applies the persisted
// theme so users never see a flash of the wrong colours.
const themeScript = `
(function() {
  try {
    var stored = localStorage.getItem('labourera-theme');
    var prefers = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var dark = stored ? stored === 'dark' : prefers;
    if (dark) document.documentElement.classList.add('dark');
  } catch (e) {}
})();
`;

// Match Next 15's generated `LayoutProps` shape exactly so the auto-generated
// `Diff<LayoutProps, FirstArg<TEntry['default']>>` type check passes.
export default function RootLayout({
  children,
}: {
  children: ReactNode;
}): JSX.Element {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-app text-app antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
