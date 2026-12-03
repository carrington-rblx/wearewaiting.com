import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "We Are Waiting | Public Accountability Tracker",
  description: "An independently operated public-interest tracker for reviewing claims, source documents, and the status of proposed rescissions and housing directives.",
  metadataBase: new URL("https://wearewaiting.com"),
  openGraph: {
    title: "We Are Waiting | Public Accountability Tracker",
    description: "Follow the documents. Check the numbers. Track the response.",
    url: "https://wearewaiting.com",
    siteName: "We Are Waiting",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
