import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";

type Industry = {
  slug: string; name: string; audience: string; description: string; intro: string; scenario: string;
  uses: { title: string; text: string }[]; setup: string[]; measures: string[];
  faqs: { q: string; a: string }[]; guide?: string;
};

const industries: Industry[] = [
  {
    slug: "ai-receptionist-for-dental-clinics", name: "Dental Clinics", audience: "dental practices",
    description: "Handle missed dental calls, appointment requests and after-hours enquiries with a custom AI receptionist. See how a pilot can work for your practice.",
    intro: "A busy front desk cannot always answer every call while checking in patients and coordinating treatment. A configured voice agent can capture routine enquiries and appointment requests when your team is occupied, then pass the details to the right person. It supports reception staff rather than replacing clinical judgement.",
    scenario: "A new patient calls while the receptionist is helping someone in the practice. The agent collects their name, callback number and appointment preference, explains approved opening hours, and creates a request for the team to follow up. Where a tested scheduling integration is available, the practice can choose to allow confirmed bookings.",
    uses: [{title:"New patient enquiries",text:"Capture contact details and the type of visit requested, without assessing symptoms or recommending treatment."},{title:"Appointment requests",text:"Handle routine scheduling enquiries, cancellations and rescheduling within approved rules; escalate exceptions."},{title:"After-hours and overflow",text:"Route urgent concerns using the practice's own escalation instructions and queue non-urgent callbacks for the next working day."}],
    setup:["Opening hours, locations and approved answers for routine questions","Appointment types, durations and booking or callback rules","Existing phone routing and practice-management system requirements","Escalation contacts and approved urgent-call wording"],
    measures:["Missed calls and accepted callbacks","New-patient appointment requests converted by staff","After-hours enquiries and confirmed bookings","Handover accuracy and receptionist time saved"],
    faqs:[{q:"Can it book directly into our dental calendar?",a:"Only where an authorised, compatible integration has been configured and tested. A request-and-callback workflow is a useful alternative."},{q:"Can it handle more than one practice location?",a:"Location-specific call rules, hours and routing can be scoped in discovery; each location's configuration must be verified."},{q:"Does it provide dental advice?",a:"No. Clinical or urgent questions must follow your approved escalation process and be handled by qualified staff."}],
    guide:"/blog/ai-receptionist-for-dental-practices"
  },
  {
    slug:"ai-receptionist-for-law-firms", name:"Law Firms", audience:"law firms",
    description:"Capture prospective client enquiries, route intake calls and organise consultation requests with a custom AI receptionist for law firms.",
    intro:"Client calls can arrive while fee earners are in meetings, hearings or focused on casework. A voice receptionist can collect limited initial contact information, identify the requested department and arrange a callback. Your team remains responsible for conflict checks, engagement decisions and legal advice.",
    scenario:"A prospective client calls after office hours about a property dispute. The agent asks for contact details, broad matter category and callback preference, explains approved office hours, and routes the request to the appropriate intake queue; it does not assess merits or promise representation.",
    uses:[{title:"New client intake",text:"Collect only the initial facts required to route a request, avoiding unnecessary confidential detail."},{title:"Department routing",text:"Direct family, commercial, employment or other enquiry categories to approved teams."},{title:"Consultation requests",text:"Arrange a request for an intake appointment or callback using agreed availability and handoff rules."}],
    setup:["Practice areas and office hours","Intake questions and confidential-information boundaries","Conflict-check and engagement workflow","Approved transfer, deadline and escalation instructions"],
    measures:["Qualified intake requests and callback completion","Time from enquiry to human response","Missed-call and overflow volumes","Consultation conversion measured by your team"],
    faqs:[{q:"Does it give legal advice?",a:"No. It captures and routes enquiries; legal advice and engagement decisions remain with authorised professionals."},{q:"Can it assess conflicts of interest?",a:"It can collect limited information under your instructions. Your firm must run its own conflict checks before accepting a matter."},{q:"Can it route calls by practice area?",a:"Yes, configurable routing can use approved categories and transfer or callback rules."}],
    guide:"/blog/ai-receptionist-for-law-firms-client-intake"
  },
  {
    slug:"ai-receptionist-for-accounting-firms", name:"Accounting Firms", audience:"accountancy practices",
    description:"Manage tax-season call overflow, bookkeeping enquiries and accountant consultation requests with a custom AI receptionist.",
    intro:"An accounting team may spend much of the day preparing returns, speaking to clients and working to deadlines. Routine phone enquiries interrupt that work. A voice agent can record the purpose of a call, explain approved service information and organise a response while the firm retains control of advice and client onboarding.",
    scenario:"A business owner calls asking about bookkeeping and payroll. The agent records the request, business type and contact preference, then asks the appropriate team to follow up. No financial records, tax credentials or payment details need to be collected during initial contact.",
    uses:[{title:"Tax-season overflow",text:"Organise high volumes of routine enquiries and callback requests during busy reporting periods."},{title:"New business enquiries",text:"Identify interest in bookkeeping, accounts, payroll or other approved services and route the lead."},{title:"Existing client calls",text:"Capture administrative requests and transfer questions needing an accountant rather than offering financial or tax advice."}],
    setup:["Service list and approved enquiry categories","Office hours and peak-season callback rules","CRM or email handoff requirements","Restrictions on confidential financial details"],
    measures:["New business enquiries captured","Time to respond during peak periods","Consultation requests converted","Routine calls resolved or routed correctly"],
    faqs:[{q:"Can it answer tax questions?",a:"It may share approved administrative information, but substantive tax or accounting advice must be referred to your qualified team."},{q:"Can it capture leads for bookkeeping?",a:"Yes, an agreed intake flow can record a request and route it to the appropriate person."},{q:"Can it work alongside our current phone system?",a:"Phone routing, integrations and any forwarding charges are assessed before setup."}]
  },
  {
    slug:"ai-receptionist-for-estate-agents", name:"Estate Agents", audience:"estate agencies",
    description:"Capture property enquiries, viewing requests and valuation leads using a tailored AI phone receptionist for estate agents.",
    intro:"When agents are conducting viewings, attending valuations or helping clients, inbound calls can go unanswered. An AI receptionist can record what a caller is looking for, capture their preferred viewing times and pass the enquiry to the appropriate branch. Listing availability and commitments remain subject to your team's confirmation.",
    scenario:"A prospective tenant asks about a listing while the branch is closed. The agent captures the property reference, contact details and viewing preference, shares approved next steps and sends the enquiry to a member of staff. It does not confirm availability or make decisions about applicants unless a specific authorised workflow has been tested.",
    uses:[{title:"Property enquiries",text:"Capture a listing reference, enquiry type and contact details for sales or lettings staff."},{title:"Viewing requests",text:"Collect preferred times, and request or confirm slots only according to your integration and booking policy."},{title:"Valuation leads",text:"Record a seller or landlord's request for a valuation and route the lead to the right branch."}],
    setup:["Branch coverage areas, hours and service categories","Listing references and approved information source","Viewing and valuation request workflow","CRM, calendar and escalation requirements"],
    measures:["Viewing requests captured and confirmed","Valuation leads and follow-up time","Missed-call volume during viewings","Correct branch routing and handover"],
    faqs:[{q:"Can it confirm a viewing?",a:"Only if an authorised calendar or property system integration is available and tested. Otherwise it records preferences for staff confirmation."},{q:"Can it qualify a tenant?",a:"It can collect routine contact and enquiry details. Eligibility and selection decisions remain with your authorised team."},{q:"Can each branch have its own routing?",a:"Separate locations and call-handling rules can be discussed during implementation."}]
  },
  {
    slug:"ai-receptionist-for-veterinary-clinics", name:"Veterinary Clinics", audience:"veterinary practices",
    description:"Support veterinary reception teams with routine appointment requests, practice information and clear human escalation for calls.",
    intro:"Veterinary reception teams coordinate appointments, owners and urgent calls. A configured AI receptionist can help capture routine enquiries and reduce avoidable interruptions. It must not diagnose animals or decide clinical urgency; those decisions remain with the veterinary team and approved emergency process.",
    scenario:"An owner calls to request a routine vaccination appointment. The agent gathers contact details, pet type and preferred time, then submits the request. If the caller describes an urgent concern, it follows the practice's approved emergency handover instructions rather than attempting clinical assessment.",
    uses:[{title:"Routine appointment requests",text:"Capture requests for approved appointment types and pass them to the team or a tested booking integration."},{title:"Practice information",text:"Share approved opening hours, location and administrative information."},{title:"Overflow and escalation",text:"Route exceptions and urgent concerns to the practice's designated human or emergency contact process."}],
    setup:["Routine appointment categories and booking restrictions","Approved practice information and hours","Clinical and emergency escalation script","Telephone routing, callback and calendar requirements"],
    measures:["Routine appointment requests captured","Accuracy of human escalation","After-hours and overflow call volumes","Receptionist workload and callback completion"],
    faqs:[{q:"Can it assess whether an animal needs emergency care?",a:"No. It follows approved escalation wording and routes clinical concerns to qualified staff."},{q:"Can it book vaccinations?",a:"It can capture or, with an approved tested integration, book eligible routine appointment types."},{q:"Does it replace our reception team?",a:"No. A pilot can focus on overflow and routine requests, with human oversight."}]
  },
  {
    slug:"ai-receptionist-for-private-healthcare", name:"Private Healthcare", audience:"private clinics",
    description:"Capture routine appointment enquiries and administrative requests with an AI receptionist for private clinics, supported by human escalation.",
    intro:"Private healthcare reception teams handle appointment requests, general service enquiries and administrative follow-ups. A voice receptionist can support routine call handling within a defined scope, so staff can focus on patients. It is not a clinical triage tool and should not collect unnecessary sensitive information.",
    scenario:"A caller wants to know whether the clinic offers a particular service and requests an appointment. The agent shares approved general information, records a callback request and routes it to the correct administrative team. Clinical questions and urgent situations follow the clinic's own escalation process.",
    uses:[{title:"Appointment enquiries",text:"Capture routine contact and appointment preferences under the clinic's approved intake rules."},{title:"Administrative information",text:"Answer approved questions about location, opening hours and booking processes."},{title:"Human handover",text:"Route clinical questions, complex cases and urgent requests to the appropriate human contact."}],
    setup:["Approved services, opening hours and administrative FAQs","Intake fields and restrictions on sensitive data","Appointment system and authorised integration scope","Human escalation and urgent-call policy"],
    measures:["Routine requests captured and followed up","Missed-call rate and response time","Appropriate human handover","Administrative workload and booking conversion"],
    faqs:[{q:"Does it give medical advice or perform triage?",a:"No. Clinical questions and emergencies must follow approved human escalation procedures."},{q:"Can it integrate with our booking system?",a:"Compatibility, access, permissions and testing are assessed during discovery before any direct booking is enabled."},{q:"Can we start with overflow only?",a:"Yes, a limited-scope pilot can focus on administrative enquiries and callback capture."}]
  },
  {
    slug:"ai-receptionist-for-restaurants-and-hospitality", name:"Restaurants & Hospitality", audience:"restaurants and hospitality businesses",
    description:"Capture reservation enquiries, event requests and routine guest calls with an AI receptionist configured around your hospitality business.",
    intro:"Phone calls often peak when a restaurant or hotel team is busiest serving guests. A configured voice agent can answer approved routine questions, capture reservation preferences and forward event enquiries, freeing staff to focus on service. Availability, special requirements and any binding reservation remain subject to your approved rules.",
    scenario:"A guest calls during a busy dinner service to ask about a table for six. The agent captures the requested date, time, party size and contact details. If a supported reservation integration is tested, it can follow the booking rules; otherwise the team confirms availability and any special requests.",
    uses:[{title:"Table and guest enquiries",text:"Capture booking preferences, approved opening hours and routine questions about the venue."},{title:"Group and event leads",text:"Record requests for private dining, functions or group accommodation and route them to the events team."},{title:"Busy-service overflow",text:"Answer routine calls when staff are serving guests and organise callbacks for exceptions."}],
    setup:["Venue hours, locations and approved guest FAQs","Reservation rules and handling of dietary or accessibility requests","Booking system or callback workflow","Event enquiry and human transfer contacts"],
    measures:["Reservation requests and confirmed bookings","Event leads captured","Missed calls during peak service","Guest feedback and handover accuracy"],
    faqs:[{q:"Can it confirm reservations?",a:"Only within approved booking rules and with a tested compatible integration; otherwise it records a request."},{q:"Can it answer allergy questions?",a:"It must use your approved wording and refer specific concerns to staff. It must not invent allergen information or guarantees."},{q:"Can it handle group bookings?",a:"It can record event details and route them to your team for a quote or confirmation."}]
  }
];

const servicePath = "/services/ai-receptionist-lead-intake";
const industryPath = (slug: string) => "/industries/" + slug;
const buttonClass = "inline-flex items-center justify-center rounded-full bg-[#167ed6] px-6 py-3 font-semibold text-white hover:bg-[#1269b9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#167ed6]";
const secondaryClass = "font-semibold text-[#1269b9] underline-offset-4 hover:underline";
const titleClass = "mb-4 text-2xl font-semibold tracking-tight text-[#0b1935] sm:text-3xl";
const container = "mx-auto max-w-6xl px-5 sm:px-8";
const cardClass = "rounded-2xl border border-[#d9e3f0] bg-white p-6";

type Props = { params: Promise<{ slug?: string[] }> };
function getIndustry(slug?: string[]) { return slug?.length === 1 ? industries.find((item) => item.slug === slug[0]) : undefined; }
export function generateStaticParams() { return [{ slug: [] }, ...industries.map((item) => ({ slug: [item.slug] }))]; }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!slug?.length) return buildMetadata({ title: "AI Receptionists by Industry", description: "Explore tailored AI receptionist solutions for dental, legal, accounting, property, veterinary, healthcare and hospitality businesses.", path: "/industries" });
  const item = getIndustry(slug);
  if (!item) notFound();
  return buildMetadata({ title: "AI Receptionist for " + item.name, description: item.description, path: industryPath(item.slug) });
}

function IndustryCards({ active }: { active?: string }) {
  return <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{industries.filter((item) => item.slug !== active).map((item) => <Link className={cardClass + " group block hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#167ed6]"} key={item.slug} href={industryPath(item.slug)}><h3 className="mb-3 text-xl font-semibold text-[#0b1935]">AI Receptionist for {item.name}</h3><p className="mb-4 leading-relaxed text-slate-600">{item.description}</p><span className={secondaryClass}>Explore solution →</span></Link>)}</div>;
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  if (!slug?.length) return <>
    <section className="bg-[#0b1935] py-16 text-white sm:py-24"><div className={container}><p className="mb-4 font-semibold text-blue-200">AI receptionist solutions</p><h1 className="max-w-4xl text-4xl font-semibold tracking-tight sm:text-6xl">AI Receptionists by Industry</h1><p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-100">Explore voice automation configured around the calls, workflows and handover rules that matter to your business. Start with a consultation and a measurable, limited-scope pilot.</p><div className="mt-8"><Link className={buttonClass} href="/contact">Book a consultation</Link></div></div></section>
    <section className="bg-[#f3f7fc] py-16"><div className={container}><h2 className={titleClass}>Find the right solution for your industry</h2><IndustryCards /></div></section>
    <section className="py-16"><div className={container}><h2 className={titleClass}>Understand the service first</h2><p className="mb-5 max-w-3xl leading-relaxed text-slate-600">Discover how call intake, booking requests, routing and human handover can be configured. Every deployment depends on your phone system, integrations and agreed business rules.</p><div className="flex flex-wrap gap-5"><Link className={secondaryClass} href={servicePath}>Explore our AI receptionist service →</Link><Link className={secondaryClass} href="/blog/ai-receptionist-cost-guide">Read the cost guide →</Link></div></div></section>
  </>;
  const item = getIndustry(slug);
  if (!item) notFound();
  const schema = { "@context": "https://schema.org", "@type": "Service", name: "AI Receptionist for " + item.name, description: item.description, url: "https://ufirstai.com" + industryPath(item.slug), provider: { "@type": "Organization", name: "uFirst AI Limited", url: "https://ufirstai.com" }, serviceType: "AI voice receptionist and lead intake" };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\u003c") }} />
    <section className="bg-[#0b1935] py-16 text-white sm:py-24"><div className={container}><nav aria-label="Breadcrumb" className="mb-7 text-sm text-blue-200"><Link href="/" className="hover:underline">Home</Link> / <Link href="/industries" className="hover:underline">Industries</Link> / {item.name}</nav><h1 className="max-w-4xl text-4xl font-semibold tracking-tight sm:text-6xl">AI Receptionist for {item.name}</h1><p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-100">{item.description}</p><div className="mt-8 flex flex-wrap items-center gap-5"><Link className={buttonClass} href="/contact">Book a consultation</Link><Link className="font-semibold text-white underline underline-offset-4" href={servicePath}>Explore the receptionist service</Link></div></div></section>
    <section className="py-16"><div className={container + " grid gap-8 lg:grid-cols-[1.2fr_1fr]"}><div><h2 className={titleClass}>Built around the way {item.audience} work</h2><p className="text-lg leading-relaxed text-slate-600">{item.intro}</p></div><div className="rounded-2xl bg-[#eef5fc] p-7"><h2 className="mb-3 text-xl font-semibold text-[#0b1935]">Illustrative call scenario</h2><p className="leading-relaxed text-slate-700">{item.scenario}</p><p className="mt-3 text-sm text-slate-600">Example workflow, not a reported client result.</p></div></div></section>
    <section className="bg-[#f3f7fc] py-16"><div className={container}><h2 className={titleClass}>Where an AI receptionist helps</h2><div className="mt-7 grid gap-5 md:grid-cols-3">{item.uses.map((use) => <article key={use.title} className={cardClass}><h3 className="mb-3 text-xl font-semibold text-[#0b1935]">{use.title}</h3><p className="leading-relaxed text-slate-600">{use.text}</p></article>)}</div></div></section>
    <section className="py-16"><div className={container + " grid gap-10 lg:grid-cols-2"}><div><h2 className={titleClass}>What we need to configure your receptionist</h2><ul className="list-disc space-y-3 pl-6 leading-relaxed text-slate-700">{item.setup.map((line) => <li key={line}>{line}</li>)}</ul></div><div><h2 className={titleClass}>How to measure the pilot</h2><p className="mb-4 leading-relaxed text-slate-600">Record a baseline before launch, then compare the same measures during your pilot. Agree success criteria and review call quality with your team.</p><ul className="list-disc space-y-3 pl-6 leading-relaxed text-slate-700">{item.measures.map((line) => <li key={line}>{line}</li>)}</ul></div></div></section>
    <section className="bg-[#eef5fc] py-16"><div className={container}><h2 className={titleClass}>How much does it cost?</h2><p className="max-w-3xl leading-relaxed text-slate-700">Pricing depends on call volume, phone routing, integrations, languages and the complexity of your workflows. We can discuss setup, included usage and any additional usage charges before you commit. <Link className={secondaryClass} href="/blog/ai-receptionist-cost-guide">Read our pricing guide.</Link></p><div className="mt-6"><Link className={buttonClass} href="/contact">Discuss a tailored quote</Link></div></div></section>
    <section className="py-16"><div className={container}><h2 className={titleClass}>Frequently asked questions</h2><div className="max-w-4xl space-y-4">{item.faqs.map((faq) => <details key={faq.q} className={cardClass}><summary className="cursor-pointer text-lg font-semibold text-[#0b1935]">{faq.q}</summary><p className="mt-3 leading-relaxed text-slate-700">{faq.a}</p></details>)}</div>{item.guide && <p className="mt-6"><Link href={item.guide} className={secondaryClass}>Read our industry guide →</Link></p>}{item.slug === "ai-receptionist-for-dental-clinics" && <div className="mt-8 max-w-4xl rounded-2xl border border-[#d9e3f0] p-6"><h3 className="mb-3 text-xl font-semibold text-[#0b1935]">External industry examples</h3><p className="mb-4 leading-relaxed text-slate-600">These third-party, provider-published case studies are useful starting points for evaluating AI reception in dentistry. They are not uFirst AI deployments or guarantees of similar outcomes.</p><ul className="list-disc space-y-2 pl-6"><li><a className={secondaryClass} href="https://smcnational.com/case-studies/ai-receptionist/atlanta-dental-team/" target="_blank" rel="noopener noreferrer">SMC National — Atlanta Dental Team</a></li><li><a className={secondaryClass} href="https://newo.ai/case-studies/image-orthodontics" target="_blank" rel="noopener noreferrer">Newo.ai — Image Orthodontics</a></li></ul></div>}</div></section>
    <section className="bg-[#f3f7fc] py-16"><div className={container}><h2 className={titleClass}>Explore other industries</h2><IndustryCards active={item.slug} /><p className="mt-6"><Link className={secondaryClass} href="/industries">View all industries →</Link></p></div></section>
  </>;
}
