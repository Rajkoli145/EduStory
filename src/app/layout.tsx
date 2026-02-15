import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Background from "@/components/Background";
import AuthProvider from "@/components/AuthProvider";
import ConditionalLayout from "@/components/ConditionalLayout";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "EduStory — Story-Driven Learning Generator",
  description: "Turn any topic into an educational story and interactive quiz.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <Background />
          <div className="flex min-h-screen">
            <Sidebar />
            <ConditionalLayout>
              {children}
            </ConditionalLayout>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
