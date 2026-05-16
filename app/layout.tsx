import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Discord Stage Queue Manager",
  description: "Manage speaker queues in Discord stage channels with time limits, hand-raising, and automated speaker rotation."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6995fdf8-6de6-451b-a12d-359a3d003185"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
