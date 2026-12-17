import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { BackToTop } from "@/components/ui/BackToTop";
import { DesktopSidebar } from "@/components/navigation/DesktopSidebar";
import { MobileNavigation } from "@/components/navigation/MobileNavigation";
import { NavigationProvider } from "@/components/providers/NavigationProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { profile, SITE_URL } from "@/data/profile";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-playfair",
  display: "swap",
});

const description =
  "Explore Yogesh Khanal's professional journey, business development expertise, hospitality experience, leadership capabilities and academic background.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Yogesh Khanal | Business Development & Hospitality Professional",
    template: "%s | Yogesh Khanal",
  },
  description,
  applicationName: "Yogesh Khanal",
  authors: [{ name: profile.name, url: profile.linkedin }],
  creator: profile.name,
  keywords: [
    "Yogesh Khanal",
    "Business Development",
    "Hospitality",
    "United Kingdom",
    "ASL Management Services",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: SITE_URL,
    siteName: "Yogesh Khanal",
    title: "Yogesh Khanal | Business Development & Hospitality Professional",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Yogesh Khanal | Business Development & Hospitality Professional",
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
    { media: "(prefers-color-scheme: dark)", color: "#10141C" },
  ],
};

const themeInitScript = `(function(){try{var s=localStorage.getItem('yk-theme')||'system';var dark=window.matchMedia('(prefers-color-scheme: dark)').matches;var r=s==='light'||s==='dark'?s:(dark?'dark':'light');var e=document.documentElement;e.classList.remove('light','dark');e.classList.add(r);e.style.colorScheme=r;}catch(err){}})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.currentRole,
  url: SITE_URL,
  sameAs: [profile.linkedin],
  address: {
    "@type": "PostalAddress",
    addressCountry: "GB",
  },
  worksFor: {
    "@type": "Organization",
    name: profile.currentCompany,
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Bedfordshire",
  },
  knowsAbout: [
    "Business development",
    "Hospitality",
    "Meetings and events",
    "Food and beverage operations",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${playfair.variable}`}
    >
      <body className="bg-canvas font-sans text-ink antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          <NavigationProvider>
            <a
              href="#content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-paper focus:px-4 focus:py-2 focus:text-sm focus:text-ink focus:shadow-nav"
            >
              Skip to content
            </a>
            <DesktopSidebar />
            <MobileNavigation />
            {children}
            <BackToTop />
          </NavigationProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
