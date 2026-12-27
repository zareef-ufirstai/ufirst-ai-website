import type { BlogPost } from "@/types/content";

/**
 * SAMPLE articles that explain concepts from the uFirst.Ai platform.
 * They contain no statistics, client stories or claims. Replace or extend them
 * with real editorial content (CMS: "Blog post").
 */
export const posts: BlogPost[] = [
  {
    id: "post-receptionist-cost",
    relatedServiceId: "ai-receptionist",
    seo: { title: "AI Receptionist Cost: What Affects the Price" },
    slug: "ai-receptionist-cost-guide",
    title: "How much does an AI receptionist cost? What affects the price",
    excerpt: "The setup, usage and maintenance costs behind an AI receptionist, and the questions to ask before you accept a quote.",
    category: "Guides",
    tags: ["AI receptionist", "Pricing", "Small business"],
    authorId: "editorial",
    publishedAt: "2026-12-27",
    readingMinutes: 4,
    isPlaceholder: false,
    body: [
      { type: "p", text: "Two quotes for an AI receptionist can look very different and both be fair. One may cover a basic answering service with a fixed script. The other may include a custom setup connected to your calendar and CRM. To compare them, split the price into its parts." },
      { type: "h2", text: "The three parts of the price" },
      { type: "ul", items: [
        "Setup: planning the call flow, preparing your business information, connecting systems and testing.",
        "Usage: call minutes, phone numbers and the AI services that run each conversation.",
        "Maintenance: updates to your information, fixes, monitoring and support.",
      ] },
      { type: "h2", text: "What makes a setup cost more" },
      { type: "ul", items: [
        "Live booking into a calendar or practice management system, compared with taking a message.",
        "Several locations, departments or languages.",
        "Different rules for new customers, existing customers and urgent calls.",
        "Writing call details into a CRM.",
        "Source information that is out of date or spread across many documents.",
      ] },
      { type: "h2", text: "Ready-made or custom built?" },
      { type: "p", text: "A ready-made subscription can suit a business with simple calls and standard software. A custom build makes more sense when your call routing, integrations or handover rules do not fit a standard product. If a basic service covers what you need, choose that first." },
      { type: "h2", text: "Questions to ask before you sign" },
      { type: "ul", items: [
        "Are call minutes and AI usage included, and what happens if we go over the allowance?",
        "Who owns the phone number and the call data?",
        "How are changes to our information handled, and are they charged?",
        "What happens to a call if the system fails?",
        "Can we run a limited pilot first?",
        "What is the notice period?",
      ] },
      { type: "h2", text: "How to judge the value" },
      { type: "p", text: "Count the calls you miss in a normal month and how many of those are new enquiries. Then use your own figures for how often an enquiry becomes a customer and what that customer contributes after costs. Compare that with the full monthly cost, including usage. If the numbers only work with optimistic guesses, begin with a smaller scope." },
      { type: "h2", text: "Getting a quote" },
      { type: "p", text: "A useful quote needs your approximate call volume, the systems you use, your opening hours and the three most common reasons people call. With that information a provider can price the work you need instead of a generic package." },
    ],
  },
  {
    "id": "post-dental-receptionist",
    relatedServiceId: "ai-receptionist",
    seo: { title: "AI Receptionist for Dental Practices" },
    "slug": "ai-receptionist-for-dental-practices",
    "title": "AI receptionist for dental practices: handling missed calls and bookings",
    "excerpt": "A practical guide for dental practice owners: where a voice AI receptionist can help, what to measure and when to hand over to a human.",
    "category": "Healthcare AI",
    "tags": [
      "AI receptionist",
      "Dentistry",
      "Appointment booking"
    ],
    "authorId": "editorial",
    "publishedAt": "2026-12-27",
    "readingMinutes": 4,
    "isPlaceholder": false,
    "body": [
      {
        "type": "p",
        "text": "A dental practice can miss calls while its front-desk team checks patients in, answers enquiries or handles another phone call. A voice AI receptionist can provide overflow and after-hours coverage, answer approved questions, capture caller details and support appointment requests. It is not a replacement for clinical judgement or an emergency service."
      },
      {
        "type": "h2",
        "text": "What an AI receptionist can do for a dental clinic"
      },
      {
        "type": "ul",
        "items": [
          "Answer routine enquiries about opening hours, location, accepted payment methods and services using approved practice information.",
          "Collect a name, callback number and reason for an appointment request.",
          "Offer available appointment times only when connected to an appropriate scheduling system, or request a human callback.",
          "Route urgent, complex or clinical enquiries according to practice-approved escalation rules.",
          "Provide a call summary so the receptionist can follow up without asking the patient to repeat everything."
        ]
      },
      {
        "type": "h2",
        "text": "How to measure whether it works"
      },
      {
        "type": "p",
        "text": "Compare a baseline period with a pilot period using the same opening hours and broadly comparable demand. Record inbound calls, unanswered calls, appointment requests, confirmed appointments, after-hours enquiries, human handoffs and average call duration. Measure booking accuracy and patient feedback as well as call volume; an answered call is not necessarily a successful appointment."
      },
      {
        "type": "h2",
        "text": "Is an AI receptionist financially worthwhile?"
      },
      {
        "type": "p",
        "text": "Use the contribution from genuinely incremental attended appointments, rather than total treatment revenue. For example, if a pilot produces ten extra attended appointments with an average contribution of $40, the illustrative monthly contribution is $400 before AI costs. At a hypothetical $229 monthly service cost, the difference is $171 before any additional integration, usage or operational expenses. These figures are a scenario, not a measured customer result or quotation."
      },
      {
        "type": "h2",
        "text": "Can it integrate with existing dental software?"
      },
      {
        "type": "p",
        "text": "Integration depends on the practice management software and available interfaces. Confirm availability, booking rules and how cancellations or duplicate requests are handled before promising live scheduling. A callback workflow is a useful starting point when direct scheduling is unavailable."
      }
    ]
  },
  {
    "id": "post-law-receptionist",
    relatedServiceId: "ai-receptionist",
    seo: { title: "AI Receptionist for Law Firms" },
    "slug": "ai-receptionist-for-law-firms-client-intake",
    "title": "AI receptionist for law firms: client intake and call handling",
    "excerpt": "How legal practices can use AI to capture new enquiries, support reception and route calls without giving legal advice.",
    "category": "Professional Services",
    "tags": [
      "AI receptionist",
      "Law firms",
      "Client intake"
    ],
    "authorId": "editorial",
    "publishedAt": "2026-12-27",
    "readingMinutes": 4,
    "isPlaceholder": false,
    "body": [
      {
        "type": "p",
        "text": "A prospective client may call a law firm during a consultation, court hearing or lunch break. A voice AI receptionist can capture an enquiry, explain approved administrative information and arrange a callback. It should not provide legal advice, determine whether a claim will succeed or represent that the firm has accepted instructions."
      },
      {
        "type": "h2",
        "text": "A practical intake workflow"
      },
      {
        "type": "ul",
        "items": [
          "Identify the caller and ask which practice area or administrative team they need.",
          "Capture contact details and a brief, non-sensitive description of the enquiry where appropriate.",
          "Explain opening hours, consultation booking procedures and the next step using approved firm information.",
          "Route time-sensitive matters and requests for legal advice to an appropriate human contact.",
          "Record a structured summary in the agreed intake system, subject to the firm’s conflict-check and data-handling procedures."
        ]
      },
      {
        "type": "h2",
        "text": "What should a firm measure?"
      },
      {
        "type": "p",
        "text": "Track missed calls, qualified enquiries, booked consultations, completed consultations and time spent by staff on routine administration. Monitor false routing, duplicate records and caller complaints. Compare conversion rates before and after a pilot rather than treating every answered call as revenue."
      },
      {
        "type": "h2",
        "text": "Can an AI receptionist replace a legal assistant?"
      },
      {
        "type": "p",
        "text": "It is better treated as a first-line administrative and overflow tool. Legal professionals remain responsible for advice, client engagement, conflicts and professional judgement. The pilot should include scripted exceptions and a clear human handover process."
      }
    ]
  },
  {
    "id": "post-chatbot-vs-voice",
    relatedServiceId: "ai-receptionist",
    seo: { title: "AI Chatbot vs AI Receptionist: Which Do You Need?" },
    "slug": "ai-chatbot-vs-ai-receptionist-business",
    "title": "AI chatbot vs AI receptionist: which does your business need?",
    "excerpt": "Understand the difference between a website AI chatbot and a voice AI receptionist, with practical examples for selecting the right solution.",
    "category": "AI Solutions",
    "tags": [
      "AI chatbot",
      "Voice AI",
      "Customer support",
      "RAG"
    ],
    "authorId": "editorial",
    "publishedAt": "2026-12-27",
    "readingMinutes": 4,
    "isPlaceholder": false,
    "body": [
      {
        "type": "p",
        "text": "An AI chatbot communicates through text, typically on a website or messaging channel. An AI receptionist handles telephone conversations using speech recognition and voice generation. Both can retrieve approved business knowledge and trigger workflows, but they serve different customer channels and should be selected according to where demand occurs."
      },
      {
        "type": "h2",
        "text": "When a website AI chatbot makes sense"
      },
      {
        "type": "ul",
        "items": [
          "Visitors need quick answers about your products, prices or services before contacting sales.",
          "Customers need help navigating policies, documentation or common support questions.",
          "Your team wants to capture web enquiries and route them into a CRM or callback workflow."
        ]
      },
      {
        "type": "h2",
        "text": "When a voice AI receptionist makes sense"
      },
      {
        "type": "ul",
        "items": [
          "Your business relies on phone enquiries, appointments or urgent callbacks.",
          "Staff frequently answer calls while dealing with other customers.",
          "After-hours calls create potential missed opportunities.",
          "The business needs a consistent process for routing calls and recording intake information."
        ]
      },
      {
        "type": "h2",
        "text": "What makes the answers reliable?"
      },
      {
        "type": "p",
        "text": "Retrieval-augmented generation (RAG) gives an AI system relevant material from a configured knowledge base at the point of answering. The quality of the source documents, retrieval, instructions and escalation rules matters. A useful evaluation tests actual customer questions, unsupported requests and changes to the knowledge base rather than relying on a polished demo alone."
      },
      {
        "type": "h2",
        "text": "Can they work together?"
      },
      {
        "type": "p",
        "text": "Yes. A business can use a website chatbot for text-based discovery and a voice receptionist for calls, with separate channel-specific verification and shared approved information where appropriate. Start with the channel where missed demand is clearest and measure qualified enquiries, resolution quality and handoff rates before expanding."
      }
    ]
  },
  {
    "id": "post-ai-automation-international",
    relatedServiceId: "crm-automation",
    seo: { title: "AI Automation Services for UK & US Businesses" },
    "slug": "ai-automation-services-uk-usa-international-businesses",
    "title": "AI automation services for UK, US and international businesses",
    "excerpt": "A practical framework for selecting an AI automation partner, evaluating integrations and planning a measurable pilot across markets.",
    "category": "Guides",
    "tags": [
      "AI automation agency",
      "UK",
      "USA",
      "International business"
    ],
    "authorId": "editorial",
    "publishedAt": "2026-12-27",
    "readingMinutes": 4,
    "isPlaceholder": false,
    "body": [
      {
        "type": "p",
        "text": "Businesses investing in AI automation should start with a measurable operational problem rather than a list of fashionable tools. uFirst AI works with businesses in Bangladesh and international markets to configure AI agents, workflow automation, chatbots, voice systems and system integrations around their requirements."
      },
      {
        "type": "h2",
        "text": "Which processes are suitable for automation?"
      },
      {
        "type": "ul",
        "items": [
          "Customer enquiries: routine questions, routing, thank-you messages and support triage.",
          "Sales: lead qualification, CRM updates and follow-up preparation.",
          "Reception: overflow calls, appointment requests and callback capture.",
          "Operations: document extraction, repetitive data entry and approval notifications."
        ]
      },
      {
        "type": "h2",
        "text": "Choosing an AI automation agency"
      },
      {
        "type": "p",
        "text": "Ask for a demonstration on your actual workflow, the integration requirements, human review points, usage-based costs and a clear definition of success. Confirm how the provider handles maintenance, knowledge updates and failures. A useful pilot measures time saved, error rates, response times or incremental qualified opportunities against a documented baseline."
      },
      {
        "type": "h2",
        "text": "Working across different markets"
      },
      {
        "type": "p",
        "text": "Customer expectations, working hours, terminology, languages and existing systems may differ across markets. A UK business and a US business can use similar automation foundations while configuring their own opening hours, escalation routes and service rules. Scope integrations and data handling for the relevant business before rollout."
      },
      {
        "type": "h2",
        "text": "How to get started"
      },
      {
        "type": "p",
        "text": "Choose one process, collect a representative sample of enquiries or tasks, agree the permitted actions and establish baseline metrics. Run a limited pilot, review failures and customer feedback, then expand only if the results justify it."
      }
    ]
  },
  {
    id: "post-rag",
    relatedServiceId: "knowledge-base",
    seo: { title: "What Is RAG? A Guide for Business AI" },
    slug: "what-is-rag-and-why-it-matters-for-business-ai",
    title: "What is RAG, and why does it matter for business AI?",
    excerpt:
      "Retrieval-augmented generation gives an AI system access to your business's own knowledge, so answers come from your information instead of guesswork.",
    category: "Knowledge & RAG",
    tags: ["RAG", "Knowledge base", "Customer support"],
    authorId: "editorial",
    publishedAt: "2026-09-01",
    readingMinutes: 4,
    featured: true,
    isPlaceholder: false,
    body: [
      {
        type: "p",
        text: "A general-purpose AI model knows a lot about the world and nothing about your business. It has not read your policies, your pricing or your product manuals. RAG — retrieval-augmented generation — closes that gap by giving the AI access to your own information at the moment it answers.",
      },
      { type: "h2", text: "Simple input, grounded response" },
      {
        type: "p",
        text: "The idea is easy to describe. Business information goes in; a response grounded in that information comes out. In between, a small number of steps make it work.",
      },
      {
        type: "ul",
        items: [
          "Business information: PDFs, policies, manuals, FAQs and pricing.",
          "Document processing: the source material is structured for use.",
          "Knowledge base: organized business context is stored.",
          "Vector search and retrieval: the relevant context is found for each question.",
          "AI response: the answer is written from your business's own information.",
        ],
      },
      { type: "h2", text: "Configure once, reuse everywhere" },
      {
        type: "p",
        text: "Because the knowledge layer is separate from any single channel, the same RAG infrastructure can support several services. A customer support helpdesk, an internal knowledge base and a website chatbot can all draw on the same organized knowledge. When the information changes, it changes in one place.",
      },
      { type: "h2", text: "Where people fit in" },
      {
        type: "p",
        text: "Grounded answers do not remove the need for people. Good systems are designed to escalate — to hand a conversation to a person when a question falls outside the knowledge available or needs judgement. That handoff is part of the design, not an afterthought.",
      },
    ],
  },
  {
    id: "post-automation",
    relatedServiceId: "crm-automation",
    seo: { title: "How AI Automation Works in a Business" },
    slug: "understanding-decision-action-how-automation-connects-ai-to-real-work",
    title: "Understanding, decision, action: how automation connects AI to real work",
    excerpt:
      "AI can understand a request. Automation is what turns that understanding into a CRM update, a notification or a follow-up.",
    category: "Automation",
    tags: ["Automation", "n8n", "Workflows"],
    authorId: "editorial",
    publishedAt: "2026-09-08",
    readingMinutes: 4,
    isPlaceholder: false,
    body: [
      {
        type: "p",
        text: "An AI model can read a message and work out what someone wants. On its own, that is only half the job. The business still needs something to happen: a lead recorded, a team member notified, a follow-up scheduled. Automation is the layer that makes that happen.",
      },
      { type: "h2", text: "From interaction to action" },
      {
        type: "p",
        text: "A typical flow starts with a customer interaction — a message, email, call or website visit. The AI interprets the request and intent, retrieves business context where it is needed, and a decision is made about the next appropriate step. Then the business action happens. When a person needs to be involved, the flow escalates to them.",
      },
      {
        type: "ul",
        items: [
          "Customer interaction",
          "AI understanding",
          "Knowledge retrieval",
          "Decision",
          "Business action",
          "Human escalation when necessary",
        ],
      },
      { type: "h2", text: "The role of the automation layer" },
      {
        type: "p",
        text: "uFirst.Ai uses n8n as its automation layer for workflows, triggers, actions, scheduling, notifications and integrations. It is the connective tissue between AI and operations. The way to think about it stays simple: AI understands, automation acts, and people step in when required.",
      },
    ],
  },
  {
    id: "post-templates",
    relatedServiceId: "website-chatbot",
    seo: { title: "Template-Based AI Automation Explained" },
    slug: "one-platform-many-solutions-the-template-based-delivery-model",
    title: "One platform, many solutions: the template-based delivery model",
    excerpt:
      "Why reusable service templates make it possible to deliver a system that feels specific to each business.",
    category: "Platform",
    tags: ["Templates", "Delivery", "Configuration"],
    authorId: "editorial",
    publishedAt: "2026-09-15",
    readingMinutes: 4,
    isPlaceholder: false,
    body: [
      {
        type: "p",
        text: "A business that wants AI automation faces an awkward choice. Off-the-shelf tools rarely fit how the business actually works, while fully custom builds start from zero every time. A template-based delivery model sits between the two.",
      },
      { type: "h2", text: "Reusable core, client-specific configuration" },
      {
        type: "p",
        text: "The core technology — the AI engine, RAG engine, automation, integrations and monitoring — is built once. On top of it sit reusable service templates. Each template holds reusable logic, workflow structures, tools, integrations and configuration points. Then each client's system is configured around their own business.",
      },
      { type: "h2", text: "What gets configured" },
      {
        type: "ul",
        items: [
          "Business: information, brand identity, services and products.",
          "Knowledge: FAQs, internal policies, documents and communication style.",
          "Systems: CRM, email, WhatsApp and website.",
          "Channels: social platforms, customer touchpoints, lead qualification and follow-up processes.",
          "Operations: customers, business workflows, human escalation rules and internal procedures.",
        ],
      },
      {
        type: "p",
        text: "The result is a system that feels specific to the client while using the same foundation underneath. Not ten unrelated applications, but one platform shaped into the right system for each business.",
      },
    ],
  },
  {
    id: "post-scoping",
    relatedServiceId: "crm-automation",
    seo: { title: "How to Scope an AI Automation Project" },
    slug: "scoping-an-ai-automation-project-what-to-think-about",
    title: "Scoping an AI automation project: what to think about",
    excerpt:
      "A checklist of the factors that shape the size of an implementation, from the number of services to testing and deployment requirements.",
    category: "Guides",
    tags: ["Scoping", "Planning", "Implementation"],
    authorId: "editorial",
    publishedAt: "2026-09-22",
    readingMinutes: 3,
    isPlaceholder: false,
    body: [
      {
        type: "p",
        text: "No two businesses need exactly the same system, so no two implementations are scoped in exactly the same way. If you are thinking about AI automation, these are the factors that typically shape the work.",
      },
      {
        type: "ul",
        items: [
          "The number of AI services you want.",
          "The overall complexity of the system.",
          "The number of integrations required.",
          "How much business knowledge needs to be processed.",
          "Any custom workflows.",
          "CRM integration.",
          "The communication channels you use.",
          "Website integration.",
          "Call automation.",
          "Document processing.",
          "Testing requirements.",
          "Deployment requirements.",
        ],
      },
      { type: "h2", text: "Start with the repetitive work" },
      {
        type: "p",
        text: "The most useful starting point is usually the repetitive communication, lead management or document work your team does every day. That is what business discovery is for: understanding the business, identifying which services are relevant and choosing the right reusable base before any configuration begins.",
      },
      {
        type: "p",
        text: "You do not have to take all ten services. Each client selects only the services they need, and can receive a proposal based on the complexity of their required system.",
      },
    ],
  },
];
