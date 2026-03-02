import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Geist, Geist_Mono, Slackey } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const slackey = Slackey({
  variable: "--font-slackey",
  subsets: ["latin"],
  weight: "400",
});

const title = "Free HTML Form Builder | Tailwind CSS Forms - No Login Required";
const description = "Free HTML form builder with Tailwind CSS. Create beautiful forms visually—drag & drop fields, export to HTML, React, or Vue. No login required.";
const keywords = [
    "Tailwind Form Builder", "Tailwind CSS form", "form builder", "React form generator", "Vue form builder", "HTML form builder", "drag and drop form builder", "Tailwind forms",
    "html form builder",
    "free form builder",
    "tailwind form builder",
    "Tailwind CSS form",
    "form builder",
    "React form generator",
    "Vue form builder",
    "drag and drop form builder",
    "Tailwind forms",
    "free html form generator",
    "no code form builder",
    "visual form builder"
];
export const metadata: Metadata = {
  title,
  description,
  keywords: keywords,
  authors: [{ name: "Sheet Monkey" }],
  creator: "Sheet Monkey",
  icons: {
    icon: "/info.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    title,
    description,
    siteName: "Tailwind Form Builder",
    images: ["/card.png"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/card.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://tailwind-form-builder.sheetmonkey.io'
  }
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "name": "Tailwind Form Builder",
      "applicationCategory": "DeveloperApplication",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "operatingSystem": "Web Browser",
      "description": "Free HTML form builder with Tailwind CSS. Create beautiful forms visually—drag & drop fields, export to HTML, React, or Vue. No signup required.",
      "softwareVersion": "1.0",
      "author": {
        "@type": "Person",
        "name": "Levi Nunnink"
      },
      "featureList": [
        "Drag and drop form builder",
        "Export to HTML, React, Vue",
        "Tailwind CSS styling",
        "No signup required",
        "Dark mode support",
        "Multiple field types"
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is this HTML form builder really free?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes! Our Tailwind form builder is 100% free with no signup required. Build unlimited forms and export the code as many times as you need. There are no premium tiers, paywalls, or feature restrictions."
          }
        },
        {
          "@type": "Question",
          "name": "Can I use the forms with any framework?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Absolutely. Export to vanilla HTML, React (JSX with hooks), or Vue (Composition API). The generated forms work with any project using Tailwind CSS. You can also easily adapt the exported code for other frameworks like Angular, Svelte, or Next.js."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need to install anything?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No installation needed. Use the form builder directly in your browser, then copy the generated code into your project. You'll need Tailwind CSS set up in your project to use the exported forms, but the builder itself is entirely web-based."
          }
        }
      ]
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${slackey.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
