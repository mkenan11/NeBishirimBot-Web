import type { Metadata } from "next";
import { AccountSection } from "@/components/app/AccountSection";
import { PantryScreen } from "@/components/app/PantryScreen";
import { site } from "@/content/site";

// /app axtarışda çıxmır (layout: noindex), amma canonical və og:url ana səhifəni yox, özünü göstərir.
export const metadata: Metadata = {
  title: "Ərzaqlarım",
  alternates: { canonical: "/app" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/app",
    siteName: site.name,
    title: `Ərzaqlarım — ${site.name}`,
    description: site.description,
  },
};

export default function PantryPage() {
  return (
    <PantryScreen>
      <AccountSection />
    </PantryScreen>
  );
}
