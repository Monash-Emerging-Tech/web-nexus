import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sponsor MNET | Monash Nexus for Emerging Technologies",
  description:
    "Partner with MNET - Monash University's student team for XR, digital twins and quantum computing. Reach emerging-tech talent, put your brand in front of 8,000+ students, and help build the future.",
};

export default function SponsorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
