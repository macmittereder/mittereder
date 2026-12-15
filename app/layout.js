import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

export const metadata = {
  title: "Mackenzie Mittereder - Software Engineer",
  description:
    "Mackenzie Mittereder is a full-stack software engineer who builds web applications with React and .NET.",
  keywords:
    "software engineer, full-stack developer, React, Next.js, portfolio",
  authors: [{ name: "Mackenzie Mittereder" }],
  openGraph: {
    title: "Mackenzie Mittereder - Software Engineer",
    description:
      "Full-stack software engineer building web applications with React and .NET.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
