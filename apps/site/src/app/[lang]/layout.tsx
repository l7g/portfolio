import { notFound } from "next/navigation";
import { hasLocale, Locales } from "./dictionaries";
import { Big_Shoulders, Atkinson_Hyperlegible } from "next/font/google";
import "./globals.css";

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
  weight: ["400", "700"], // più pesi: un array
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

  return (
    <html
      lang={lang}
      className={`${bigShoulders.variable} ${atkinson.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
