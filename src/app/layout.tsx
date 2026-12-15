import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import Animate from "@/components/Animate";

// One family, two weights (400 and 500) across the site.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "ArgusLane | Applied AI Consulting and AI-native Wayfinding",
    template: "%s | ArgusLane",
  },
  description:
    "ArgusLane is an applied AI consulting and AI-native wayfinding firm helping enterprises decide with evidence and deploy with control.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#092328" },
  ],
};

// Runs before first paint: opts in to scroll animations (so content can start hidden
// without flashing) unless the visitor prefers reduced motion. If the JS bundle never
// loads, the fallback timer shows everything after 3s.
const animBootstrap = `(function(){try{var d=document.documentElement;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.classList.add("anim");setTimeout(function(){if(!d.classList.contains("anim-live"))d.classList.remove("anim")},3000)}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      data-theme="light"
      suppressHydrationWarning
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {/* Light theme only while the toggle is hidden. To restore saved themes, use:
            localStorage.getItem('theme')==='dark'?'dark':'light' */}
        <Script id="theme-init" strategy="beforeInteractive">
          {"try{document.documentElement.dataset.theme='light'}catch(e){}"}
        </Script>
        <Script id="anim-init" strategy="beforeInteractive">
          {animBootstrap}
        </Script>
        <Animate />
        <Cursor />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
