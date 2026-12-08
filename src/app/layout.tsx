import { Suspense } from "react";
import type { Metadata } from "next";
import "./globals.css";
import { ToasterProvider } from "@/providers/toast-provider";
import Analytics from "@/components/gtmComponent";

export const metadata: Metadata = {
  metadataBase: new URL("https://mariachon.com.mx"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <Suspense>
          <Analytics />
        </Suspense>
        <ToasterProvider />

        {children}
      </body>
    </html>
  );
}
