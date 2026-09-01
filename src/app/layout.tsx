import type { Metadata } from "next";
import "./globals.css";
import { ToastProvider } from "@/components/ui/toast";

export const metadata: Metadata = {
  title: "MUSACA - Mutuelle de Santé Canaan | RDC (Ituri & Nord-Kivu)",
  description:
    "Site officiel institutionnel et plateforme média de la Mutuelle de Santé Canaan (MUSACA). Actions en santé, nutrition, eau potable, WASH et protection communautaire en RDC.",
  keywords: ["MUSACA", "Mutuelle de Santé Canaan", "RDC", "Ituri", "Bunia", "Beni", "Santé Communautaire", "WASH", "Assurance Maladie"],
  icons: {
    icon: [
      { url: "/logo.jpg", type: "image/jpeg" },
    ],
    shortcut: ["/logo.jpg"],
    apple: ["/logo.jpg"],
  },
  openGraph: {
    title: "MUSACA - Mutuelle de Santé Canaan",
    description: "Mutuelle de Santé Canaan - Organisation de santé et développement communautaire en RDC.",
    type: "website",
    locale: "fr_FR",
    siteName: "MUSACA",
    images: [{ url: "/logo.jpg" }],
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
