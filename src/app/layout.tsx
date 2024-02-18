import { Suspense } from "react";
import "./globals.css";
import { ToasterProvider } from "@/providers/toast-provider";
import Analytics from "@/components/gtmComponent";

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
