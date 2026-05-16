import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DevNegotiate – Track & Win Salary Negotiations",
  description: "Track offer details, negotiation tactics, and outcomes. Get data-driven strategies to maximize your developer salary."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2369ebbc-84ce-45be-a382-620e94937234"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
