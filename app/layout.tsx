import type { Metadata } from "next";
import { Poppins, Sora } from "next/font/google";
import CustomCursor from "@/components/CustomCursor";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yogeshkhanal.vercel.app"),
  title: {
    default: "Yogesh Khanal | Business Development & Hospitality Leader",
    template: "%s | Yogesh Khanal",
  },
  description:
    "Hospitality and business development professional based in the United Kingdom. Experienced leader across premium hotels, private members' clubs, and client-facing business roles — currently Business Development Manager at ASL Management Services.",
  keywords: [
    "Yogesh Khanal",
    "Business Development Manager",
    "Hospitality Leadership",
    "Front of House",
    "Meetings and Events",
    "United Kingdom",
    "ASL Management Services",
  ],
  authors: [{ name: "Yogesh Khanal" }],
  creator: "Yogesh Khanal",
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://yogeshkhanal.vercel.app",
    siteName: "Yogesh Khanal Portfolio",
    title: "Yogesh Khanal | Business Development & Hospitality Leader",
    description:
      "Hospitality and business development professional based in the United Kingdom — building relationships, leading teams, and delivering results.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yogesh Khanal | Business Development & Hospitality Leader",
    description:
      "Hospitality and business development professional based in the United Kingdom — building relationships, leading teams, and delivering results.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('yk-theme');
    var theme = stored === 'light' || stored === 'dark' ? stored : 'dark';
    var root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    root.style.colorScheme = theme;
  } catch (e) {
    document.documentElement.classList.add('dark');
    document.documentElement.style.colorScheme = 'dark';
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${poppins.variable} ${sora.variable} font-sans antialiased`}
      >
        <ThemeProvider>
          <CustomCursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
