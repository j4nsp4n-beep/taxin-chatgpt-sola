import type { Metadata } from "next";
import { Razlaga } from "./razlaga";

const description =
  "Lokalna predhodna ocena enega ponavljajočega se procesa. Na podlagi vaših odgovorov preveri pogostost, človeški pregled in posledice napake.";

export const metadata: Metadata = {
  title: "Ocena procesa za varen AI preizkus",
  description,
  alternates: { canonical: "https://aisistemi.si/ocena-procesa" },
  openGraph: {
    title: "Ocena procesa za varen AI preizkus | AI Sistemi",
    description,
    url: "https://aisistemi.si/ocena-procesa",
    type: "website",
    images: [
      {
        url: "/brand/aisistemi-wordmark.png",
        width: 1265,
        height: 281,
        alt: "AI Sistemi",
      },
    ],
  },
};

export default function OcenaProcesaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Razlaga />
    </>
  );
}
