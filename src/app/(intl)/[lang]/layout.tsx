import "../../globals.css";
import { notFound } from "next/navigation";
import { Document } from "@/components/layout/Document";
import { isLocale, OTHER_LOCALES } from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";

interface Props {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () => OTHER_LOCALES.map((lang) => ({ lang }));

export async function generateMetadata({ params }: Omit<Props, "children">) {
  const { lang } = await params;
  return isLocale(lang) ? buildMetadata(lang) : {};
}

export default async function Layout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <Document locale={lang}>{children}</Document>;
}
