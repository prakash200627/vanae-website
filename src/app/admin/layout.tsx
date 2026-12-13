import type { Metadata } from "next";

const adminDescription = "Private administration for VANAE enquiries.";

export const metadata: Metadata = {
  title: {
    absolute: "VANAE Admin",
  },
  description: adminDescription,
  keywords: [],
  alternates: {
    canonical: null,
  },
  openGraph: {
    title: "VANAE Admin",
    description: adminDescription,
    images: [],
  },
  twitter: {
    card: "summary",
    title: "VANAE Admin",
    description: adminDescription,
    images: [],
  },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
