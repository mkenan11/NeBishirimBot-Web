import { ViewTransition } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    // Landing ilə app arasında keçid yumşaq crossfade olur (səhifə dəyişəndə də).
    <ViewTransition>
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </ViewTransition>
  );
}
