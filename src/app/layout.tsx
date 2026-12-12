import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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

export const metadata: Metadata = {
  title: {
    default: "Argus Lane | AI Consulting & Solutions",
    template: "%s | Argus Lane",
  },
  description:
    "Argus Lane is an AI consulting company helping businesses plan, build and scale AI: strategy, generative AI, AI agents, machine learning, data engineering and responsible AI.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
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
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBootstrap }} />
      </head>
      <body className="min-h-full flex flex-col">
        <Motion />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
