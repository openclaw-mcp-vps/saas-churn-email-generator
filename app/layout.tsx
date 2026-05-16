import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChurnShield – Generate Personalized Churn Prevention Emails",
  description: "AI-powered retention emails based on user behavior and cancellation reasons. Built for SaaS founders and customer success managers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4e3b7565-30bb-4892-8952-ecde64da44fa"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
