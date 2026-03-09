import type { Metadata } from "next";
import "@/config/styles/globals.css";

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
        {children}
      </body>
    </html>
  );
}
