import { notFound } from "next/navigation";
import { hasLocale, Locales, loadDictionary } from "./dictionaries";
import { Big_Shoulders, Atkinson_Hyperlegible } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import type { Metadata } from "next";
import { siteUrl } from "@/content/site";

export const metadata: Metadata = { metadataBase: new URL(siteUrl) };

export async function generateStaticParams() {
  return Locales.map((lang) => ({ lang }));
}

const bigShoulders = Big_Shoulders({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-bigshoulders",
});

const atkinson = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-atkinson",
});

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) {
    notFound();
  }

  const dict = await loadDictionary(lang);

  return (
    <html
      lang={lang}
      className={`${bigShoulders.variable} ${atkinson.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader lang={lang} text={dict.site} />
        <div className="flex-1" id="content">
          {children}
        </div>
        <SiteFooter lang={lang} text={dict.site} />
      </body>
    </html>
  );
}
