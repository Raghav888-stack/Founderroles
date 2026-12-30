import type { CareerPathDetail, RoadmapStage } from "@/types/career-path";

export const GENERAL_STARTER_ROADMAP: RoadmapStage[] = [
  {
    level: "Beginner",
    timeframe: "Weeks 1 – 4",
    headline: "Build Startup Fluency & Track Clarity",
    objective:
      "Understand how early-stage startups create value, speak the language of operators, and pick 1–2 primary tracks aligned with your strengths.",
    recommendedSkills: [
      "Startup Business Models",
      "Structured Writing & Memos",
      "Basic Metrics (CAC, LTV, Retention)",
      "Spreadsheet Modeling",
    ],
    practicalProjects: [
      {
        title: "Startup Business Teardown Memo",
        deliverable:
          "Write a crisp 2-page memo analyzing how a Series A startup acquires customers, prices its product, and defends retention.",
      },
      {
        title: "Track Comparison Matrix",
        deliverable:
          "Audit 15 live startup JDs across two tracks and extract the top 10 recurring deliverables and tools.",
      },
    ],
  },
  {
    level: "Intermediate",
    timeframe: "Weeks 5 – 10",
    headline: "Ship Public Proof of Work",
    objective:
      "Move beyond resumes. Produce concrete operator artifacts that prove you can solve real startup problems before being hired.",
    recommendedSkills: [
      "SQL & Funnel Diagnostics",
      "GTM & Positioning Audits",
      "Customer Discovery Interviews",
      "Loom / Async Walkthroughs",
    ],
    practicalProjects: [
      {
        title: "3-Minute Product or GTM Teardown",
        deliverable:
          "Record a tight Loom video diagnosing onboarding friction or positioning gaps for a real startup, with 3 actionable fixes.",
      },
      {
        title: "0→1 Mini Execution Sprint",
        deliverable:
          "Run a real micro-experiment (cold outbound list, campus launch, or pricing survey) and publish measurable outcomes.",
      },
    ],
  },
  {
    level: "Advanced",
    timeframe: "Weeks 11 – 16",
    headline: "Convert Proof of Work Into High-Ownership Roles",
    objective:
      "Run a targeted founder-outreach engine, sharpen live case problem-solving, and evaluate teams on learning velocity and founder conviction.",
    recommendedSkills: [
      "High-Context Founder Outreach",
      "Ambiguous Case Structuring",
      "Executive Communication",
      "Startup Diligence & Role Scoping",
    ],
    practicalProjects: [
      {
        title: "Custom 30-60-90 Day Role Proposal",
        deliverable:
          "Craft a tailored 2-page execution plan for your top 5 target startups addressing a real bottleneck they face today.",
      },
      {
        title: "Simulated Founder Case Deck",
        deliverable:
          "Complete two timed 48-hour startup case prompts (GTM expansion & operational bottleneck) and get operator feedback.",
      },
    ],
  },
];

export const CAREER_PATHS_DATA: CareerPathDetail[] = [
  {
    id: "cp-founders-office",
    slug: "founders-office",
    title: "Founder's Office",
    category: "Founder's Office",
    shortTag: "0 → 1 Generalist",
    focusGroup: "Executive & Generalist",
    tagline:
      "Sit beside founders, absorb ambiguity, and turn company-level priorities into shipped outcomes.",
    shortDescription:
      "Work directly with founders on priority initiatives, investor narratives, special projects, and cross-functional bottlenecks.",
    ownershipScope: "CEO / Co-Founder direct report",
    typicalStage: "Pre-Seed to Series B",
    accent: "electric",
    whatIsThisRole: [
      "A Founder's Office role places a high-agency generalist directly alongside a startup's founders to multiply their execution bandwidth. Rather than sitting inside a single narrow department, you operate wherever the highest-leverage company bottleneck exists that month.",
      "For students and early-career builders, it is widely regarded as one of the steepest learning-curve roles in the startup ecosystem—compressing years of product, commercial, fundraising, and operational context into 12–24 months.",
    ],
    whatTheyActuallyDo: [
      "You bridge strategy and raw execution. One week you might build the customer cohort analysis for a Seed/Series A investor deck; the next week you might onboard the first ten enterprise pilot users, set up a hiring scorecard, or launch a new pricing experiment.",
      "Great Founder's Office associates don't wait for spotless specs. They clarify messy problems, write crisp one-page decision memos, coordinate across engineering and sales, and push projects across the finish line.",
    ],
    dayToDayResponsibilities: [
      {
        cadence: "Daily",
        task: "Unblock priority founder initiatives",
        detail:
          "Follow up on cross-functional blockers, prepare context briefs before key customer or investor meetings, and keep urgent 0→1 sprints moving.",
      },
      {
        cadence: "Weekly",
        task: "Operating metrics & KPI synthesis",
        detail:
          "Compile revenue, activation, retention, and pipeline numbers into a sharp executive review highlighting what changed and why.",
      },
      {
        cadence: "Sprint-based",
        task: "Incubate new company workflows",
        detail:
          "Stand up early GTM outreach, customer onboarding playbooks, or hiring funnels from scratch before handing them to dedicated hires.",
      },
      {
        cadence: "Monthly / Quarterly",
        task: "Investor updates & strategic planning",
        detail:
          "Draft monthly investor letters, support fundraising data rooms, and document quarterly OKR priorities across teams.",
      },
    ],
    skillsRequired: {
      core: [
        "First-Principles Problem Solving",
        "Crisp Executive Writing",
        "Spreadsheet & Data Fluency",
        "Cross-Functional Ownership",
        "High Agency & Speed",
      ],
      differentiators: [
        "SQL & Product Analytics",
        "Basic Financial Modeling",
        "Customer Discovery Synthesis",
        "No-Code Automation",
      ],
    },
    toolsCommonlyUsed: [
      { name: "Notion", purpose: "Internal wikis, decision memos, and OKR hubs" },
      { name: "Linear / Jira", purpose: "Tracking cross-functional sprint execution" },
      { name: "Google Sheets / Excel", purpose: "KPI dashboards and quick financial models" },
      { name: "SQL / Metabase", purpose: "Pulling raw usage and cohort insights" },
      { name: "Loom & Figma", purpose: "Async demos, decks, and product feedback" },
      { name: "HubSpot / Attio", purpose: "Early pipeline and investor CRM tracking" },
    ],
    industriesAndCompanies: [
      {
        sector: "AI & Developer Tools",
        stageContext: "Pre-Seed to Series A (10–40 people)",
        whyTheyHire:
          "Technical founders need sharp commercial generalists to run design-partner onboarding, GTM tests, and investor ops.",
      },
      {
        sector: "Fintech & B2B SaaS",
        stageContext: "Seed to Series B (25–150 people)",
        whyTheyHire:
          "Fast-moving leadership teams need dedicated owners for cross-team special projects, compliance launches, and enterprise pilots.",
      },
      {
        sector: "Consumer Brands & Marketplaces",
        stageContext: "Seed to Series B",
        whyTheyHire:
          "Founders need hands-on problem solvers to launch new categories, audit retention, and optimize supply-demand operations.",
      },
    ],
    howToEnter: [
      {
        step: "01",
        title: "Build a Proof-of-Work Portfolio, Not Just a CV",
        guidance:
          "Founders hire for agency and clarity of thought. Publish 2–3 tight teardown memos or real projects where you took something from zero to shipped.",
      },
      {
        step: "02",
        title: "Target Recently Funded Seed & Series A Teams",
        guidance:
          "Startups that raised a Seed or Series A within the last 6 months suddenly have ambitious milestones and lean leadership bandwidth—prime Founder's Office timing.",
      },
      {
        step: "03",
        title: "Lead With a Concise, Value-First Founder Note",
        guidance:
          "Send a 100-word email or DM attaching a concrete observation about their onboarding, pricing, or market wedge instead of a generic 'looking for opportunities' message.",
      },
      {
        step: "04",
        title: "Treat the Take-Home Case Like Day One on the Job",
        guidance:
          "Structure your submission cleanly: executive summary upfront, quantified assumptions, clear trade-offs, and an immediate 30-day action plan.",
      },
    ],
    relevantProjects: [
      {
        title: "Seed Startup Operating Memo",
        difficulty: "Starter",
        description:
          "Pick an early-stage Indian SaaS or consumer startup and write a 2-page memo identifying their biggest growth bottleneck and a 30-day fix.",
        deliverable: "Published Notion memo + 3-minute Loom walkthrough.",
      },
      {
        title: "Investor Update & KPI Dashboard Template",
        difficulty: "Intermediate",
        description:
          "Design a clean mock Series A monthly investor update paired with an automated cohort & runway spreadsheet model.",
        deliverable: "Interactive spreadsheet + executive summary PDF.",
      },
      {
        title: "0→1 Campus or Community Micro-Launch",
        difficulty: "High-Signal",
        description:
          "Launch a small newsletter, tool, or paid workshop from scratch to 200+ real users and document acquisition, retention, and lessons learned.",
        deliverable: "Public case study with real conversion metrics.",
      },
    ],
    interviewPrepTips: [
      {
        area: "Ambiguous Prioritization Prompts",
        tip: "Expect prompts like 'Our activation dropped 18% and our top enterprise pilot is unhappy—how do you spend the next 48 hours?' Anchor on triage, data verification, and communication cadence.",
      },
      {
        area: "Writing Clarity Test",
        tip: "Founders judge writing as a proxy for thinking. Keep answers crisp, avoid corporate jargon, and lead every recommendation with the conclusion first.",
      },
      {
        area: "High-Agency Evidence",
        tip: "Prepare 3 crisp stories where you solved an unglamorous problem nobody asked you to fix, with concrete before-and-after outcomes.",
      },
    ],
    roadmap: [
      {
        level: "Beginner",
        timeframe: "Weeks 1 – 4",
        headline: "Master Startup Fundamentals & Executive Writing",
        objective:
          "Learn how startups measure health (growth, retention, burn, runway) and practice turning messy notes into 1-page memos.",
        recommendedSkills: [
          "Unit Economics Basics",
          "1-Page Memo Writing",
          "Spreadsheets & Pivot Tables",
          "Startup Ecosystem Mapping",
        ],
        practicalProjects: [
          {
            title: "Deconstruct 3 Seed-Stage Startups",
            deliverable:
              "Write 1-page briefs on ICP, monetization, and biggest execution risk for three startups you admire.",
          },
        ],
      },
      {
        level: "Intermediate",
        timeframe: "Weeks 5 – 10",
        headline: "Build Analytical & Cross-Functional Leverage",
        objective:
          "Combine quantitative fluency with practical GTM and product teardown craft.",
        recommendedSkills: [
          "SQL Querying",
          "Funnel & Cohort Analysis",
          "Customer Interviewing",
          "No-Code Workflow Automation",
        ],
        practicalProjects: [
          {
            title: "End-to-End Onboarding Audit",
            deliverable:
              "Sign up for a B2B SaaS product, map every friction point in Figma/Notion, and propose prioritized fixes.",
          },
        ],
      },
      {
        level: "Advanced",
        timeframe: "Weeks 11 – 16",
        headline: "Execute Targeted Founder Outreach & Case Mastery",
        objective:
          "Convert bespoke proof-of-work assets into founder conversations and ace live operating cases.",
        recommendedSkills: [
          "30-60-90 Day Execution Scoping",
          "Investor Narrative Structure",
          "Founder Cold Outreach",
          "Live Case Synthesis",
        ],
        practicalProjects: [
          {
            title: "Tailored Special-Projects Pitch",
            deliverable:
              "Send 5 bespoke 1-page project pitches to founders of newly funded startups showing exactly what you'd ship in month one.",
          },
        ],
      },
    ],
  },
  {
    id: "cp-growth-gtm",
    slug: "growth-gtm",
    title: "Growth & GTM",
    category: "Growth & GTM",
    shortTag: "Distribution & Demand",
    focusGroup: "Revenue & Distribution",
    tagline:
      "Architect repeatable acquisition engines, conversion loops, and market-entry playbooks that compound.",
    shortDescription:
      "Design repeatable acquisition channels, run growth experiments, and take new products from zero traction to compounding demand.",
    ownershipScope: "Growth, Lifecycle & Go-To-Market",
    typicalStage: "Seed to Growth Stage",
    accent: "cyan",
    whatIsThisRole: [
      "Growth & Go-To-Market (GTM) operators sit at the intersection of marketing, product analytics, and commercial experimentation. Their mandate is simple to state and thrilling to solve: build predictable, capital-efficient engines that bring the right customers in and turn them into active, paying users.",
      "Unlike traditional brand marketing, startup Growth & GTM is deeply measurable, iterative, and close to product mechanics and revenue.",
    ],
    whatTheyActuallyDo: [
      "In B2B startups, Growth & GTM builders design ICP targeting, outbound automation, PLG sign-up funnels, and conversion experiments. In consumer startups, they optimize referral loops, onboarding activation, lifecycle messaging, and channel CAC payback.",
      "Every week revolves around forming sharp hypotheses, launching scrappy tests rapidly, reading real funnel telemetry, and doubling down on channels that show repeatable pull.",
    ],
    dayToDayResponsibilities: [
      {
        cadence: "Daily",
        task: "Monitor acquisition & activation telemetry",
        detail:
          "Track sign-ups, outbound reply rates, demo bookings, and onboarding drop-offs to spot anomalies early.",
      },
      {
        cadence: "Weekly",
        task: "Ship 2–4 structured growth experiments",
        detail:
          "Test landing page headlines, outbound messaging matrices, activation nudges, or referral mechanics with clear success thresholds.",
      },
      {
        cadence: "Bi-weekly",
        task: "Channel economics & ICP refinement",
        detail:
          "Audit which customer segments convert fastest and retain longest, then reallocate budget and outbound focus accordingly.",
      },
      {
        cadence: "Monthly",
        task: "Scale winning playbooks into repeatable systems",
        detail:
          "Turn validated manual experiments into automated CRM sequences, SEO/content engines, or product-led growth loops.",
      },
    ],
    skillsRequired: {
      core: [
        "Funnel & Cohort Analytics",
        "Experiment Design & A/B Thinking",
        "ICP Segmentation & Copywriting",
        "Channel Economics (CAC / Payback)",
        "CRM & Lifecycle Automation",
      ],
      differentiators: [
        "Outbound Enrich & Clay Workflows",
        "SQL & Event Instrumentation",
        "PLG Onboarding Optimization",
        "Programmatic SEO / Distribution Loops",
      ],
    },
    toolsCommonlyUsed: [
      { name: "Mixpanel / PostHog", purpose: "Product funnels, retention curves, and feature experiments" },
      { name: "Clay / Apollo", purpose: "B2B lead enrichment and signal-based outbound GTM" },
      { name: "HubSpot / Attio", purpose: "Lead scoring, pipeline tracking, and lifecycle flows" },
      { name: "GA4 / Looker Studio", purpose: "Attribution and channel conversion dashboards" },
      { name: "Webflow / Framer", purpose: "Shipping rapid landing page and messaging tests" },
      { name: "Customer.io / Loops", purpose: "Event-triggered onboarding and activation emails" },
    ],
    industriesAndCompanies: [
      {
        sector: "B2B SaaS & AI Startups",
        stageContext: "Seed to Series B",
        whyTheyHire:
          "Need modern GTM engineers and growth generalists to build outbound + PLG pipelines without massive sales headcount.",
      },
      {
        sector: "Fintech & Consumer Apps",
        stageContext: "Series A to Growth Stage",
        whyTheyHire:
          "Need data-sharp operators to compress CAC, improve KYC/onboarding completion, and drive repeat transactions.",
      },
      {
        sector: "Developer Platforms",
        stageContext: "Seed to Series C",
        whyTheyHire:
          "Need bottom-up community, documentation, and self-serve activation loops that convert developers into enterprise accounts.",
      },
    ],
    howToEnter: [
      {
        step: "01",
        title: "Learn the Language of Funnels",
        guidance:
          "Understand AARRR metrics deeply—Acquisition, Activation, Retention, Referral, Revenue—and know which stage actually drives compounding growth.",
      },
      {
        step: "02",
        title: "Run Real Micro-Campaigns Yourself",
        guidance:
          "Grow a niche LinkedIn page, run an email campaign for a campus event, or help a local D2C/SaaS founder test outbound messages—real conversion numbers beat theory.",
      },
      {
        step: "03",
        title: "Build Signal-Based GTM Teardowns",
        guidance:
          "Show a hiring Head of Growth a concrete list of 25 qualified prospects, personalized outreach angles, and onboarding fixes tailored to their product.",
      },
    ],
    relevantProjects: [
      {
        title: "B2B Outbound GTM Playbook",
        difficulty: "Starter",
        description:
          "Define an ICP for a Seed SaaS startup, build a 50-account enriched sample list, and write a 3-touch value-led outbound sequence.",
        deliverable: "Airtable/Sheet sample list + messaging matrix doc.",
      },
      {
        title: "PLG Onboarding & Activation Teardown",
        difficulty: "Intermediate",
        description:
          "Audit a self-serve startup's sign-up-to-aha-moment flow and propose 5 testable activation experiments ranked by ICE score.",
        deliverable: "Annotated visual deck + prioritized experiment backlog.",
      },
      {
        title: "Live Distribution Loop Experiment",
        difficulty: "High-Signal",
        description:
          "Build a free mini-resource or calculator for a niche audience and drive 300+ targeted visitors using organic distribution.",
        deliverable: "Public metrics report showing traffic, CTR, and sign-up rate.",
      },
    ],
    interviewPrepTips: [
      {
        area: "Channel Prioritization Cases",
        tip: "Always ask about ACV (Annual Contract Value) and buyer persona first—enterprise ₹25L ACV products don't grow like ₹500/mo self-serve apps.",
      },
      {
        area: "Diagnosing Funnel Drops",
        tip: "Segment before guessing: break down drop-offs by traffic source, device, geography, and user intent before proposing UI fixes.",
      },
      {
        area: "Experiment Rigor",
        tip: "Frame every idea as: Hypothesis → Target Metric → Minimum Viable Test → Kill/Scale Criteria.",
      },
    ],
    roadmap: [
      {
        level: "Beginner",
        timeframe: "Weeks 1 – 4",
        headline: "Funnel Literacy & Distribution Foundations",
        objective:
          "Master growth math (CAC, LTV, conversion lift, payback) and compare B2B outbound vs. PLG vs. consumer retention loops.",
        recommendedSkills: [
          "AARRR Funnel Mapping",
          "Sharp Persuasive Copywriting",
          "Basic Analytics & Sheets",
          "ICP Definition",
        ],
        practicalProjects: [
          {
            title: "Growth Loop Breakdown",
            deliverable:
              "Diagram the primary acquisition and retention loop of two breakout startups (e.g., Notion, Linear, or Razorpay).",
          },
        ],
      },
      {
        level: "Intermediate",
        timeframe: "Weeks 5 – 10",
        headline: "Hands-On Analytics & GTM Tooling",
        objective:
          "Get fluent in modern growth stacks—event analytics, outbound enrichment, and structured experimentation.",
        recommendedSkills: [
          "PostHog / Mixpanel Funnels",
          "SQL for Cohort Analysis",
          "Outbound Sequencing & CRM",
          "Landing Page CRO",
        ],
        practicalProjects: [
          {
            title: "GTM Sprint Portfolio Piece",
            deliverable:
              "Deliver a complete outbound + landing-page teardown for a target Seed/Series A startup.",
          },
        ],
      },
      {
        level: "Advanced",
        timeframe: "Weeks 11 – 16",
        headline: "Ship Live Experiments & Ace GTM Interviews",
        objective:
          "Bring measurable real-world experiment metrics into interviews and master full-funnel growth case studies.",
        recommendedSkills: [
          "Multi-Channel Attribution",
          "Pricing & Packaging Tests",
          "ICE Experiment Prioritization",
          "Live GTM Case Execution",
        ],
        practicalProjects: [
          {
            title: "90-Day GTM Growth Plan",
            deliverable:
              "Build a quantified 90-day acquisition and activation roadmap for your #1 target startup before your final interview.",
          },
        ],
      },
    ],
  },
  {
    id: "cp-strategy-operations",
    slug: "strategy-operations",
    title: "Strategy & Operations",
    category: "Strategy & Operations",
    shortTag: "Scale Architecture",
    focusGroup: "Systems & Narrative",
    tagline:
      "Turn high-growth chaos into repeatable operating engines, sharp unit economics, and scalable playbooks.",
    shortDescription:
      "Build the operational backbone behind high-growth teams—solving supply-demand mechanics, pricing models, and expansion playbooks.",
    ownershipScope: "Org Cadence & Business Operations",
    typicalStage: "Series A to Pre-IPO",
    accent: "electric",
    whatIsThisRole: [
      "Strategy & Operations (often called BizOps or S&O) is the internal problem-solving engine of a scaling startup. While founders set the destination, Strategy & Ops builds the economic models, operational systems, and execution rhythms that make scale possible without breaking quality or margins.",
      "It blends the analytical rigor of management consulting with real ownership—because you don't hand over a slide deck and walk away; you stay to implement the system and own the KPI.",
    ],
    whatTheyActuallyDo: [
      "S&O professionals diagnose why contribution margins vary across cities, design new market launch playbooks, optimize supply-demand matching, build pricing tiers, and run quarterly planning cadences.",
      "You partner closely with Finance, Product, Supply/Ops, and Sales leadership—translating raw operational data into clear decisions and scalable SOPs.",
    ],
    dayToDayResponsibilities: [
      {
        cadence: "Daily",
        task: "Monitor operational SLAs & exception queues",
        detail:
          "Spot bottlenecks in fulfillment, onboarding velocity, utilization, or service quality before they compound.",
      },
      {
        cadence: "Weekly",
        task: "Build decision dashboards & root-cause deep dives",
        detail:
          "Run SQL and spreadsheet analyses explaining variance in unit economics, conversion efficiency, or regional performance.",
      },
      {
        cadence: "Monthly",
        task: "Design & roll out operational SOPs",
        detail:
          "Codify what works in one market or team into repeatable workflows that scale cleanly across regions.",
      },
      {
        cadence: "Quarterly",
        task: "Strategic planning & expansion modeling",
        detail:
          "Lead capacity models, headcount forecasts, pricing updates, and new city or vertical launch business cases.",
      },
    ],
    skillsRequired: {
      core: [
        "Structured Root-Cause Analysis",
        "Financial & Unit Economics Modeling",
        "SQL & Data Storytelling",
        "Process & Systems Design",
        "Stakeholder Alignment",
      ],
      differentiators: [
        "Python / Automated Reporting",
        "Marketplace Supply-Demand Dynamics",
        "Pricing & Margin Optimization",
        "On-Ground Operational Empathy",
      ],
    },
    toolsCommonlyUsed: [
      { name: "SQL (BigQuery / Postgres)", purpose: "Querying granular transaction and operational datasets" },
      { name: "Excel / Google Sheets", purpose: "Scenario modeling, P&Ls, and expansion calculators" },
      { name: "Looker / Power BI / Metabase", purpose: "Live operational KPI and SLA visibility" },
      { name: "Notion / Confluence", purpose: "Playbooks, SOP libraries, and quarterly planning docs" },
      { name: "Linear / Asana", purpose: "Cross-team operational rollout tracking" },
      { name: "Miro / Whimsical", purpose: "Process mapping and workflow architecture" },
    ],
    industriesAndCompanies: [
      {
        sector: "Logistics, Mobility & Quick Commerce",
        stageContext: "Series A to Pre-IPO",
        whyTheyHire:
          "Every 1% gain in fleet utilization, hub SLA, or route density directly transforms company profitability.",
      },
      {
        sector: "Marketplaces & Fintech",
        stageContext: "Series A to Series D",
        whyTheyHire:
          "Need BizOps analysts to balance supply-demand liquidity, merchant onboarding speed, and risk operations.",
      },
      {
        sector: "Scaling B2B SaaS (RevOps / BizOps)",
        stageContext: "Series B+",
        whyTheyHire:
          "Need structured operators to run territory planning, quota models, forecasting, and GTM efficiency metrics.",
      },
    ],
    howToEnter: [
      {
        step: "01",
        title: "Build Undeniable Spreadsheet & SQL Fluency",
        guidance:
          "Be able to clean messy datasets, build dynamic 3-scenario unit economics models, and write clean SQL joins/window functions comfortably.",
      },
      {
        step: "02",
        title: "Practice Real Operational Bottleneck Cases",
        guidance:
          "Move beyond generic consulting frameworks—practice diagnosing real startup problems like delivery delays, onboarding backlogs, or margin leakage.",
      },
      {
        step: "03",
        title: "Showcase End-to-End Operational Ownership",
        guidance:
          "Highlight any project where you improved throughput, cut costs, or designed a repeatable workflow—even in campus fests, student funds, or internships.",
      },
    ],
    relevantProjects: [
      {
        title: "City Expansion Unit Economics Model",
        difficulty: "Starter",
        description:
          "Model the launch P&L for an EV fleet or quick-commerce dark store entering a Tier-2 Indian city, with break-even sensitivity analysis.",
        deliverable: "Dynamic Google Sheet + 1-page executive summary.",
      },
      {
        title: "SQL Operational Bottleneck Diagnostic",
        difficulty: "Intermediate",
        description:
          "Analyze a public e-commerce/logistics dataset using SQL to identify top drivers of late deliveries and quantify SLA recovery impact.",
        deliverable: "GitHub/Notion SQL notebook + visual dashboard.",
      },
      {
        title: "Scalable Process Redesign Blueprint",
        difficulty: "High-Signal",
        description:
          "Map a broken real-world onboarding or service workflow, design the automated future-state SOP, and measure turnaround reduction.",
        deliverable: "Process flowchart + quantified impact brief.",
      },
    ],
    interviewPrepTips: [
      {
        area: "Data Case Tests",
        tip: "Many S&O interviews include a 60-minute spreadsheet/SQL exercise. Prioritize clean assumptions, clear summary tabs, and actionable business takeaways over flashy charts.",
      },
      {
        area: "MECE Operational Diagnostics",
        tip: "When asked 'Why did fulfillment costs jump 14%?', break cost into Volume × Cost-per-Unit components systematically before proposing fixes.",
      },
      {
        area: "Execution Realism",
        tip: "Always discuss how you will get ground teams or cross-functional leads to actually adopt the new process—strategy fails without adoption.",
      },
    ],
    roadmap: [
      {
        level: "Beginner",
        timeframe: "Weeks 1 – 4",
        headline: "Analytical & Unit Economics Foundations",
        objective:
          "Build rock-solid spreadsheet modeling and learn how operational levers drive gross margin and payback.",
        recommendedSkills: [
          "Advanced Spreadsheets",
          "Contribution Margin Math",
          "Process Flow Mapping",
          "Root-Cause Trees",
        ],
        practicalProjects: [
          {
            title: "Marketplace Unit Economics Sheet",
            deliverable:
              "Build a clean per-order economics calculator for a food delivery or mobility startup with sensitivity toggles.",
          },
        ],
      },
      {
        level: "Intermediate",
        timeframe: "Weeks 5 – 10",
        headline: "SQL, Dashboards & SOP Architecture",
        objective:
          "Turn raw multi-table data into live dashboards and clear operational playbooks.",
        recommendedSkills: [
          "SQL Joins & Aggregations",
          "KPI Dashboard Design",
          "SOP Documentation",
          "Capacity & Forecasting Models",
        ],
        practicalProjects: [
          {
            title: "Live Operations Dashboard",
            deliverable:
              "Build a clean Metabase/Looker Studio dashboard tracking SLA adherence, utilization, and regional variance.",
          },
        ],
      },
      {
        level: "Advanced",
        timeframe: "Weeks 11 – 16",
        headline: "Master BizOps Cases & Cross-Team Execution",
        objective:
          "Practice timed BizOps data tests and build executive-grade expansion recommendations.",
        recommendedSkills: [
          "Timed Spreadsheet Cases",
          "Executive Slide Storytelling",
          "Change Management & Rollout",
          "RevOps / BizOps Metrics",
        ],
        practicalProjects: [
          {
            title: "End-to-End Market Launch Playbook",
            deliverable:
              "Author a complete 5-page launch playbook covering supply sourcing, pricing, staffing, and week-1 KPIs.",
          },
        ],
      },
    ],
  },
  {
    id: "cp-business-development",
    slug: "business-development",
    title: "Business Development",
    category: "Business Development",
    shortTag: "Partnerships & Revenue",
    focusGroup: "Revenue & Distribution",
    tagline:
      "Unlock strategic distribution alliances, close foundational deals, and accelerate commercial expansion.",
    shortDescription:
      "Unlock new markets, forge strategic distribution alliances, and drive high-conviction commercial deals with key ecosystem players.",
    ownershipScope: "Partnerships & Enterprise Expansion",
    typicalStage: "Seed to Series C",
    accent: "cyan",
    whatIsThisRole: [
      "Business Development (BD) in modern startups is far more strategic than cold-calling scripts. BD operators uncover high-leverage distribution partnerships, structure B2B pilot deals, open new verticals, and directly fuel top-line revenue.",
      "If you energize rooms, listen sharply to customer pain, enjoy commercial negotiation, and want direct accountability for revenue growth, Business Development is one of the fastest paths to commercial leadership.",
    ],
    whatTheyActuallyDo: [
      "You identify strategic ecosystem partners—such as API integration partners, enterprise buyers, channel distributors, or co-marketing alliances—run consultative discovery calls, craft tailored ROI proposals, and shepherd deals from first intro to signed agreement and live activation.",
      "At early stages, BD also serves as the company's sharpest market radar, feeding real buyer objections straight back to Founders and Product.",
    ],
    dayToDayResponsibilities: [
      {
        cadence: "Daily",
        task: "Prospecting, discovery calls & deal progression",
        detail:
          "Research target accounts, run structured discovery conversations, and drive next steps across active commercial opportunities.",
      },
      {
        cadence: "Weekly",
        task: "Proposal crafting & pipeline reviews",
        detail:
          "Build custom pilot structures, commercial pricing proposals, and review stage-by-stage pipeline conversion with leadership.",
      },
      {
        cadence: "Bi-weekly",
        task: "Partner activation & relationship expansion",
        detail:
          "Work with onboarding and solutions teams so newly signed partners launch smoothly and expand volume.",
      },
      {
        cadence: "Monthly",
        task: "Market feedback synthesis",
        detail:
          "Document recurring buyer objections, competitive pricing intel, and new vertical opportunities for Product and GTM.",
      },
    ],
    skillsRequired: {
      core: [
        "Consultative Discovery & Listening",
        "Account Mapping & Prospecting",
        "Deal Structuring & Negotiation",
        "Executive Pitching & Deck Craft",
        "CRM & Pipeline Discipline",
      ],
      differentiators: [
        "API / Technical Commercial Literacy",
        "ROI & Business-Case Modeling",
        "Multi-Stakeholder Enterprise Navigation",
        "Channel Partner Enablement",
      ],
    },
    toolsCommonlyUsed: [
      { name: "HubSpot / Salesforce", purpose: "Pipeline stages, forecasting, and account notes" },
      { name: "LinkedIn Sales Navigator", purpose: "Decision-maker mapping and warm intro paths" },
      { name: "Apollo / Clay", purpose: "Contact enrichment and buying-trigger signals" },
      { name: "DocSend / Pitch / Gamma", purpose: "Trackable commercial proposals and pilot decks" },
      { name: "Gong / Grain", purpose: "Call review and objection-handling refinement" },
      { name: "Slack Connect", purpose: "High-speed collaboration with active pilot partners" },
    ],
    industriesAndCompanies: [
      {
        sector: "Fintech & Embedded Finance",
        stageContext: "Seed to Series C",
        whyTheyHire:
          "Distribution happens through banks, ERPs, platforms, and enterprise merchant networks—making BD mission-critical.",
      },
      {
        sector: "B2B SaaS & Enterprise AI",
        stageContext: "Seed to Series B",
        whyTheyHire:
          "Founders need commercial builders who can convert early enterprise interest into structured paid pilots and annual contracts.",
      },
      {
        sector: "Healthtech, Supply Chain & Marketplaces",
        stageContext: "Seed to Series B",
        whyTheyHire:
          "Scaling supply or institutional partnerships (clinics, manufacturers, distributors) requires high-trust relationship builders.",
      },
    ],
    howToEnter: [
      {
        step: "01",
        title: "Treat Your Job Search Like a BD Pipeline",
        guidance:
          "Nothing proves BD ability faster than running a disciplined, personalized outreach sequence to founders and VPs of Sales—and following up thoughtfully.",
      },
      {
        step: "02",
        title: "Master Consultative Discovery Over Hard Pitching",
        guidance:
          "Top commercial operators spend 65% of a call asking sharp questions about the buyer's workflow, urgency, and cost of inaction.",
      },
      {
        step: "03",
        title: "Showcase Tangible Commercial Wins",
        guidance:
          "Campus sponsorship deals, early sales internships, B2B freelancing, or partnership tie-ups you closed yourself are huge credibility signals.",
      },
    ],
    relevantProjects: [
      {
        title: "Strategic Partnership Proposal Deck",
        difficulty: "Starter",
        description:
          "Identify a win-win partnership between two Indian startups (e.g., an embedded finance API and a vertical SaaS ERP) and craft a 6-slide pitch deck.",
        deliverable: "Partner pitch deck + mutual value model.",
      },
      {
        title: "Target Account Mapping & Outreach Playbook",
        difficulty: "Intermediate",
        description:
          "Map 30 target enterprise accounts for a B2B startup, identify decision-makers, and draft tailored discovery questions.",
        deliverable: "CRM-ready account sheet + discovery call script.",
      },
      {
        title: "Real Sponsorship or Pilot Deal Sprint",
        difficulty: "High-Signal",
        description:
          "Close 3+ real commercial partnerships, sponsorships, or paid pilot customers for a campus initiative or early startup.",
        deliverable: "Deal log detailing outreach volume, objections, and conversion rate.",
      },
    ],
    interviewPrepTips: [
      {
        area: "Mock Discovery & Pitch Roleplay",
        tip: "Never launch straight into features during a mock sales call. Diagnose the prospect's pain, quantify the impact, confirm stakeholders, and tie your pitch strictly to their stated problem.",
      },
      {
        area: "Objection Handling",
        tip: "Practice calm, curious responses to 'We don't have budget', 'We built this in-house', and 'Reach out next quarter'. Validate first, then probe the underlying priority.",
      },
      {
        area: "Pipeline Math Clarity",
        tip: "Know how to back-calculate activity: target revenue → required closed deals → qualified demos → outbound volume.",
      },
    ],
    roadmap: [
      {
        level: "Beginner",
        timeframe: "Weeks 1 – 4",
        headline: "Commercial Foundations & Buyer Psychology",
        objective:
          "Learn consultative discovery frameworks (MEDDIC / SPIN basics), pipeline math, and crisp outreach writing.",
        recommendedSkills: [
          "Discovery Questioning",
          "Cold Email & LinkedIn Writing",
          "Pipeline Math",
          "Basic Proposal Decks",
        ],
        practicalProjects: [
          {
            title: "Deconstruct a B2B Value Prop",
            deliverable:
              "Rewrite a B2B startup's cold pitch for 3 distinct buyer personas (CEO, Ops Head, Finance Lead).",
          },
        ],
      },
      {
        level: "Intermediate",
        timeframe: "Weeks 5 – 10",
        headline: "Account Mapping, ROI Models & Partner Strategy",
        objective:
          "Move from simple outreach to full deal structuring, ROI quantification, and partnership architecture.",
        recommendedSkills: [
          "Account Research & Enrichment",
          "ROI / Payback Calculators",
          "Objection Handling",
          "CRM Pipeline Hygiene",
        ],
        practicalProjects: [
          {
            title: "Partner Co-Distribution Pitch",
            deliverable:
              "Create a 6-slide partnership proposal + 1-page commercial pilot term outline for a real startup.",
          },
        ],
      },
      {
        level: "Advanced",
        timeframe: "Weeks 11 – 16",
        headline: "Mock Roleplays & Live Commercial Conversion",
        objective:
          "Sharpen live negotiation poise and run a high-signal outreach pipeline directly to hiring founders.",
        recommendedSkills: [
          "Live Discovery Roleplays",
          "Commercial Negotiation",
          "Multi-Threading Accounts",
          "Executive Follow-Up Craft",
        ],
        practicalProjects: [
          {
            title: "Live 20-Account Founder Outreach Sprint",
            deliverable:
              "Track your own outreach to 20 hiring startups with custom value hooks and iterate based on reply rates.",
          },
        ],
      },
    ],
  },
  {
    id: "cp-product-marketing",
    slug: "product-marketing",
    title: "Product Marketing",
    category: "Product Marketing",
    shortTag: "Positioning & Narrative",
    focusGroup: "Systems & Narrative",
    tagline:
      "Shape how markets understand a product—bridging deep customer insight, sharp positioning, and category-defining launches.",
    shortDescription:
      "Translate deep product capabilities into sharp market positioning, launch campaigns, and customer stories that win categories.",
    ownershipScope: "Messaging, Launches & Sales Enablement",
    typicalStage: "Seed to Series C",
    accent: "electric",
    whatIsThisRole: [
      "Product Marketing Managers (PMMs) are the strategic voice of the customer inside a startup and the crispest translator of product value to the outside world. A brilliant product still loses if buyers can't immediately grasp why it matters and how it beats alternatives.",
      "PMM sits right at the nexus of Product, Sales, and Marketing—making it ideal for builders who combine analytical customer empathy with exceptional storytelling and launch execution.",
    ],
    whatTheyActuallyDo: [
      "PMMs run customer interviews, craft category positioning and messaging hierarchies, write homepage and product-page narratives, orchestrate high-impact feature launches, build competitive battlecards for sales teams, and track post-launch adoption.",
      "Think of companies like Stripe, Linear, or Notion—the clarity, taste, and conviction of how their products are explained is world-class Product Marketing in action.",
    ],
    dayToDayResponsibilities: [
      {
        cadence: "Daily",
        task: "Customer voice & messaging refinement",
        detail:
          "Listen to sales calls, interview power users, and sharpen how features map to concrete customer outcomes.",
      },
      {
        cadence: "Weekly",
        task: "Sales enablement & competitive intelligence",
        detail:
          "Equip sales and founder teams with crisp one-pagers, demo scripts, objection guides, and competitor battlecards.",
      },
      {
        cadence: "Launch Cycles",
        task: "Orchestrate product & feature launches",
        detail:
          "Align release blogs, web pages, demo videos, social threads, press notes, and customer emails into one cohesive launch moment.",
      },
      {
        cadence: "Quarterly",
        task: "Positioning, packaging & pricing reviews",
        detail:
          "Evaluate tier differentiation, win/loss reasons, and category narrative evolution as the product expands.",
      },
    ],
    skillsRequired: {
      core: [
        "Positioning & Messaging Architecture",
        "Qualitative Customer Research",
        "Sharp Conversion Copywriting",
        "Cross-Functional Launch Orchestration",
        "Competitive Differentiation",
      ],
      differentiators: [
        "Interactive Demo & Visual Taste",
        "Pricing & Packaging Strategy",
        "Technical Product Fluency (AI / DevTools)",
        "Win/Loss Revenue Analytics",
      ],
    },
    toolsCommonlyUsed: [
      { name: "Figma", purpose: "Collaborating on web narratives, visuals, and launch assets" },
      { name: "Notion", purpose: "Messaging frameworks, launch checklists, and research hubs" },
      { name: "Gong / Grain", purpose: "Mining exact buyer language from real customer calls" },
      { name: "Arcade / Loom / Screen Studio", purpose: "Interactive product walkthroughs and launch demos" },
      { name: "Webflow / Framer", purpose: "Shipping crisp landing pages and comparison pages" },
      { name: "Mixpanel / HubSpot", purpose: "Measuring feature adoption and page conversion lift" },
    ],
    industriesAndCompanies: [
      {
        sector: "Developer Tools & AI Platforms",
        stageContext: "Seed to Series C",
        whyTheyHire:
          "Deep technical products need sharp PMMs who can explain complex capabilities with clarity, credibility, and zero fluff.",
      },
      {
        sector: "B2B SaaS & Productivity Software",
        stageContext: "Seed to Pre-IPO",
        whyTheyHire:
          "Crowded software categories are won through razor-sharp positioning, comparison pages, and standout launches.",
      },
      {
        sector: "Fintech & Consumer Platforms",
        stageContext: "Series A to Series C",
        whyTheyHire:
          "Multi-product expansion requires coherent tier packaging, trust-building narratives, and cross-sell campaigns.",
      },
    ],
    howToEnter: [
      {
        step: "01",
        title: "Build a Visible Writing & Positioning Portfolio",
        guidance:
          "PMM is a craft you show, not just claim. Rewrite confusing startup homepages, publish positioning teardowns, and craft crisp launch threads.",
      },
      {
        step: "02",
        title: "Study Great Positioning Frameworks",
        guidance:
          "Internalize April Dunford's positioning methodology: Competitive Alternatives → Unique Capabilities → Differentiated Value → Best-Fit Customers → Market Category.",
      },
      {
        step: "03",
        title: "Talk to Real Users Before Writing a Word",
        guidance:
          "Even for portfolio projects, interview 5 real users in that category. Grounding copy in authentic buyer language immediately separates you from generic marketers.",
      },
    ],
    relevantProjects: [
      {
        title: "Homepage & Positioning Rewrite",
        difficulty: "Starter",
        description:
          "Pick an early-stage B2B startup with vague messaging and create a before/after homepage wireframe + positioning canvas.",
        deliverable: "Figma/Notion side-by-side rewrite with rationale.",
      },
      {
        title: "Full Feature Launch GTM Kit",
        difficulty: "Intermediate",
        description:
          "Create a complete launch package for a real product release: positioning brief, launch blog, 60-second demo script, and 3 social assets.",
        deliverable: "Cohesive Notion launch hub.",
      },
      {
        title: "Competitive Battlecard & Win/Loss Study",
        difficulty: "High-Signal",
        description:
          "Compare 3 competing SaaS tools via hands-on testing and G2/Reddit user sentiment, producing a crisp sales battlecard.",
        deliverable: "2-page sales-ready battlecard + customer insight matrix.",
      },
    ],
    interviewPrepTips: [
      {
        area: "Positioning Critique",
        tip: "Expect 'Pick a product you love and explain how it is positioned—and where its messaging could be sharper.' Focus on target ICP, competitive alternative, and concrete value proof.",
      },
      {
        area: "Launch Scoping",
        tip: "Always tier launches (Tier 1 flagship vs. Tier 3 minor update) and tie launch tactics to clear adoption or pipeline goals.",
      },
      {
        area: "Avoid Buzzword Soup",
        tip: "Replace empty phrases like 'AI-powered seamless synergy' with specific, concrete language buyers actually use.",
      },
    ],
    roadmap: [
      {
        level: "Beginner",
        timeframe: "Weeks 1 – 4",
        headline: "Positioning Fundamentals & Buyer Empathy",
        objective:
          "Master positioning frameworks and learn how to dissect strong vs. weak SaaS narratives.",
        recommendedSkills: [
          "Positioning Frameworks",
          "Value Proposition Copywriting",
          "Customer Interview Design",
          "Competitive Teardowns",
        ],
        practicalProjects: [
          {
            title: "3 SaaS Homepage Critiques",
            deliverable:
              "Annotate hero headlines, proof points, and CTA clarity across three high-growth startup websites.",
          },
        ],
      },
      {
        level: "Intermediate",
        timeframe: "Weeks 5 – 10",
        headline: "Launch Execution & Sales Enablement",
        objective:
          "Produce realistic launch kits, demo scripts, and competitive battlecards.",
        recommendedSkills: [
          "Launch Tiering & Briefs",
          "Product Demo Storytelling",
          "Sales Battlecards",
          "Pricing Page Architecture",
        ],
        practicalProjects: [
          {
            title: "End-to-End Launch Kit",
            deliverable:
              "Build a complete launch brief, blog post, email sequence, and 60s demo video for an existing startup feature.",
          },
        ],
      },
      {
        level: "Advanced",
        timeframe: "Weeks 11 – 16",
        headline: "Portfolio Polish & PMM Case Mastery",
        objective:
          "Publish a clean Notion/Framer PMM portfolio and practice live positioning & GTM launch cases.",
        recommendedSkills: [
          "Category Creation Strategy",
          "Win/Loss Insight Synthesis",
          "Feature Adoption Metrics",
          "Live Messaging Critiques",
        ],
        practicalProjects: [
          {
            title: "Bespoke Positioning Audit for Target Startup",
            deliverable:
              "Deliver a custom 1-page messaging & competitive positioning audit directly to a startup's Head of Marketing or Founder.",
          },
        ],
      },
    ],
  },
  {
    id: "cp-chief-of-staff",
    slug: "chief-of-staff",
    title: "Chief of Staff",
    category: "Chief of Staff",
    shortTag: "Executive Force Multiplier",
    focusGroup: "Executive & Generalist",
    tagline:
      "Serve as the strategic and operational right hand to a founder—driving alignment, decision clarity, and company momentum.",
    shortDescription:
      "Act as the operational right hand to a founder or executive—driving strategic alignment, board prep, and company-wide priorities.",
    ownershipScope: "Leadership Alignment & Strategic Initiatives",
    typicalStage: "Series A to Series C+",
    accent: "cyan",
    whatIsThisRole: [
      "The Chief of Staff (CoS) is an executive-level force multiplier who partners directly with a startup's CEO or Co-Founders once the organization grows past 30–50 people. While Founder's Office associates often focus on 0→1 execution sprints, a Chief of Staff also orchestrates leadership alignment, board governance, and cross-company strategic cadence.",
      "Many startup Chiefs of Staff use this 18–24 month tour of duty as a springboard into VP/GM leadership roles—or go on to found venture-backed companies of their own.",
    ],
    whatTheyActuallyDo: [
      "You ensure the CEO's attention stays locked on the 3–4 decisions that genuinely determine the company's trajectory. You structure leadership offsites, synthesize quarterly board decks, drive OKR accountability across VP leaders, spot organizational cracks early, and temporarily step in to incubate new business lines or lead critical searches.",
      "Trust, discretion, executive presence, and crisp written synthesis are the bedrock of the role.",
    ],
    dayToDayResponsibilities: [
      {
        cadence: "Daily",
        task: "Executive triage & decision prep",
        detail:
          "Ensure every high-stakes CEO meeting has crisp pre-reads, clear decision options, and tracked follow-through.",
      },
      {
        cadence: "Weekly",
        task: "Leadership team cadence & cross-functional alignment",
        detail:
          "Run senior leadership sync agendas, surface unresolved cross-team dependencies, and drive accountability on top priorities.",
      },
      {
        cadence: "Monthly",
        task: "Strategic initiatives & special business incubation",
        detail:
          "Lead high-stakes projects—such as M&A diligence, new geography scoping, pricing overhaul, or senior executive hiring.",
      },
      {
        cadence: "Quarterly",
        task: "Board preparation & company OKRs",
        detail:
          "Partner with Finance and functional leads to craft the board narrative, review OKR attainment, and set next-quarter priorities.",
      },
    ],
    skillsRequired: {
      core: [
        "Executive Synthesis & Communication",
        "Org Alignment & Influence Without Authority",
        "Board, Fundraising & OKR Cadence",
        "Strategic & Financial Fluency",
        "High Discretion & Judgment",
      ],
      differentiators: [
        "Prior 0→1 Startup or Consulting Experience",
        "Executive Hiring & Talent Assessment",
        "M&A / Investor Diligence Rigor",
        "Internal Comms & Culture Architecture",
      ],
    },
    toolsCommonlyUsed: [
      { name: "Notion / Coda", purpose: "Company operating system, OKRs, and executive pre-reads" },
      { name: "Excel / Causal", purpose: "Board financial models, scenario plans, and headcount budgets" },
      { name: "Pitch / Google Slides", purpose: "Board decks, fundraising narratives, and all-hands updates" },
      { name: "Linear / Asana", purpose: "Tracking cross-functional strategic company bets" },
      { name: "Carta / DocSend", purpose: "Cap table awareness and investor data room management" },
      { name: "Slack & Loom", purpose: "High-leverage async executive alignment" },
    ],
    industriesAndCompanies: [
      {
        sector: "Series A – Series C High-Growth SaaS & AI",
        stageContext: "40–300 people",
        whyTheyHire:
          "Rapid team expansion creates coordination drag—a strong CoS keeps execution fast and leadership aligned.",
      },
      {
        sector: "Fintech, Commerce & Consumer Platforms",
        stageContext: "Series A to Pre-IPO",
        whyTheyHire:
          "Multi-product, multi-city complexity demands an executive right hand to manage board cadence and new vertical incubation.",
      },
      {
        sector: "Venture Studios & Multi-Business Founders",
        stageContext: "Seed to Growth",
        whyTheyHire:
          "Founders scaling multiple initiatives rely on a CoS to hold operational standards and incubate new bets.",
      },
    ],
    howToEnter: [
      {
        step: "01",
        title: "Earn Early-Stage Operating Scars First",
        guidance:
          "For students/freshers, the clearest bridge into Chief of Staff is starting in a Seed-stage Founder's Office, BizOps, or high-ownership GTM role for 12–18 months.",
      },
      {
        step: "02",
        title: "Build Reputation for Calm, High-Trust Execution",
        guidance:
          "Founders choose Chiefs of Staff based on extreme trust. Demonstrate reliability, low ego, crisp writing, and the ability to influence peers without formal authority.",
      },
      {
        step: "03",
        title: "Master Executive Artifacts",
        guidance:
          "Learn what great board decks, quarterly OKR trees, and 6-page decision memos look like so you can add immediate strategic leverage.",
      },
    ],
    relevantProjects: [
      {
        title: "Mock Series B Board Deck & Narrative",
        difficulty: "Intermediate",
        description:
          "Build a clean 12-slide quarterly board deck for a fictionalized SaaS startup covering ARR waterfall, retention cohorts, risks, and top 3 board asks.",
        deliverable: "Board deck PDF + CEO cover memo.",
      },
      {
        title: "Company Operating Cadence & OKR System",
        difficulty: "Intermediate",
        description:
          "Design a complete Notion operating system for a 60-person startup: weekly leadership review template, quarterly OKR tracker, and decision log.",
        deliverable: "Shareable Notion workspace template.",
      },
      {
        title: "Cross-Functional Turnaround Case Study",
        difficulty: "High-Signal",
        description:
          "Document a real cross-team project you led (work or large student org) where competing stakeholders aligned around a clear metric.",
        deliverable: "Structured 2-page leadership reflection.",
      },
    ],
    interviewPrepTips: [
      {
        area: "Influence Without Authority",
        tip: "Expect questions on pushing back against a senior VP or aligning two conflicting department heads. Emphasize shared company metrics, active listening, and transparent trade-offs.",
      },
      {
        area: "Board & Strategic Framing",
        tip: "Practice summarizing complex multi-department updates into 3 bullets: What's on track, What's at risk, and What decision is needed today.",
      },
      {
        area: "Role Scoping Clarity",
        tip: "Always ask the founder in interviews: 'What does success look like for this CoS role 12 months from now—and what's the natural next step after 24 months?'",
      },
    ],
    roadmap: [
      {
        level: "Beginner",
        timeframe: "Months 1 – 3",
        headline: "Master Operating Foundations via Founder's Office / BizOps",
        objective:
          "Understand core startup finance, cross-functional mechanics, and structured decision memos.",
        recommendedSkills: [
          "Executive Memo Craft",
          "P&L & SaaS Metrics Literacy",
          "Project Coordination",
          "Active Listening & Synthesis",
        ],
        practicalProjects: [
          {
            title: "Decision Memo Library",
            deliverable:
              "Write 3 crisp 2-page decision memos (e.g., Build vs. Buy, Pricing Change, New Market Entry) using clear options and trade-offs.",
          },
        ],
      },
      {
        level: "Intermediate",
        timeframe: "Months 4 – 9",
        headline: "Own Cross-Functional Cadence & Strategic Projects",
        objective:
          "Build hands-on experience running OKRs, cross-team launches, and executive dashboards.",
        recommendedSkills: [
          "OKR & Cadence Design",
          "Stakeholder Influence",
          "Board Deck Storytelling",
          "Financial Scenario Planning",
        ],
        practicalProjects: [
          {
            title: "Full Startup Operating System",
            deliverable:
              "Build a reusable Notion operating hub + mock Series A/B quarterly board package.",
          },
        ],
      },
      {
        level: "Advanced",
        timeframe: "Months 10 – 18",
        headline: "Step Into Executive Force Multiplication",
        objective:
          "Demonstrate calm judgment, board-level clarity, and readiness to partner directly with Series A–C CEOs.",
        recommendedSkills: [
          "Executive Alignment",
          "Fundraising & Data Room Ops",
          "Zero-to-One Business Incubation",
          "Org Design Thinking",
        ],
        practicalProjects: [
          {
            title: "CEO 90-Day Alignment Blueprint",
            deliverable:
              "Create a tailored 90-day Chief of Staff ramp plan addressing communication rhythms, leadership bottlenecks, and board prep.",
          },
        ],
      },
    ],
  },
];

export function getAllCareerPaths(): CareerPathDetail[] {
  return CAREER_PATHS_DATA;
}

export function getCareerPathBySlug(
  slug: string
): CareerPathDetail | undefined {
  return CAREER_PATHS_DATA.find((path) => path.slug === slug);
}
