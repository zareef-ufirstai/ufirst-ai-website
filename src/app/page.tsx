import type { Metadata } from "next";
import Link from "next/link";
import { HomeHero } from "@/components/sections/home/HomeHero";
import { AboutIntro } from "@/components/sections/home/AboutIntro";
import { WhatWeBuild } from "@/components/sections/home/WhatWeBuild";
import { IndustriesMarkets } from "@/components/sections/home/IndustriesMarkets";
import { PartnersSection } from "@/components/sections/home/PartnersSection";
import { WhyChooseContact } from "@/components/sections/home/WhyChooseContact";
import { getPartners, getServices, getSiteSettings } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

const guides = [
  { title: "AI receptionists for dental practices", description: "Explore missed-call coverage, appointment requests and practical return-on-investment measurement.", href: "/blog/ai-receptionist-for-dental-practices" },
  { title: "AI receptionists for law firms", description: "Learn how voice AI can support client intake, callback requests and human handovers.", href: "/blog/ai-receptionist-for-law-firms-client-intake" },
  { title: "AI chatbot vs AI receptionist", description: "Compare website chat and telephone automation to find the right channel for your customers.", href: "/blog/ai-chatbot-vs-ai-receptionist-business" },
  { title: "AI automation for international businesses", description: "Plan a measurable automation pilot for your business in the UK, USA or other markets.", href: "/blog/ai-automation-services-uk-usa-international-businesses" },
];

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSiteSettings();
  return {
    ...buildMetadata({ title: s.seo.title ?? s.name, description: s.seo.description ?? s.description, path: "/" }),
    title: { absolute: s.seo.title ?? s.name },
  };
}

export default async function HomePage() {
  const [settings, services, partners] = await Promise.all([getSiteSettings(), getServices(), getPartners()]);
  const serviceOptions = [...services.map((s) => s.name), "Not sure yet / general enquiry"];
  return (
    <>
      <HomeHero />
      <AboutIntro />
      <WhatWeBuild />
      <IndustriesMarkets />
      <section aria-labelledby="industry-guides-title" className="bg-[#f3f7fc] px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 id="industry-guides-title" className="text-3xl font-semibold tracking-tight text-[#0b1935] sm:text-4xl">AI solutions in practice</h2>
            <div className="flex flex-wrap items-center gap-5"><Link href="/industries" className="font-semibold text-[#1269b9] underline-offset-4 hover:underline">AI receptionists by industry →</Link><Link href="/blog" className="font-semibold text-[#1269b9] underline-offset-4 hover:underline">Explore all resources →</Link></div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {guides.map((guide) => (
              <Link key={guide.href} href={guide.href} className="group flex flex-col rounded-2xl border border-[#d9e3f0] bg-white p-6 transition-shadow hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#167ed6]">
                <h3 className="mb-3 text-lg font-semibold leading-snug text-[#0b1935]">{guide.title}</h3>
                <p className="mb-5 leading-relaxed text-slate-600">{guide.description}</p>
                <span className="mt-auto font-semibold text-[#1269b9] group-hover:underline">Read guide →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <PartnersSection partners={partners} />
      <WhyChooseContact contact={settings.contact} services={serviceOptions} />
    </>
  );
}
