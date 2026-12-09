import type { Metadata } from "next";
import { display, body } from "./font";
import "./globals.css";

export const metadata: Metadata = {
  title: "Inforisen – World's Best & Cheapest SMM Panel",
  description:
    "4,562+ services across 12 platforms. 2.4M+ orders delivered. Starting at $0.01/1K.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display} ${body} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0B0B0B] font-sans text-white">
        {children}
      </body>
    </html>
  );
}