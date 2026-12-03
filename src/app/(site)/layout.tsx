import { ViewTransition } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    // Landing ilə app arasında keçid yumşaq crossfade olur (səhifə dəyişəndə də).
    <ViewTransition>
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <Footer />
    </ViewTransition>
  );
}
