import type { Metadata } from "next";
import { Slackey } from "next/font/google";
import Image from "next/image";
import Link from "next/link";

const slackey = Slackey({
  variable: "--font-slackey",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "About - Free HTML Form Builder with Tailwind CSS",
  description: "Learn about our free HTML form builder for Tailwind CSS. Create beautiful forms with drag and drop, export to HTML, React, or Vue. No signup required.",
  alternates: {
    canonical: "https://tailwind-form-builder.sheetmonkey.io/about",
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-6 pt-6 relative z-10">
        <div className="mb-6">
          <Link href="/" className="inline-block px-4 py-2 bg-white dark:bg-gray-800 text-black dark:text-white border border-black/10 dark:border-gray-700 rounded hover:bg-white/90 dark:hover:bg-gray-700 transition-colors">
            ← Back to Form Builder
          </Link>
        </div>
        <div className="flex flex-row gap-3 items-start">
        <Image src="/info.png" width={60} height={60} alt="Icon" className="mt-6" />
        <h1 className={`text-4xl md:text-5xl py-6 font-bold text-[#e0322f] dark:text-[#ff4a47] mb-6 ${slackey.className}`}>
          Free HTML Form Builder with Tailwind CSS
        </h1>
        </div>
        <p className="text-lg md:text-xl text-black/80 dark:text-gray-300 mb-8">
          Create beautiful, responsive HTML forms in minutes with our free drag-and-drop form builder.
          Built for Tailwind CSS, export clean code for HTML, React, or Vue. No signup or login required.
        </p>
      </section>
      <div className="absolute bg-[#cce9fe] dark:bg-gray-900/50 pointer-events-none top-0 z-0 h-screen w-full">
        <Image
            src="/about-hero.png"
            width={600}
            height={300}
            alt="Tailwind Form Builder interface showing drag and drop form creation"
            className="right-0 absolute bottom-0 z-0 object-cover pointer-events-none hidden lg:block dark:hidden"
          />

          <Image
            src="/hero-3.png"
            width={600}
            height={300}
            alt="Tailwind Form Builder interface showing drag and drop form creation"
            className="right-0 fixed bottom-0 z-0 object-cover pointer-events-none hidden lg:block dark:block"
          />
      </div>
      {/* About Section */}
      <section className="max-w-5xl mx-auto px-6 pb-6">
        <div className="z-10 relative">
          <div className="space-y-4 text-black/80 dark:text-gray-300">
            <div className="p-6 bg-white dark:bg-gray-800 border border-black/10 dark:border-gray-700 border-r-4 border-b-4">
            <p>
              This project is sponsored by and created by{" "}
              <a href="https://sheetmonkey.io?utm_source=tailwind-form-builder&utm_medium=about" className="font-medium underline hover:text-black dark:hover:text-white transition-colors">
                Sheet Monkey
              </a>. Sheet Monkey connects forms on any platform to Google Sheets, making form
              submissions easy to manage. If you&apos;re building forms for Tailwind, we bet you&apos;ll
              love Sheet Monkey.
            </p>
            <a href="https://sheetmonkey.io?utm_source=tailwind-form-builder&utm_medium=about" className="inline-block mt-4 dark:p-3 dark:rounded-md dark:px-6 dark:bg-white">
              <img
                src="https://sheetmonkey.io/logo@2x.png"
                width={140}
                height={26}
                alt="Sheet Monkey: Submit your forms to Google Sheets"
              />
            </a>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="max-w-5xl mx-auto px-6 py-14 z-10 relative">
        <h2 className={`text-3xl font-bold text-black dark:text-white mb-10 ${slackey.className}`}>
          How to Build Forms with Tailwind CSS
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <div className="w-12 h-12 bg-[#189a4b] dark:bg-[#20b85c] text-white flex items-center justify-center text-2xl font-bold mb-4 border border-r-4 border-b-4 border-black dark:border-gray-700">
              1
            </div>
            <h3 className="text-xl font-semibold text-black dark:text-white mb-3">Drag & Drop Fields</h3>
            <p className="text-black/70 dark:text-gray-400">
              Add text inputs, emails, selects, checkboxes, and more. Our HTML form builder
              supports all standard form field types including advanced compound fields like
              name and address.
            </p>
          </div>
          <div >
            <div className="w-12 h-12 bg-[#189a4b] dark:bg-[#20b85c] text-white flex items-center justify-center text-2xl font-bold mb-4 border border-r-4 border-b-4 border-black dark:border-gray-700">
              2
            </div>
            <h3 className="text-xl font-semibold text-black dark:text-white mb-3">Customize Styling</h3>
            <p className="text-black/70 dark:text-gray-400">
              Choose from multiple Tailwind themes (Default, Simple, Underline, or Solid),
              adjust field spacing, and preview your forms in light or dark mode in real-time.
            </p>
          </div>
          <div className="">
            <div className="w-12 h-12 bg-[#189a4b] dark:bg-[#20b85c] text-white flex items-center justify-center text-2xl font-bold mb-4 border border-r-4 border-b-4 border-black dark:border-gray-700">
              3
            </div>
            <h3 className="text-xl font-semibold text-black dark:text-white mb-3">Export Code</h3>
            <p className="text-black/70 dark:text-gray-400">
              Get clean, production-ready code for HTML, React (with hooks), or Vue (Composition API).
              Copy and paste directly into your project. No build process required.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto mt-12 px-6 py-16 z-10 relative">
        <h2 className={`text-3xl font-bold text-black dark:text-white text-center mb-10 ${slackey.className}`}>
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          <div className=" p-6">
            <h3 className="text-xl font-semibold text-black dark:text-white mb-3">
              Is this HTML form builder really free?
            </h3>
            <p className="text-black/70 dark:text-gray-400">
              Yes! Our Tailwind form builder is 100% free with no signup required. Build unlimited
              forms and export the code as many times as you need. There are no premium tiers,
              paywalls, or feature restrictions.
            </p>
          </div>

          <div className="p-6">
            <h3 className="text-xl font-semibold text-black dark:text-white mb-3">
              Can I use the forms with any framework?
            </h3>
            <p className="text-black/70 dark:text-gray-400">
              Absolutely. Export to vanilla HTML, React (JSX with hooks), or Vue (Composition API).
              The generated forms work with any project using Tailwind CSS. You can also easily
              adapt the exported code for other frameworks like Angular, Svelte, or Next.js.
            </p>
          </div>

          <div className="p-6">
            <h3 className="text-xl font-semibold text-black dark:text-white mb-3">
              Do I need to install anything?
            </h3>
            <p className="text-black/70 dark:text-gray-400">
              No installation needed. Use the form builder directly in your browser, then copy the
              generated code into your project. You&apos;ll need Tailwind CSS set up in your project
              to use the exported forms, but the builder itself is entirely web-based.
            </p>
          </div>

          <div className="p-6">
            <h3 className="text-xl font-semibold text-black dark:text-white mb-3">
              What form fields are supported?
            </h3>
            <p className="text-black/70 dark:text-gray-400">
              We support all standard HTML form fields including text, email, phone, number, URL,
              date, textarea, select dropdowns, checkboxes, radio buttons, file uploads, and hidden
              fields. We also offer compound fields like full name and address that generate multiple
              related inputs.
            </p>
          </div>

          <div className="p-6">
            <h3 className="text-xl font-semibold text-black dark:text-white mb-3">
              How do I submit the forms to a backend?
            </h3>
            <p className="text-black/70 dark:text-gray-400">
              The exported code includes a basic form structure with method and action attributes
              that you can customize. For easy form submissions without backend code, check out{" "}
              <a href="https://sheetmonkey.io?utm_source=tailwind-form-builder&utm_medium=about-faq" className="font-medium underline hover:text-black dark:hover:text-white transition-colors">
                Sheet Monkey
              </a>, which lets you send form data directly to Google Sheets with just a few lines of code.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-6 py-16 text-center z-10 relative">
        <div className="bg-black dark:bg-gray-800 text-white rounded-lg p-12 shadow-xl border border-black dark:border-gray-700 border-r-4 border-b-4">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Build Your Form?
          </h2>
          <p className="text-lg text-white/80 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Start creating beautiful Tailwind CSS forms right now. No signup, no waiting, no limits.
          </p>
          <Link
            href="/"
            className="inline-block px-8 py-4 bg-white dark:bg-gray-900 text-black dark:text-white rounded-lg hover:bg-white/90 dark:hover:bg-gray-950 transition-colors font-semibold text-lg border border-black/10 dark:border-gray-700"
          >
            Launch Form Builder →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-black/10 dark:border-gray-800 bg-white/30 dark:bg-gray-900/80 mt-12 relative z-10">
        <div className="max-w-5xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-black/60 dark:text-gray-100 text-sm">
              Built with Next.js and Tailwind CSS • MIT License
            </div>
            <div className="flex items-center gap-6">
              <a
                href="https://github.com/levinunnink/tailwind-form-builder"
                target="_blank"
                rel="noopener noreferrer"
                className="text-black/60 dark:text-gray-100 hover:text-black dark:hover:text-white transition-colors text-sm flex flex-row items-center gap-1"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                GitHub
              </a>
              <a
                href="https://sheetmonkey.io?utm_source=tailwind-form-builder&utm_medium=about-footer"
                target="_blank"
                rel="noopener noreferrer"
                className="text-black/60 dark:text-gray-100 hover:text-black dark:hover:text-white transition-colors text-sm flex flex-row items-center gap-1"
              >
                <img src="https://sheetmonkey.io/favicon.ico" width="16" height={16} alt="Sheet Monkey: Submit your forms to Google Sheets" className="rounded-full" />
                Sheet Monkey
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
