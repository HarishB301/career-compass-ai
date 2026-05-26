export const dynamic = "force-dynamic";
import './globals.css'
import type { Metadata } from "next";
import {
  ClerkProvider,
  SignedIn,
  UserButton,
} from "@clerk/nextjs";
import { Geist, Geist_Mono } from "next/font/google";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Career Compass AI",
  description:
    "Your AI-powered career guide. Get personalized 12-month plans, track progress, and chat with Jake, your 24/7 career assistant.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider publishableKey="pk_test_bm92ZWwtbWFuYXRlZS01My5jbGVyay5hY2NvdW50cy5kZXYk">
      <html lang="en">
        <body
          className={`${geistSans.variable} ${geistMono.variable} bg-[#393028] overflow-x-hidden antialiased bg-background text-foreground`}
        >
          <SignedIn>
            <header className="border-b border-border bg-card/60 backdrop-blur-sm">
              <div className="mx-auto  flex w-full max-w-[1440px] items-center justify-end gap-2 px-6 py-3 sm:px-10 lg:px-16">
                <UserButton
                  appearance={{
                    elements: {
                      avatarBox: "w-8 h-8",
                    },
                  }}
                />
              </div>
            </header>
          </SignedIn>
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
