import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/sections/hero";
import { Menu } from "@/components/sections/menu";
import { Finishes } from "@/components/sections/finishes";
import { Studio } from "@/components/sections/studio";
import { SocialFeed } from "@/components/sections/social-feed";
import { Faq } from "@/components/sections/faq";
import { CtaBand } from "@/components/sections/cta-band";
import {
  faqJsonLd,
  nailSalonJsonLd,
  websiteJsonLd,
} from "@/lib/structured-data";

export default function Home() {
  const jsonLd = [nailSalonJsonLd(), faqJsonLd(), websiteJsonLd()];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />
      <main id="main">
        <Hero />
        <Menu />
        <Finishes />
        <Studio />
        <SocialFeed />
        <Faq />
        <CtaBand />
      </main>
      <SiteFooter />
    </>
  );
}
