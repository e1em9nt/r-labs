import type { Metadata } from "next";
import "@/config/styles/globals.css";
import { QueryProvider } from "@/app/shared/ui";

export const metadata: Metadata = {
  title: "Homework",
  description: "My homework",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>
        {children} 
        </QueryProvider>
      </body>
    </html>
  );
}
