import type React from "react";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { AiAssistant } from "@/components/ai-assistant";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Leandro Tenório — IA aplicada e Machine Learning",
  description:
    "Agentes de atendimento, busca documental e machine learning. Conheça os projetos de Leandro Tenório, seus testes e demonstrações.",
  generator: "v0.app",
  manifest: "/logos/site.webmanifest?v=studio",
  icons: {
    icon: [
      { url: "/logos/favicon.svg?v=studio", type: "image/svg+xml" },
      { url: "/logos/favicon-32x32.png?v=studio", type: "image/png", sizes: "32x32" },
      { url: "/logos/favicon-96x96.png?v=studio", type: "image/png", sizes: "96x96" },
    ],
    apple: [{ url: "/logos/apple-touch-icon.png?v=studio", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#F7F7FB",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={inter.variable}>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Analytics />
          <Toaster richColors closeButton />
          <AiAssistant showLauncher={true} />
        </ThemeProvider>
      </body>
    </html>
  );
}
