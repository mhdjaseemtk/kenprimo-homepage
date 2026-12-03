import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "KENPRIMO | Brand, Digital & Marketing Agency in Kerala, India",
  description:
    "KENPRIMO is your partner in all things digital: brand strategy, websites, apps and performance marketing for growing businesses across India, UAE, Malaysia, Singapore and the UK.",
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/logo.svg` },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
