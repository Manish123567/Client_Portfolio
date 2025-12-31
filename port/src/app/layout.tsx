import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Skills from '../app/skills/page';
import Certificates from '../app/certificates/page';
import Experience from '../app/experience/page';
import Expertise from '../app/expertise/page';
import Contact from '../app/contact/page';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Shailesh Kumar Yadav",
  description: "portfolio of network security engineer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}
      <Skills/>
    <Certificates/>
    <Experience/>
    <Expertise/>
    <Contact/> 
      </body>
    </html>
  );
}
