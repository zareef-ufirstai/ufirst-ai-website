import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const products = [
  { name: "DiasporaBuild", text: "Manage a construction project in Africa from anywhere, with verified professionals, live progress tracking and secure milestone payments." },
  { name: "Lumina Real Estate AI", text: "AI-powered underwriting, asset management and portfolio analytics for real estate." },
];

export function ProductLinks() {
  return (
    <Section labelledBy="our-products-title">
      <SectionHeading id="our-products-title" title="Our products" description="Explore the AI products in the uFirst AI portfolio." />
      <ul className="mt-10 grid gap-5 md:grid-cols-2">
        {products.map((p) => (
          <li key={p.name} className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6">
            <h3 className="font-display text-xl font-bold">{p.name}</h3>
            <p className="mt-2 text-[0.95rem] text-muted">{p.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
