import Header from "@/components/Header";
import "@/styles/globals.css";
import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { Toaster } from "sonner";
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["700"],
});

export const metadata: Metadata = {
  title: "Mundo Pet",
  description:
    "Aqui voce pode ver todos os clientes e servicos agendados para hoje.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${interTight.variable} antialiased`}>
        <Header />
        <div className="max-w-3xl mx-auto">
          <main className="flex flex-1 flex-col mt-12">{children}</main>
        </div>
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
