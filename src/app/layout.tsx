import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Montserrat } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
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
    { media: "(prefers-color-scheme: dark)", color: "#061619" },
  ],
};

// Runs before first paint: opt in to entrance animations (so content can start
// hidden without flashing), unless the visitor prefers reduced motion. If the JS
// bundle never loads, the fallback timer reveals everything after 4s.
const motionBootstrap = `(function(){try{var d=document.documentElement;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.classList.add("motion");setTimeout(function(){if(!d.classList.contains("motion-live"))d.classList.remove("motion")},4000)}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      data-theme="light"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${montserrat.variable} h-full antialiased [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}
    >
      <body className="min-h-full flex flex-col">
        {/* Light theme only while the toggle is hidden. To restore saved themes, use:
            localStorage.getItem('theme')==='dark'?'dark':'light' */}
        <Script id="theme-init" strategy="beforeInteractive">
          {"try{document.documentElement.dataset.theme='light'}catch(e){}"}
        </Script>
        <Script id="motion-init" strategy="beforeInteractive">
          {motionBootstrap}
        </Script>
        <Motion />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
