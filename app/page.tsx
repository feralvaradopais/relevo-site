import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { GridOverlay } from "@/components/site/GridOverlay";
import { Hero } from "@/components/hero/Hero";
import { Problem } from "@/components/sections/Problem";
import { Vision } from "@/components/sections/Vision";
import { Solutions } from "@/components/sections/Solutions";
import { SystemsLab } from "@/components/sections/SystemsLab";
import { Method } from "@/components/sections/Method";
import { Studio } from "@/components/sections/Studio";
import { ConversationSection } from "@/components/sections/ConversationSection";

export default function Home() {
  return (
    <>
      <div id="top" />
      <SiteHeader />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <Problem />
        <Vision />
        <Solutions />
        <SystemsLab />
        <Method />
        <Studio />
        <ConversationSection />
      </main>
      <SiteFooter />
      <GridOverlay />
    </>
  );
}
