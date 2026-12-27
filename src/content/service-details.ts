import type { FaqItem } from "@/types/content";

/**
 * Longer page copy for each service, keyed by service id.
 *
 * Use cases describe what the service can be configured to do. They are not
 * client stories, and no prices, statistics or results are stated here.
 */
export interface ServiceDetail {
  /** Page H1, when it should say more than the service name. */
  heading?: string;
  intro: string;
  useCases: { title: string; text: string }[];
  requirements: string[];
  faqs: FaqItem[];
  guides?: { label: string; href: string }[];
}

export const serviceDetails: Record<string, ServiceDetail> = {
  "ai-receptionist": {
    heading: "AI Receptionist for Small Businesses",
    intro:
      "A missed call is often a customer who rings the next business on the list. An AI receptionist picks up when your team is busy, on a break or closed for the day, takes down what the caller needs and passes it to the right person.",
    useCases: [
      { title: "Dental and health clinics", text: "Take appointment requests, answer questions about opening hours and location, and pass anything clinical to your staff." },
      { title: "Law firms", text: "Record new client enquiries, ask which practice area they need and arrange a callback without giving legal advice." },
      { title: "Estate agents", text: "Capture property enquiries and viewing requests, including budget, area and preferred times." },
      { title: "Trades and home services", text: "Collect the job type, postcode and urgency while you are on site and cannot answer the phone." },
      { title: "Restaurants and hospitality", text: "Handle reservation requests, menu questions and opening hours during a busy service." },
      { title: "Overflow and after-hours cover", text: "Keep your existing front desk and use the AI receptionist only when lines are busy or the office is closed." },
    ],
    requirements: [
      "Your opening hours, services and the questions callers ask most",
      "The details you want collected from every new enquiry",
      "Who should receive each type of enquiry, and how",
      "The situations that must always go to a person",
      "Access details for any calendar or CRM you want connected",
    ],
    faqs: [
      { question: "What is an AI voice receptionist?", answer: "A voice AI receptionist handles phone enquiries, captures relevant details and routes callers or appointment requests according to your business rules. It differs from a website chatbot, which handles text conversations." },
      { question: "Can it answer after-hours calls?", answer: "It can be configured for after-hours and overflow coverage, with approved answers, callback capture and a defined human escalation process." },
      { question: "Can dental practices and law firms use it?", answer: "Yes, for administrative enquiries and intake. Dental practices can capture appointment requests; law firms can route new enquiries. Clinical advice, legal advice and urgent requests require appropriate human handling." },
      { question: "Can it integrate with appointment or CRM software?", answer: "Integration depends on the software and available interfaces. We scope booking rules, permitted actions, duplicate handling and human escalation before enabling live workflows." },
      { question: "Will it replace my receptionist?", answer: "It does not have to. Many businesses would use it for overflow, lunch breaks and evenings, so staff can give full attention to the people in front of them." },
      { question: "How do I calculate the return on investment?", answer: "Compare missed calls, qualified enquiries, attended appointments and staff workload before and after a pilot. Subtract the full service and usage costs from genuinely incremental contribution and measured time savings." },
      { question: "How much does an AI receptionist cost?", answer: "Costs depend on call volume, call duration, integrations and the workflows required. A consultation can establish a suitable scope and usage allowance." },
    ],
    guides: [
      { label: "What an AI receptionist costs", href: "/blog/ai-receptionist-cost-guide" },
      { label: "Dental practice guide", href: "/blog/ai-receptionist-for-dental-practices" },
      { label: "Law firm guide", href: "/blog/ai-receptionist-for-law-firms-client-intake" },
      { label: "Chatbot vs receptionist", href: "/blog/ai-chatbot-vs-ai-receptionist-business" },
    ],
  },
  "ai-customer-support": {
    heading: "AI Customer Support Helpdesk",
    intro:
      "Support teams answer the same questions every day. An AI helpdesk takes the repeat questions by looking them up in your own policies and manuals, which leaves your team free for the cases that need a person.",
    useCases: [
      { title: "Online shops", text: "Answer questions on delivery, returns and product details from your published policies." },
      { title: "Software companies", text: "Point users to the right step in your documentation and collect details before a ticket reaches your team." },
      { title: "Education providers", text: "Help students and parents with admissions steps, fees and term dates." },
      { title: "Internal helpdesks", text: "Give staff quick answers on HR, IT and company procedures." },
    ],
    requirements: [
      "Your current FAQs, policies, manuals and price information",
      "Examples of real customer questions",
      "The topics the AI must not answer",
      "Where unanswered questions should be sent",
    ],
    faqs: [
      { question: "How is this different from a normal chatbot?", answer: "A scripted chatbot follows fixed menus. A RAG helpdesk searches your own documents for each question and writes an answer from what it finds." },
      { question: "What happens when it does not know the answer?", answer: "It can be set to say so and pass the conversation to your team with the question and context attached." },
      { question: "Can AI support give wrong answers?", answer: "Any AI system can make mistakes. Clear source documents, testing with real questions and firm escalation rules reduce the risk, and we recommend reviewing conversations regularly." },
      { question: "How do we keep the answers up to date?", answer: "When a policy or price changes, the source document is updated in the knowledge base and new answers draw on the new version." },
    ],
    guides: [{ label: "What is RAG?", href: "/blog/what-is-rag-and-why-it-matters-for-business-ai" }],
  },
  "social-dm-agent": {
    heading: "AI Agent for Social Media DMs and Comments",
    intro:
      "People ask for prices and availability in your comments and inbox, then move on if nobody replies. This agent answers common questions in your tone and flags the messages that look like a sale.",
    useCases: [
      { title: "Clinics and salons", text: "Reply to treatment and availability questions, then point people to your booking route." },
      { title: "Online sellers", text: "Answer size, stock and delivery questions under product posts." },
      { title: "Paid ad campaigns", text: "Respond to the messages that arrive while your ads are running, including evenings and weekends." },
      { title: "Agencies", text: "Handle first replies for several client pages while keeping each brand's own style." },
    ],
    requirements: [
      "Access to the business pages you want covered",
      "Common questions and your approved answers",
      "Examples of how your brand talks to customers",
      "Rules for complaints and sensitive messages",
    ],
    faqs: [
      { question: "Which social platforms can it work with?", answer: "That depends on the access each platform gives to business accounts. We confirm what is possible for your pages before setup begins." },
      { question: "Can I approve replies before they are sent?", answer: "Yes. You can begin with drafts that a person approves, then allow automatic replies for the questions you are comfortable with." },
      { question: "What about complaints?", answer: "Complaints and sensitive messages can be sent straight to your team instead of receiving an automatic answer." },
      { question: "Can it collect leads from messages?", answer: "It can ask for contact details when someone shows interest and pass them to your CRM or your sales team." },
    ],
  },
  "ai-email": {
    heading: "AI Email Management and Auto-Replies",
    intro:
      "A shared inbox fills up with enquiries, invoices, complaints and spam in no particular order. AI email management sorts each message, drafts a reply where one is needed and reminds you about the ones still waiting.",
    useCases: [
      { title: "Shared inboxes", text: "Sort messages sent to info@ or sales@ and pass each one to the right person." },
      { title: "Sales enquiries", text: "Draft a first reply that answers the question and suggests a next step." },
      { title: "Customer service", text: "Prepare answers to routine requests using your own policies." },
      { title: "Follow-ups", text: "Flag quotes and conversations that have gone quiet." },
    ],
    requirements: [
      "The mailbox or mailboxes to be managed",
      "The categories you want email sorted into",
      "Example replies that show your tone",
      "A list of messages that must always be handled by a person",
    ],
    faqs: [
      { question: "Will it send emails without my approval?", answer: "Only if you choose that. Replies can stay as drafts for review, and automatic sending can be limited to simple messages." },
      { question: "Which email providers does it work with?", answer: "Integration depends on your provider and the access it allows. We check your mailbox setup during discovery." },
      { question: "Can it write in our company's tone?", answer: "Yes. It is configured using your communication style and examples of emails you have already sent." },
      { question: "Is it the same as an email marketing tool?", answer: "No. It manages the conversations in your inbox. It is not a bulk newsletter system." },
    ],
  },
  "knowledge-base": {
    heading: "AI Knowledge Base Agent for Business",
    intro:
      "The answer is usually in a document somewhere, and finding it is the slow part. A knowledge base agent lets your team and your AI tools ask a question in plain English and get the relevant passage from your own files.",
    useCases: [
      { title: "Staff onboarding", text: "New starters ask questions and get answers from your handbook and procedures." },
      { title: "Technical teams", text: "Search manuals and product documents without opening each one." },
      { title: "Sales teams", text: "Find the right product detail or policy while speaking to a customer." },
      { title: "Shared AI knowledge", text: "Use one set of approved information behind your helpdesk, chatbot and receptionist." },
    ],
    requirements: [
      "The documents you want included, in their latest versions",
      "Who should be able to see which information",
      "A named person who owns document updates",
      "Sample questions to test against",
    ],
    faqs: [
      { question: "What is a RAG agent?", answer: "RAG stands for retrieval-augmented generation. The agent first retrieves relevant passages from your documents and then writes an answer based on them." },
      { question: "What types of document can be used?", answer: "PDFs, policies, manuals, FAQs and price lists are typical. Scanned or poorly structured files may need extra preparation." },
      { question: "Is our information used by other clients?", answer: "Client data and the uFirst.Ai platform are kept clearly separated. We discuss the exact data arrangements with you before setup." },
      { question: "How is it better than searching a shared drive?", answer: "A drive search matches words in files. A knowledge base agent looks for meaning, so a question can find the right passage even when the wording is different." },
    ],
    guides: [{ label: "What is RAG?", href: "/blog/what-is-rag-and-why-it-matters-for-business-ai" }],
  },
  "crm-automation": {
    heading: "CRM Automation and AI Lead Follow-Up",
    intro:
      "Leads go cold when nobody updates the CRM or remembers to call back. CRM automation records each new enquiry, keeps the details current and prompts the next step.",
    useCases: [
      { title: "New website leads", text: "Create a contact record from a form or chat and alert the right salesperson." },
      { title: "Quotes awaiting a reply", text: "Trigger a reminder or a follow-up message after the number of days you choose." },
      { title: "Estate agents", text: "Record buyer requirements and follow up after viewings." },
      { title: "Several lead sources", text: "Bring enquiries from ads, email and social channels into one pipeline." },
    ],
    requirements: [
      "The CRM you use now, or the one you plan to use",
      "Your sales stages and what moves a lead between them",
      "Where your leads come from",
      "The timing and wording of your follow-ups",
    ],
    faqs: [
      { question: "Which CRMs can you connect to?", answer: "Most connections use the CRM's API or webhooks. Tell us which system you use and we will confirm what it supports." },
      { question: "What if we do not have a CRM yet?", answer: "We can discuss a simple starting point during discovery, based on your team size and sales process." },
      { question: "Will it create duplicate contacts?", answer: "Duplicate handling is agreed during setup, usually by matching on email address or phone number before a new record is made." },
      { question: "Can follow-ups stop when someone replies?", answer: "Yes. A reply, a booking or a change of stage can be set to end the follow-up sequence." },
    ],
    guides: [{ label: "How automation connects AI to real work", href: "/blog/understanding-decision-action-how-automation-connects-ai-to-real-work" }],
  },
  "content-scheduler": {
    heading: "AI Social Media Content Scheduler",
    intro:
      "Posting regularly is hard when marketing is one of ten jobs you do. This service drafts posts around your brand and topics, waits for your approval and schedules them.",
    useCases: [
      { title: "Small business owners", text: "Review a batch of posts in one sitting instead of thinking of something new each morning." },
      { title: "Marketing teams", text: "Turn one topic or offer into versions suited to each channel." },
      { title: "Agencies", text: "Keep separate brand voices and calendars for each client." },
      { title: "Launches and events", text: "Plan the posts before, during and after a campaign." },
    ],
    requirements: [
      "Your brand guidelines, logo and preferred tone",
      "The channels you post on and how often",
      "Topics, offers and dates to include",
      "The person who approves content",
    ],
    faqs: [
      { question: "Do I approve posts before they go out?", answer: "That is the recommended setup. Content is drafted first and scheduled once you have approved it." },
      { question: "Will the posts sound like AI?", answer: "They are drafted from your brand voice and real examples. Your review matters, and edits help us tune the instructions." },
      { question: "Which channels can it publish to?", answer: "Publishing depends on what each platform allows for business accounts. We confirm your channels before setup." },
      { question: "Does it reply to comments as well?", answer: "Replies are handled by our Social Media DM and Comment Agent. The two services can work together." },
    ],
  },
  "call-summary": {
    heading: "AI Call Summaries with CRM Integration",
    intro:
      "Notes written after a call are often short, late or missing. This service turns the conversation into a clear summary with agreed actions, then saves it against the right contact in your CRM.",
    useCases: [
      { title: "Sales calls", text: "Record needs, objections and next steps so follow-up starts from facts." },
      { title: "Client services", text: "Keep a shared history that any colleague can read before the next call." },
      { title: "Recruitment", text: "Summarise candidate conversations in a consistent format." },
      { title: "Managers", text: "Review the outcome of calls without listening to every recording." },
    ],
    requirements: [
      "The phone or meeting system you use",
      "The fields you want filled in for each call",
      "Your CRM and how contacts are matched",
      "Your process for telling callers about recording",
    ],
    faqs: [
      { question: "Do callers need to know they are being recorded?", answer: "Rules on call recording vary by country and, in the US, by state. You should confirm the rules that apply to your business, and we can build your notice into the call workflow." },
      { question: "How accurate are the summaries?", answer: "Accuracy depends on audio quality, accents and specialist terms. We test with your real calls and recommend checking important details." },
      { question: "Can it create tasks from a call?", answer: "Yes. Agreed actions can be sent to your CRM as tasks or reminders where the CRM supports it." },
      { question: "Can we choose the summary format?", answer: "Yes. The headings and fields are configured around how your team works." },
    ],
  },
  "invoice-processor": {
    heading: "AI Invoice and Document Processing",
    intro:
      "Typing figures from PDFs into a spreadsheet takes time and invites mistakes. This service reads the document, extracts the fields you need and passes them on in a structured format.",
    useCases: [
      { title: "Accounts payable", text: "Extract supplier, date, invoice number, line items and totals for review." },
      { title: "Accountants and bookkeepers", text: "Process documents from many clients in one consistent format." },
      { title: "Logistics", text: "Read delivery notes and shipping documents into your records." },
      { title: "Forms and applications", text: "Turn completed forms into data your system can use." },
    ],
    requirements: [
      "Sample documents, including the untidy ones",
      "The fields you need from each document type",
      "Where the extracted data should go",
      "Your rules for checking and approval",
    ],
    faqs: [
      { question: "Can it read scanned invoices?", answer: "Often, yes. Results depend on scan quality, so we test with your own documents before agreeing the scope." },
      { question: "Do invoices need to share one layout?", answer: "No. The service is intended for documents that arrive in different layouts, although unusual formats may need extra configuration." },
      { question: "Is a person still needed to check the data?", answer: "We recommend a review step for financial documents, particularly for high values or fields the system is unsure about." },
      { question: "Can it send data to our accounting software?", answer: "Integration depends on the software and the access it offers. A spreadsheet export is a simple alternative." },
    ],
  },
  "website-chatbot": {
    heading: "AI Website Chatbot with Human Handoff",
    intro:
      "Visitors leave when they cannot find an answer quickly. An AI chatbot answers from your own business information at any hour and brings in a person when the conversation calls for it.",
    useCases: [
      { title: "Service businesses", text: "Explain what you offer, collect contact details and suggest a consultation." },
      { title: "Online shops", text: "Help visitors compare products and understand delivery and returns." },
      { title: "Clinics", text: "Answer practical questions and pass appointment requests to reception." },
      { title: "Schools and course providers", text: "Guide visitors to the right course page and admissions contact." },
    ],
    requirements: [
      "Your website address and platform",
      "Service information, FAQs and policies",
      "The contact details you want collected",
      "Who takes over a chat, and during which hours",
    ],
    faqs: [
      { question: "Will it work on my website?", answer: "Most websites that allow a small code snippet can support a chatbot. We check your platform before setup." },
      { question: "How does human handoff work?", answer: "When a visitor asks for a person, or a question falls outside the rules you set, the conversation and its history are passed to your team." },
      { question: "What happens outside office hours?", answer: "The chatbot can continue to answer common questions and collect contact details so your team can reply the next working day." },
      { question: "Do I need a chatbot or an AI receptionist?", answer: "A chatbot handles typed conversations on your website. An AI receptionist handles phone calls. Start with the channel where you lose the most enquiries." },
    ],
    guides: [{ label: "Chatbot vs receptionist", href: "/blog/ai-chatbot-vs-ai-receptionist-business" }],
  },
};
