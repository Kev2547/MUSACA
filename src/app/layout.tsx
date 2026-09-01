import type { Metadata } from "next";
import "./globals.css";
import { ToastProvider } from "@/components/ui/toast";

export const metadata: Metadata = {
  title: "MUSACA - Mutuelle de Santé Canaan | Organisation de Santé & Développement",
  description:
    "Site officiel institutionnel et plateforme média de la Mutuelle de Santé Canaan (MUSACA). Actions en santé, nutrition, eau potable, WASH et protection communautaire.",
  keywords: ["MUSACA", "Mutuelle de Santé Canaan", "Haïti", "Canaan", "Santé Communautaire", "WASH", "Eau Potable"],
  openGraph: {
    title: "MUSACA - Mutuelle de Santé Canaan",
    description: "Mutuelle de Santé Canaan - Organisation de santé et développement communautaire.",
    type: "website",
    locale: "fr_FR",
    siteName: "MUSACA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="bg-[#fbfdf9] text-[#172015] antialiased">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
