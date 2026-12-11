/* eslint-disable @next/next/no-page-custom-font -- The App Router root layout loads these fonts for every route. */
import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://sharon-emmanuel-web3-porfolio.vercel.app"),
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
  },
  title: "Sharon Emmanuel — Blockchain & Integration Engineer",
  description:
    "Blockchain engineer specializing in Solidity, TypeScript, Web3 infrastructure, DeFi and smart contract integration.",
  openGraph: {
    title: "Sharon Emmanuel — Blockchain & Web3 Integration Engineer",
    description:
      "Solidity, TypeScript, DeFi, cross-chain systems and end-to-end Web3 product development.",
    type: "website",
    images: ["/Portfolio-Img.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sharon Emmanuel — Software Engineer & Web3 Developer",
    description:
      "Building digital products across frontend, backend, and blockchain infrastructure.",
    images: ["/Portfolio-Img.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{
          __html: `try {
            if (localStorage.getItem("portfolio-theme") === "dark") {
              document.documentElement.dataset.theme = "dark";
            }
          } catch {}`,
        }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <Header />
        <main className="site-enter flex-grow w-full">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
