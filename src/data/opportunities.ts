import type { Opportunity } from "@/types/opportunity";

/**
 * Development demo listings only.
 * Structured to mirror a future database / admin dashboard response so real
 * listings can be plugged in without modifying any frontend UI components.
 *
 * IMPORTANT: No demo listing is ever marked as "verified". Only real listings
 * that pass FounderRoles' verification workflow should use status "verified".
 */
export const DEMO_OPPORTUNITIES_DATA: Opportunity[] = [
  {
    id: "opp-001",
    slug: "founders-office-associate-kinetix-ai",
    isDemo: true,
    company: {
      name: "Kinetix AI (Demo)",
      initials: "KX",
      accentBg: "#0F172A",
      accentText: "#22D3EE",
      sector: "AI Infrastructure",
      stage: "Seed · Demo Startup",
      teamSize: "14 builders",
      website: "https://example.com/kinetix-ai-demo",
      overview:
        "Kinetix AI (Demo) is a sample Seed-stage developer infrastructure company illustrating how lean AI teams hire high-agency generalists to work directly with co-founders on product rollout, enterprise pilots, and investor communications.",
    },
    title: "Founder's Office Associate",
    category: "Founder's Office",
    employmentType: "Full-time",
    workMode: "On-site",
    location: "Bangalore, Karnataka",
    locationBucket: "Bangalore",
    experience: "0–1 years",
    compensationType: "Paid",
    compensationDisplay: "₹14L – ₹18L + ESOPs",
    postedAt: "2026-12-27",
    deadline: "2027-01-25",
    verificationStatus: "unverified",
    summary:
      "Partner directly with co-founders across enterprise customer onboarding, investor narratives, hiring pipelines, and 0→1 operational sprints.",
    description: [
      "As a Founder's Office Associate at Kinetix AI (Demo), you will sit at the center of company decision-making—translating founder priorities into structured execution across product, GTM, and customer operations.",
      "This role is designed for an ambitious early-career builder who prefers steep learning curves, high ambiguity, and direct exposure to how a venture-backed AI company scales from early design partners to repeatable enterprise adoption.",
    ],
    responsibilities: [
      "Drive cross-functional 0→1 initiatives directly delegated by the CEO and CTO.",
      "Synthesize weekly product usage, pipeline velocity, and retention metrics for leadership reviews and investor updates.",
      "Coordinate early enterprise pilot onboarding, customer discovery calls, and structured feedback memos.",
      "Incubate new workflows across hiring, GTM experiments, and internal operating cadence before handing them to dedicated owners.",
    ],
    skills: [
      "First-Principles Thinking",
      "Executive Writing",
      "SQL / Analytics",
      "GTM Operations",
      "Stakeholder Management",
      "Notion & Linear",
    ],
    eligibility: [
      "Final-year graduating students or professionals with 0–1 years of startup, consulting, or product experience.",
      "Demonstrated bias for action through campus ventures, side projects, internships, or independent proof of work.",
      "Comfortable working on-site in Bangalore with a fast-paced Seed-stage team.",
    ],
    workArrangementDetails:
      "On-site in Indiranagar, Bangalore (5 days/week). Direct daily collaboration with co-founders and founding engineers.",
    applicationInstructions: [
      "Prepare a concise 1-page resume or Notion portfolio highlighting 2–3 projects you owned end-to-end.",
      "Include a short 150-word note answering: 'What is one workflow you would systematize first in a 15-person AI startup?'",
      "Click Apply Now to open the sample application URL associated with this demo listing.",
    ],
    applicationUrl: "https://example.com/apply/kinetix-ai-founders-office-demo",
    keywords: [
      "founders office",
      "generalist",
      "ai",
      "seed",
      "ceo",
      "bangalore",
      "strategy",
    ],
  },
  {
    id: "opp-002",
    slug: "growth-gtm-intern-velopay-systems",
    isDemo: true,
    company: {
      name: "VeloPay Systems (Demo)",
      initials: "VP",
      accentBg: "#1E293B",
      accentText: "#22D3EE",
      sector: "B2B Fintech",
      stage: "Series A · Demo Startup",
      teamSize: "48 builders",
      website: "https://example.com/velopay-demo",
      overview:
        "VeloPay Systems (Demo) represents a Series A B2B treasury and payouts platform showcasing how high-velocity fintech teams run structured growth experiments and remote-friendly operator internships.",
    },
    title: "Growth & GTM Intern",
    category: "Growth & GTM",
    employmentType: "Internship",
    workMode: "Remote",
    location: "Remote · India",
    locationBucket: "Bangalore",
    experience: "Fresher",
    compensationType: "Paid",
    compensationDisplay: "₹35,000 / month",
    postedAt: "2026-12-28",
    deadline: "2027-01-18",
    verificationStatus: "unverified",
    summary:
      "Design outbound acquisition experiments, audit self-serve onboarding funnels, and partner with the Head of Growth to lift activation.",
    description: [
      "Join VeloPay Systems (Demo) for a 3-to-6 month high-ownership Growth & GTM internship with a clear PPO pathway.",
      "Rather than running repetitive tasks, you will own measurable acquisition and activation hypotheses—from ICP list enrichment and messaging tests to onboarding friction teardowns.",
    ],
    responsibilities: [
      "Build and test targeted outbound sequences for finance leaders at mid-market SaaS and D2C companies.",
      "Analyze funnel conversion drops across sign-up, KYC verification, and first transaction activation.",
      "Publish weekly experiment scorecards documenting hypothesis, execution, and measurable lift.",
      "Collaborate with Product Marketing on landing page copy variations and customer case snippets.",
    ],
    skills: [
      "Growth Experimentation",
      "Funnel Analytics",
      "Outbound GTM",
      "Copywriting",
      "Excel / Sheets",
      "CRM Hygiene",
    ],
    eligibility: [
      "Undergraduate or postgraduate students available for at least 12 weeks (full-time remote internship).",
      "Strong curiosity about B2B SaaS / Fintech distribution and measurable growth loops.",
      "No prior corporate title required—proof of work or GTM teardown samples strongly valued.",
    ],
    workArrangementDetails:
      "100% Remote across India with async-first documentation and three weekly live growth standups.",
    applicationInstructions: [
      "Share your LinkedIn or portfolio link alongside a 1-page teardown of any B2B fintech onboarding flow.",
      "Use the Apply Now button to open the listing's application page.",
    ],
    applicationUrl: "https://example.com/apply/velopay-growth-gtm-intern-demo",
    keywords: [
      "growth",
      "gtm",
      "fintech",
      "internship",
      "remote",
      "outbound",
      "acquisition",
    ],
  },
  {
    id: "opp-003",
    slug: "strategy-operations-analyst-northstar-logistics",
    isDemo: true,
    company: {
      name: "Northstar Logistics (Demo)",
      initials: "NS",
      accentBg: "#0F172A",
      accentText: "#60A5FA",
      sector: "Supply Chain Tech",
      stage: "Series B · Demo Startup",
      teamSize: "130+ builders",
      website: "https://example.com/northstar-demo",
      overview:
        "Northstar Logistics (Demo) illustrates a Series B freight intelligence and regional fulfillment company hiring structured problem-solvers to scale city expansion playbooks and improve unit economics.",
    },
    title: "Strategy & Operations Analyst",
    category: "Strategy & Operations",
    employmentType: "Full-time",
    workMode: "Hybrid",
    location: "Gurugram, Delhi NCR",
    locationBucket: "Delhi NCR",
    experience: "0–1 years",
    compensationType: "Paid",
    compensationDisplay: "₹12L – ₹15L",
    postedAt: "2026-12-26",
    deadline: "2027-01-30",
    verificationStatus: "unverified",
    summary:
      "Own regional unit economics modeling, hub SLA diagnostics, and quarterly market expansion playbooks across northern India.",
    description: [
      "Northstar Logistics (Demo) is looking for an analytical Strategy & Operations Analyst to partner directly with our VP of Operations on network density and cost-per-shipment optimization.",
      "You will blend structured financial modeling with on-ground operational empathy—turning raw telemetry into repeatable SOPs that scale across cities.",
    ],
    responsibilities: [
      "Build dynamic unit economics models for new regional routes and dark-hub launches.",
      "Diagnose SLA bottlenecks across carrier allocation, dispatch turnaround, and last-mile exceptions.",
      "Design weekly executive dashboards tracking gross margin, utilization, and on-time delivery.",
      "Partner with regional city leads to pilot and codify operational process improvements.",
    ],
    skills: [
      "Financial Modeling",
      "SQL",
      "Process Design",
      "Data Visualization",
      "Root-Cause Analysis",
      "Operations Strategy",
    ],
    eligibility: [
      "0–1 years of experience in strategy, operations, supply chain, or analytical internships.",
      "Strong fluency in spreadsheets and SQL; ability to translate messy operational data into crisp recommendations.",
      "Able to work hybrid (3 days/week) from Gurugram, Delhi NCR.",
    ],
    workArrangementDetails:
      "Hybrid in Cyber Hub, Gurugram (3 days in-office, 2 days flexible remote).",
    applicationInstructions: [
      "Submit your resume highlighting quantitative or operational ownership.",
      "Optional: link a public spreadsheet model or operations case deck you built.",
    ],
    applicationUrl:
      "https://example.com/apply/northstar-strategy-operations-demo",
    keywords: [
      "strategy",
      "operations",
      "ops",
      "analytics",
      "delhi ncr",
      "gurugram",
      "supply chain",
    ],
  },
  {
    id: "opp-004",
    slug: "product-marketing-specialist-stratacloud",
    isDemo: true,
    company: {
      name: "StrataCloud (Demo)",
      initials: "SC",
      accentBg: "#1D4ED8",
      accentText: "#FFFFFF",
      sector: "Developer Tools",
      stage: "Seed · Demo Startup",
      teamSize: "22 builders",
      website: "https://example.com/stratacloud-demo",
      overview:
        "StrataCloud (Demo) is a sample developer observability platform demonstrating how technical SaaS startups hire sharp Product Marketers to own positioning, launch storytelling, and sales enablement.",
    },
    title: "Product Marketing Specialist",
    category: "Product Marketing",
    employmentType: "Full-time",
    workMode: "Hybrid",
    location: "Bangalore, Karnataka",
    locationBucket: "Bangalore",
    experience: "1–3 years",
    compensationType: "Not disclosed",
    compensationDisplay: null,
    postedAt: "2026-12-25",
    deadline: "2027-01-22",
    verificationStatus: "unverified",
    summary:
      "Craft category positioning, orchestrate feature launches, and translate complex developer workflows into crisp customer narratives.",
    description: [
      "StrataCloud (Demo) is searching for our first dedicated Product Marketing Specialist to sit at the intersection of Product, Engineering, and Founder-led Sales.",
      "Compensation is intentionally shown as 'Not disclosed' in this demo listing to reflect real-world listings where salary ranges are shared during interviews.",
    ],
    responsibilities: [
      "Own messaging architecture, homepage narrative, and product launch campaigns across docs, web, and social channels.",
      "Interview engineering managers and DevOps buyers to surface pain points and competitive differentiation.",
      "Create crisp sales battlecards, interactive product walkthrough scripts, and customer case studies.",
      "Track launch adoption metrics alongside product leads to refine positioning post-release.",
    ],
    skills: [
      "Category Positioning",
      "Launch Strategy",
      "Customer Research",
      "Technical Storytelling",
      "Competitive Intelligence",
      "Sales Enablement",
    ],
    eligibility: [
      "1–3 years of experience in B2B SaaS Product Marketing, technical content, or developer relations.",
      "Portfolio of shipped landing pages, release blogs, or positioning briefs.",
      "Ability to converse comfortably with technical founders and developers.",
    ],
    workArrangementDetails:
      "Hybrid in HSR Layout, Bangalore (2–3 days/week on-site with product & engineering).",
    applicationInstructions: [
      "Attach 2–3 writing or launch samples (web copy, release announcements, or positioning teardown).",
      "Click Apply Now to visit the external demo application link.",
    ],
    applicationUrl: "https://example.com/apply/stratacloud-pmm-demo",
    keywords: [
      "pmm",
      "product marketing",
      "devtools",
      "saas",
      "positioning",
      "narrative",
      "bangalore",
    ],
  },
  {
    id: "opp-005",
    slug: "business-development-intern-aether-health",
    isDemo: true,
    company: {
      name: "Aether Health (Demo)",
      initials: "AH",
      accentBg: "#0F172A",
      accentText: "#22D3EE",
      sector: "Digital Health",
      stage: "Series A · Demo Startup",
      teamSize: "62 builders",
      website: "https://example.com/aether-health-demo",
      overview:
        "Aether Health (Demo) showcases a Series A preventive diagnostics network expanding B2B clinic and employer partnerships across Western India.",
    },
    title: "Business Development Intern",
    category: "Business Development",
    employmentType: "Internship",
    workMode: "On-site",
    location: "Mumbai, Maharashtra",
    locationBucket: "Mumbai",
    experience: "Fresher",
    compensationType: "Paid",
    compensationDisplay: "₹28,000 / month + Incentives",
    postedAt: "2026-12-24",
    deadline: "2027-01-14",
    verificationStatus: "unverified",
    summary:
      "Drive clinic partner discovery, structure B2B pilot proposals, and shadow commercial leadership through enterprise closing cycles.",
    description: [
      "Join Aether Health (Demo)'s commercial team in Mumbai to learn high-conviction B2B partnerships from the ground up.",
      "You will work alongside our Partnerships Lead to research target healthcare networks, run initial qualification calls, and refine commercial pitch decks.",
    ],
    responsibilities: [
      "Map and qualify regional diagnostic labs, specialty clinics, and corporate wellness buyers in Mumbai.",
      "Conduct structured outreach and book discovery conversations for the partnerships pipeline.",
      "Prepare tailored pilot proposals, ROI summaries, and follow-up collateral post-meeting.",
      "Maintain crisp deal-stage notes inside the CRM and report weekly pipeline conversion insights.",
    ],
    skills: [
      "Consultative Outreach",
      "B2B Partnerships",
      "Pitch Deck Design",
      "Negotiation Basics",
      "Pipeline Management",
    ],
    eligibility: [
      "Final-year undergraduates, MBA students, or recent graduates ready for an on-site internship in Mumbai.",
      "High energy, strong spoken communication, and resilience in outbound commercial environments.",
    ],
    workArrangementDetails:
      "On-site in Lower Parel, Mumbai with occasional partner visits across the city.",
    applicationInstructions: [
      "Submit your resume and a brief note about a time you convinced someone to take a bet on your idea.",
      "Use Apply Now to access the sample application URL.",
    ],
    applicationUrl: "https://example.com/apply/aether-health-bd-intern-demo",
    keywords: [
      "business development",
      "bd",
      "sales",
      "partnerships",
      "mumbai",
      "internship",
      "healthtech",
    ],
  },
  {
    id: "opp-006",
    slug: "chief-of-staff-early-career-orbital-commerce",
    isDemo: true,
    company: {
      name: "Orbital Commerce (Demo)",
      initials: "OC",
      accentBg: "#2563EB",
      accentText: "#FFFFFF",
      sector: "Commerce Infrastructure",
      stage: "Series A · Demo Startup",
      teamSize: "55 builders",
      website: "https://example.com/orbital-commerce-demo",
      overview:
        "Orbital Commerce (Demo) models a fast-scaling retail enablement startup where an early-career Chief of Staff operates as an executive force multiplier across quarterly OKRs, board prep, and new category launches.",
    },
    title: "Chief of Staff (Early Career)",
    category: "Chief of Staff",
    employmentType: "Full-time",
    workMode: "Remote",
    location: "Remote · India",
    locationBucket: "Hyderabad",
    experience: "1–3 years",
    compensationType: "Paid",
    compensationDisplay: "₹18L – ₹24L + Equity",
    postedAt: "2026-12-29",
    deadline: "2027-02-05",
    verificationStatus: "unverified",
    summary:
      "Act as the CEO's strategic right hand—running leadership cadence, board decks, OKR accountability, and zero-to-one business lines.",
    description: [
      "Orbital Commerce (Demo) is hiring an analytical, high-trust Chief of Staff to accelerate executive alignment as we expand from 55 to 120 team members.",
      "You will operate with wide visibility across revenue, product roadmap, fundraising, and strategic partnerships—ideal for someone aiming to lead a function or found a company within 2–3 years.",
    ],
    responsibilities: [
      "Own weekly leadership meetings, quarterly OKR planning, and crisp decision memos.",
      "Lead quarterly board deck preparation, financial narrative synthesis, and investor diligence rooms.",
      "Incubate strategic zero-to-one pilots (e.g., new merchant financing tier) until ready for a dedicated GM.",
      "Unblock cross-functional friction between Product, Commercial, and Customer Success.",
    ],
    skills: [
      "Executive Alignment",
      "Board & OKR Cadence",
      "Strategic Synthesis",
      "Financial Acumen",
      "Cross-Functional Leadership",
    ],
    eligibility: [
      "1–3 years of experience in Founder's Office, management consulting, venture capital, or high-growth startups.",
      "Proven track record of owning complex cross-functional projects with minimal supervision.",
    ],
    workArrangementDetails:
      "Remote-first across India with quarterly in-person leadership offsites (Hyderabad / Bangalore).",
    applicationInstructions: [
      "Share your resume plus a link to one written memo, blog post, or case analysis demonstrating structured thinking.",
      "Click Apply Now to open the listing's external application form.",
    ],
    applicationUrl: "https://example.com/apply/orbital-chief-of-staff-demo",
    keywords: [
      "chief of staff",
      "cos",
      "ceo",
      "remote",
      "strategy",
      "series a",
      "commerce",
    ],
  },
  {
    id: "opp-007",
    slug: "community-ecosystem-fellow-pulsegrid",
    isDemo: true,
    company: {
      name: "PulseGrid Climate (Demo)",
      initials: "PG",
      accentBg: "#0F172A",
      accentText: "#22D3EE",
      sector: "Climate Tech",
      stage: "Pre-Seed · Demo Startup",
      teamSize: "9 builders",
      website: "https://example.com/pulsegrid-demo",
      overview:
        "PulseGrid Climate (Demo) represents an early-stage clean energy software team running a part-time student fellowship focused on campus climate chapters and ecosystem research.",
    },
    title: "Ecosystem & Research Fellow",
    category: "Other",
    employmentType: "Part-time",
    workMode: "Remote",
    location: "Pune / Remote",
    locationBucket: "Pune",
    experience: "Fresher",
    compensationType: "Unpaid",
    compensationDisplay: "Unpaid Fellowship · Mentorship & Credit",
    postedAt: "2026-12-22",
    deadline: "2027-01-20",
    verificationStatus: "unverified",
    summary:
      "Part-time 8-week research fellowship mapping industrial decarbonization policies and building a climate operator community.",
    description: [
      "This demo listing illustrates an explicitly labelled unpaid part-time fellowship so students can filter cleanly between Paid, Unpaid, and Not disclosed opportunities.",
      "Fellows work 8–10 hours per week researching state energy incentives and co-authoring public climate market maps with the founding team.",
    ],
    responsibilities: [
      "Compile structured market intelligence reports on commercial solar and battery storage incentives.",
      "Interview climate founders and publish concise Q&A spotlights for the community newsletter.",
      "Assist with virtual roundtable logistics for 30+ climate operators.",
    ],
    skills: [
      "Market Research",
      "Community Building",
      "Editorial Writing",
      "Climate Policy Literacy",
    ],
    eligibility: [
      "Current university students passionate about climate technology and energy transition.",
      "Available 8–10 hours/week remotely for 8 weeks.",
    ],
    workArrangementDetails:
      "Part-time Remote (flexible hours around academic schedule; optional meetups in Pune).",
    applicationInstructions: [
      "Submit a 200-word note on a climate startup you admire and why.",
      "Click Apply Now to open the sample fellowship URL.",
    ],
    applicationUrl: "https://example.com/apply/pulsegrid-fellowship-demo",
    keywords: [
      "fellowship",
      "part-time",
      "unpaid",
      "climate",
      "research",
      "community",
      "pune",
    ],
  },
  {
    id: "opp-008",
    slug: "gtm-contract-specialist-verve-cloud",
    isDemo: true,
    company: {
      name: "Verve Cloud (Demo)",
      initials: "VC",
      accentBg: "#1E293B",
      accentText: "#60A5FA",
      sector: "Enterprise SaaS",
      stage: "Series A · Demo Startup",
      teamSize: "40 builders",
      website: "https://example.com/verve-cloud-demo",
      overview:
        "Verve Cloud (Demo) models a Chennai-born global B2B SaaS startup engaging sprint-based GTM contractors to validate outbound playbooks for US and APAC mid-market buyers.",
    },
    title: "Outbound GTM Sprint Consultant",
    category: "Growth & GTM",
    employmentType: "Contract",
    workMode: "Hybrid",
    location: "Chennai, Tamil Nadu",
    locationBucket: "Chennai",
    experience: "1–3 years",
    compensationType: "Paid",
    compensationDisplay: "₹1.2L / month (3-month contract)",
    postedAt: "2026-12-23",
    deadline: "2027-01-16",
    verificationStatus: "unverified",
    summary:
      "3-month outcome-oriented GTM contract building multi-channel outbound infrastructure and playbooks for APAC expansion.",
    description: [
      "Verve Cloud (Demo) is engaging a sharp Outbound GTM Sprint Consultant on a 3-month contract (extendable or convertible to full-time) to stand up our APAC outbound engine.",
      "You will design enrichment workflows, messaging matrices, and reply-rate analytics directly with the Head of Revenue.",
    ],
    responsibilities: [
      "Architect automated lead enrichment and intent-signal workflows for APAC SaaS buyers.",
      "Write, launch, and iterate multi-touch email and LinkedIn outbound sequences.",
      "Train two SDRs on the winning messaging playbook and hand over clean SOP documentation.",
    ],
    skills: [
      "Outbound Architecture",
      "B2B SaaS GTM",
      "Sales Automation",
      "Copywriting",
      "Pipeline Analytics",
    ],
    eligibility: [
      "1–3 years of hands-on B2B outbound GTM or growth marketing experience.",
      "Proven examples of campaigns that generated qualified pipeline.",
    ],
    workArrangementDetails:
      "Hybrid in Guindy, Chennai (2 days/week in-office) or flexible for exceptional South India candidates.",
    applicationInstructions: [
      "Share 1 anonymized outbound sequence or GTM sprint outcome you've run previously.",
      "Use Apply Now to open the sample contract application link.",
    ],
    applicationUrl: "https://example.com/apply/verve-cloud-gtm-contract-demo",
    keywords: [
      "contract",
      "gtm",
      "chennai",
      "saas",
      "outbound",
      "growth",
      "revenue",
    ],
  },
  {
    id: "opp-009",
    slug: "partnerships-associate-finbridge-labs",
    isDemo: true,
    company: {
      name: "FinBridge Labs (Demo)",
      initials: "FB",
      accentBg: "#0F172A",
      accentText: "#22D3EE",
      sector: "Embedded Finance",
      stage: "Seed · Demo Startup",
      teamSize: "26 builders",
      website: "https://example.com/finbridge-demo",
      overview:
        "FinBridge Labs (Demo) is a sample Hyderabad-based embedded lending API platform partnering with vertical SaaS marketplaces.",
    },
    title: "Strategic Partnerships Associate",
    category: "Business Development",
    employmentType: "Full-time",
    workMode: "On-site",
    location: "Hyderabad, Telangana",
    locationBucket: "Hyderabad",
    experience: "0–1 years",
    compensationType: "Paid",
    compensationDisplay: "₹10L – ₹13L + Variable",
    postedAt: "2026-12-21",
    deadline: "2027-01-28",
    verificationStatus: "unverified",
    summary:
      "Build ecosystem alliances with vertical SaaS platforms and drive merchant activation across embedded credit workflows.",
    description: [
      "FinBridge Labs (Demo) is expanding our partner distribution engine out of Hyderabad. You will work directly with our Co-Founder & Commercial Lead to onboard vertical SaaS platforms integrating our APIs.",
    ],
    responsibilities: [
      "Identify and pitch high-potential B2B marketplaces and ERP platforms.",
      "Coordinate commercial scoping, sandbox onboarding, and co-marketing launches with partners.",
      "Track partner-sourced GMV and optimize activation funnels alongside Solutions Engineering.",
    ],
    skills: [
      "Partner Management",
      "API Commercial Literacy",
      "Account Mapping",
      "Presentation Skills",
      "Deal Execution",
    ],
    eligibility: [
      "0–1 years of experience in B2B sales, partnerships, or fintech internships.",
      "Strong curiosity about API businesses and financial infrastructure.",
    ],
    workArrangementDetails: "On-site in HITEC City, Hyderabad.",
    applicationInstructions: [
      "Apply with your resume and name 2 Indian vertical SaaS platforms that should embed credit next.",
    ],
    applicationUrl: "https://example.com/apply/finbridge-partnerships-demo",
    keywords: [
      "partnerships",
      "business development",
      "hyderabad",
      "fintech",
      "api",
      "b2b",
    ],
  },
  {
    id: "opp-010",
    slug: "operations-launch-intern-meridian-mobility",
    isDemo: true,
    company: {
      name: "Meridian Mobility (Demo)",
      initials: "MM",
      accentBg: "#1E293B",
      accentText: "#22D3EE",
      sector: "EV Fleet Operations",
      stage: "Series A · Demo Startup",
      teamSize: "74 builders",
      website: "https://example.com/meridian-mobility-demo",
      overview:
        "Meridian Mobility (Demo) illustrates an electric two-wheeler fleet operations company expanding into Tier-1 and Tier-2 hubs across India.",
    },
    title: "City Launch & Ops Intern",
    category: "Strategy & Operations",
    employmentType: "Internship",
    workMode: "On-site",
    location: "Jaipur, Rajasthan",
    locationBucket: "Other locations",
    experience: "Fresher",
    compensationType: "Paid",
    compensationDisplay: "₹25,000 / month",
    postedAt: "2026-12-20",
    deadline: "2027-01-19",
    verificationStatus: "unverified",
    summary:
      "Support zero-to-one EV charging hub rollout, driver onboarding funnels, and daily fleet utilization tracking in Jaipur.",
    description: [
      "Get real on-ground startup execution experience launching a new city market for Meridian Mobility (Demo).",
      "You will collaborate directly with the City Launch Manager across vendor coordination, rider onboarding, and daily operational analytics.",
    ],
    responsibilities: [
      "Audit daily vehicle uptime, swap-station throughput, and rider turnaround metrics.",
      "Coordinate local vendor onboarding and hub readiness checklists ahead of launch milestones.",
      "Document city launch playbooks that scale to subsequent Tier-2 cities.",
    ],
    skills: [
      "On-Ground Execution",
      "Operations Analytics",
      "Vendor Coordination",
      "Problem Solving",
      "Excel",
    ],
    eligibility: [
      "Students or fresh graduates ready for high-ownership on-site operations in Jaipur.",
      "Comfortable moving between spreadsheet diagnostics and real-world hub execution.",
    ],
    workArrangementDetails:
      "On-site in Jaipur, Rajasthan with full travel reimbursement for hub visits.",
    applicationInstructions: [
      "Submit your resume and highlight any operational event, club, or project you ran from scratch.",
    ],
    applicationUrl: "https://example.com/apply/meridian-ops-intern-demo",
    keywords: [
      "operations",
      "city launch",
      "ev",
      "jaipur",
      "other locations",
      "internship",
    ],
  },
  {
    id: "opp-011",
    slug: "product-marketing-intern-lumina-edtech",
    isDemo: true,
    company: {
      name: "Lumina Learn (Demo)",
      initials: "LL",
      accentBg: "#2563EB",
      accentText: "#FFFFFF",
      sector: "Cohort Learning",
      stage: "Seed · Demo Startup",
      teamSize: "19 builders",
      website: "https://example.com/lumina-learn-demo",
      overview:
        "Lumina Learn (Demo) is a sample cohort-based upskilling platform showcasing how an expired listing appears clearly in FounderRoles once its deadline passes.",
    },
    title: "Product Marketing & Launch Intern",
    category: "Product Marketing",
    employmentType: "Internship",
    workMode: "Remote",
    location: "Remote · India",
    locationBucket: "Mumbai",
    experience: "Fresher",
    compensationType: "Paid",
    compensationDisplay: "₹20,000 / month",
    postedAt: "2026-11-28",
    deadline: "2026-12-18",
    verificationStatus: "expired",
    verificationNote: "Application deadline passed on Dec 18, 2026.",
    summary:
      "Sample expired listing demonstrating transparent closed-role handling once the application deadline has passed.",
    description: [
      "This role at Lumina Learn (Demo) is included specifically to demonstrate how FounderRoles handles Expired listings transparently so candidates never waste effort applying to closed deadlines.",
    ],
    responsibilities: [
      "Craft cohort launch pages, curriculum narratives, and learner testimonial stories.",
      "Analyze landing-page conversion heatmaps and refine value proposition copy.",
      "Coordinate waitlist email sequences leading up to cohort kickoff.",
    ],
    skills: [
      "Copywriting",
      "Landing Page Optimization",
      "User Interviews",
      "Lifecycle Messaging",
    ],
    eligibility: [
      "Freshers or students with sharp writing clarity and consumer product intuition.",
    ],
    workArrangementDetails: "Remote · Applications for this demo cycle are closed.",
    applicationInstructions: [
      "This demo opportunity has passed its application deadline and is marked Expired.",
    ],
    applicationUrl: "https://example.com/apply/lumina-pmm-expired-demo",
    keywords: [
      "product marketing",
      "expired",
      "remote",
      "internship",
      "edtech",
      "copywriting",
    ],
  },
  {
    id: "opp-012",
    slug: "founders-office-intern-canvas-robotics",
    isDemo: true,
    company: {
      name: "Canvas Robotics (Demo)",
      initials: "CR",
      accentBg: "#0F172A",
      accentText: "#60A5FA",
      sector: "Warehouse Automation",
      stage: "Seed · Demo Startup",
      teamSize: "28 builders",
      website: "https://example.com/canvas-robotics-demo",
      overview:
        "Canvas Robotics (Demo) models a Pune-based deep-tech robotics team hiring an entrepreneurial Founder's Office Intern to support commercial demos, grant proposals, and hardware supply-chain coordination.",
    },
    title: "Founder's Office Intern (Deep-Tech)",
    category: "Founder's Office",
    employmentType: "Internship",
    workMode: "Hybrid",
    location: "Pune, Maharashtra",
    locationBucket: "Pune",
    experience: "Fresher",
    compensationType: "Not disclosed",
    compensationDisplay: null,
    postedAt: "2026-12-26",
    deadline: "2027-01-12",
    verificationStatus: "unverified",
    summary:
      "Support founding roboticists across enterprise pilot decks, investor research, and hardware vendor coordination.",
    description: [
      "Work alongside deep-tech founders turning autonomous warehouse robotics into real industrial deployments. Ideal for an engineering or business student who wants a front-row seat to hardware + enterprise GTM.",
    ],
    responsibilities: [
      "Prepare enterprise ROI decks and pilot documentation for manufacturing and warehousing clients.",
      "Assist founders with grant applications, investor newsletters, and competitive landscape briefs.",
      "Coordinate cross-functional timelines across mechanical, firmware, and pilot deployment teams.",
    ],
    skills: [
      "Structured Communication",
      "Deep-Tech Curiosity",
      "Market Research",
      "Project Coordination",
      "Slide Craft",
    ],
    eligibility: [
      "Final-year B.Tech / BBA / MBA students or fresh graduates able to work hybrid in Pune.",
      "High ownership mindset and comfort translating technical systems into business value.",
    ],
    workArrangementDetails:
      "Hybrid in Baner, Pune (3 days/week at the robotics lab).",
    applicationInstructions: [
      "Share your resume and a short note explaining why deep-tech startups excite you.",
      "Click Apply Now to view the sample application form.",
    ],
    applicationUrl: "https://example.com/apply/canvas-robotics-fo-intern-demo",
    keywords: [
      "founders office",
      "deep tech",
      "robotics",
      "pune",
      "internship",
      "hybrid",
    ],
  },
];

/**
 * Clean data-access helpers ready to swap to a database / admin API later.
 */
export function getAllOpportunities(): Opportunity[] {
  return DEMO_OPPORTUNITIES_DATA;
}

export function getOpportunityBySlug(slug: string): Opportunity | undefined {
  return DEMO_OPPORTUNITIES_DATA.find((opp) => opp.slug === slug);
}

export function getRelatedOpportunities(
  current: Opportunity,
  limit = 3
): Opportunity[] {
  const candidates = DEMO_OPPORTUNITIES_DATA.filter(
    (opp) => opp.id !== current.id && opp.verificationStatus !== "expired"
  );

  // Score by same category first, then overlapping work mode or skills
  const scored = candidates.map((opp) => {
    let score = 0;
    if (opp.category === current.category) score += 5;
    if (opp.employmentType === current.employmentType) score += 2;
    if (opp.workMode === current.workMode) score += 1;
    const sharedSkills = opp.skills.filter((s) => current.skills.includes(s));
    score += sharedSkills.length;
    return { opp, score };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.opp);
}

export function formatDisplayDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00`);
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function getRelativePostedLabel(isoDate: string): string {
  const posted = new Date(`${isoDate}T00:00:00`);
  // Reference date based on current local date (or live Date)
  const now = new Date();
  const diffMs = now.getTime() - posted.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays <= 0) return "Posted today";
  if (diffDays === 1) return "Posted 1d ago";
  if (diffDays < 7) return `Posted ${diffDays}d ago`;
  if (diffDays < 30) return `Posted ${Math.floor(diffDays / 7)}w ago`;
  return `Posted ${formatDisplayDate(isoDate)}`;
}
