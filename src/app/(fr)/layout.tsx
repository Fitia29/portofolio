import "../globals.css";
import { Document } from "@/components/layout/Document";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("fr");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document locale="fr">{children}</Document>;
}
