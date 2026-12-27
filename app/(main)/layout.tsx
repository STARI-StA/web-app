import type { Metadata } from "next";
import { inter } from "@/app/ui/fonts";

import "@/app/globals.css";
import Banner from "@/app/ui/banner";
import { Menu } from "@/app/ui/menu";
import Footer from "@/app/ui/footer";

export const metadata: Metadata = {
  title: "STARI - The St Andrews Rocketry Initiative",
  description: "STARI is the St Andrews Rocketry Initiative. We are a student-led group working on custom aerospace solutions with custom hardware.",
  openGraph: {
    siteName: 'The St Andrews Rocketry Initiative',
    title: 'STARI - The St Andrews Rocketry Initiative',
    description:
      'STARI is the St Andrews Rocketry Initiative. We are a student-led group working on custom aerospace solutions with custom hardware.',
    url: 'https://www.stari-aerospace.com',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.className} antialiased scrollbar-none overflow-x-hidden`}
    >
      <head>
        <meta name="description" content="STARI is the St Andrews Rocketry Initiative. We develop advanced aerospace solutions with custom hardware."></meta>
      </head>
      <body className="select-none overflow-x-hidden min-h-screen">
        <div className="flex flex-col w-full min-h-screen">
          <Banner />

          <main>
            {children}
          </main>

          <Footer/>
          <Menu/>
        </div>
      </body>
    </html>
  );
}
