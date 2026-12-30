import type { MentorProfile } from "@/types/mentor";

/**
 * Demonstration mentor profiles only.
 * STRICT CREDIBILITY POLICY:
 * - No real human identities, fake credentials, or unconfirmed session promises.
 * - Every profile below is clearly flagged `isDemo: true` and labelled as a
 *   Demonstration Profile until real startup operators complete onboarding.
 * - Structured cleanly so real mentor profiles from an admin dashboard can
 *   replace this array with zero frontend component edits.
 */
export const DEMO_MENTORS_DATA: MentorProfile[] = [
  {
    id: "mentor-demo-01",
    slug: "demo-chief-of-staff-b2b-saas",
    isDemo: true,
    fullName: "Aarav K. (Demo Profile)",
    initials: "AK",
    avatarBg: "#0F172A",
    avatarAccent: "#22D3EE",
    designation: "Chief of Staff (Illustrative Archetype)",
    company: "Series B B2B SaaS · Demo Profile",
    industry: "B2B SaaS",
    careerCategory: "Chief of Staff",
    yearsOfExperience: 6,
    experienceBucket: "4–7 years",
    location: "Bangalore, India",
    shortBio:
      "Demonstration operator archetype showcasing guidance on Founder's Office to Chief of Staff transitions, executive communication, and board-level synthesis.",
    background: [
      "This demonstration profile illustrates the background of a mid-career startup operator who transitioned from an early Founder's Office mandate into a Series B Chief of Staff role.",
      "Once real mentors are onboarded onto FounderRoles.in, verified operator bios, career milestones, and confirmed session windows will populate this profile layout.",
    ],
    expertise: [
      "Chief of Staff",
      "0→1 Execution",
      "Strategy & Operations",
      "Interview & Case Prep",
    ],
    mentorshipTopics: [
      "Breaking into Founder's Office & Chief of Staff roles",
      "Structuring crisp executive memos & case submissions",
      "Evaluating startup stage, runway, and founder fit",
      "Transitioning from campus or consulting into high-agency teams",
    ],
    linkedinUrl: "https://www.linkedin.com",
    availabilityStatus: "Demo Profile · Onboarding Soon",
    availabilityNote:
      "Demonstration profile — real mentorship sessions are not yet open for booking. Submit a Mentorship Request to join the early-access review queue.",
    preferredFormats: [
      "1:1 Career Guidance",
      "Proof-of-Work / Memo Review",
      "Case & Interview Prep",
    ],
  },
  {
    id: "mentor-demo-02",
    slug: "demo-head-of-growth-fintech",
    isDemo: true,
    fullName: "Meera R. (Demo Profile)",
    initials: "MR",
    avatarBg: "#1E293B",
    avatarAccent: "#22D3EE",
    designation: "Head of Growth & GTM (Illustrative Archetype)",
    company: "Series A Fintech · Demo Profile",
    industry: "Fintech",
    careerCategory: "Growth & GTM",
    yearsOfExperience: 5,
    experienceBucket: "4–7 years",
    location: "Mumbai / Remote",
    shortBio:
      "Demonstration operator archetype covering 0→1 acquisition experiments, B2B outbound GTM systems, and building high-signal growth portfolios.",
    background: [
      "This demonstration profile illustrates how Growth & GTM leaders mentor students and early-career builders on funnel thinking, outbound architecture, and measurable proof of work.",
      "Real mentor identities and confirmed availability will replace demonstration profiles once our operator onboarding cohort goes live.",
    ],
    expertise: [
      "Growth & GTM",
      "Proof-of-Work Portfolios",
      "0→1 Execution",
    ],
    mentorshipTopics: [
      "Building a GTM teardown that gets founder replies",
      "Choosing between B2B outbound, PLG, and consumer growth tracks",
      "Preparing for live growth & funnel diagnostic interviews",
      "Developing analytical fluency with SQL and Mixpanel",
    ],
    linkedinUrl: "https://www.linkedin.com",
    availabilityStatus: "Demo Profile · Onboarding Soon",
    availabilityNote:
      "Demonstration profile — sessions are not pre-confirmed. Submit a request to share your goals with the FounderRoles team.",
    preferredFormats: [
      "Portfolio / GTM Teardown Review",
      "1:1 Career Guidance",
      "Async Written Feedback",
    ],
  },
  {
    id: "mentor-demo-03",
    slug: "demo-founding-pmm-ai-devtools",
    isDemo: true,
    fullName: "Kabir S. (Demo Profile)",
    initials: "KS",
    avatarBg: "#2563EB",
    avatarAccent: "#FFFFFF",
    designation: "Founding Product Marketer (Illustrative Archetype)",
    company: "Seed AI DevTools · Demo Profile",
    industry: "AI & DevTools",
    careerCategory: "Product Marketing",
    yearsOfExperience: 4,
    experienceBucket: "2–4 years",
    location: "Bangalore, India",
    shortBio:
      "Demonstration operator archetype focused on category positioning, technical storytelling, launch orchestration, and breaking into AI startup PMM roles.",
    background: [
      "This demonstration profile shows how a Founding Product Marketer in AI & Developer Tools structures mentorship around narrative craft, positioning exercises, and portfolio reviews.",
      "No real individual or confirmed availability is implied by this demonstration profile.",
    ],
    expertise: [
      "Product Marketing",
      "Proof-of-Work Portfolios",
      "Growth & GTM",
    ],
    mentorshipTopics: [
      "Crafting a Product Marketing portfolio from scratch",
      "Positioning technical & AI products clearly",
      "Preparing for PMM launch & messaging case rounds",
      "Transitioning from content or product into PMM",
    ],
    linkedinUrl: "https://www.linkedin.com",
    availabilityStatus: "Waitlist Only (Demo)",
    availabilityNote:
      "Demonstration profile — mentorship matching will begin only after mentor onboarding and confirmation.",
    preferredFormats: [
      "Portfolio & Messaging Critique",
      "1:1 Career Guidance",
      "Async Written Feedback",
    ],
  },
  {
    id: "mentor-demo-04",
    slug: "demo-strategy-ops-lead-commerce",
    isDemo: true,
    fullName: "Ananya V. (Demo Profile)",
    initials: "AV",
    avatarBg: "#0F172A",
    avatarAccent: "#60A5FA",
    designation: "Lead — Strategy & Operations (Illustrative Archetype)",
    company: "Series B Commerce Tech · Demo Profile",
    industry: "Consumer & Commerce",
    careerCategory: "Strategy & Operations",
    yearsOfExperience: 7,
    experienceBucket: "7+ years",
    location: "Delhi NCR, India",
    shortBio:
      "Demonstration operator archetype focused on BizOps case preparation, unit economics modeling, city expansion playbooks, and scaling operational systems.",
    background: [
      "This demonstration profile illustrates a seasoned Strategy & Operations leader who guides early-career analysts through data-driven decision modeling and operational execution.",
      "Published strictly as a placeholder preview until real operator mentors complete FounderRoles verification and onboarding.",
    ],
    expertise: [
      "Strategy & Operations",
      "Interview & Case Prep",
      "Chief of Staff",
    ],
    mentorshipTopics: [
      "Cracking Strategy & Operations spreadsheet & SQL case tests",
      "Consulting vs. Startup BizOps career trajectories",
      "Unit economics & regional expansion frameworks",
      "Leading cross-functional rollouts early in your career",
    ],
    linkedinUrl: "https://www.linkedin.com",
    availabilityStatus: "Demo Profile · Onboarding Soon",
    availabilityNote:
      "Demonstration profile — no live calendar slots are promised until real mentors confirm participation.",
    preferredFormats: [
      "Case & Interview Prep",
      "1:1 Career Guidance",
    ],
  },
  {
    id: "mentor-demo-05",
    slug: "demo-partnerships-lead-healthtech",
    isDemo: true,
    fullName: "Siddharth D. (Demo Profile)",
    initials: "SD",
    avatarBg: "#1E293B",
    avatarAccent: "#60A5FA",
    designation: "VP — Partnerships & BD (Illustrative Archetype)",
    company: "Series A Healthtech · Demo Profile",
    industry: "Healthtech",
    careerCategory: "Business Development",
    yearsOfExperience: 8,
    experienceBucket: "7+ years",
    location: "Mumbai, India",
    shortBio:
      "Demonstration operator archetype covering enterprise B2B discovery, strategic alliances, commercial negotiation, and building consultative BD careers.",
    background: [
      "This demonstration profile demonstrates how senior commercial leaders can help freshers and early-career BD associates sharpen discovery calls, account mapping, and pilot structuring.",
      "Clearly marked as a demonstration profile; real mentor onboarding is currently in progress.",
    ],
    expertise: [
      "Partnerships & BD",
      "Growth & GTM",
      "Interview & Case Prep",
    ],
    mentorshipTopics: [
      "Preparing for mock sales & discovery roleplay interviews",
      "Structuring strategic B2B partnerships and paid pilots",
      "Running a cold outreach engine to land BD roles",
      "Building long-term commercial leadership paths",
    ],
    linkedinUrl: "https://www.linkedin.com",
    availabilityStatus: "Waitlist Only (Demo)",
    availabilityNote:
      "Demonstration profile — submit a mentorship request to be notified when verified commercial operators join.",
    preferredFormats: [
      "Mock Discovery & Roleplay Prep",
      "1:1 Career Guidance",
    ],
  },
  {
    id: "mentor-demo-06",
    slug: "demo-founders-office-climate-deeptech",
    isDemo: true,
    fullName: "Neha T. (Demo Profile)",
    initials: "NT",
    avatarBg: "#0F172A",
    avatarAccent: "#22D3EE",
    designation: "Founder's Office Lead (Illustrative Archetype)",
    company: "Seed Climate & Deep-Tech · Demo Profile",
    industry: "Climate & Deep-Tech",
    careerCategory: "Founder's Office",
    yearsOfExperience: 3,
    experienceBucket: "2–4 years",
    location: "Pune / Bangalore",
    shortBio:
      "Demonstration operator archetype representing early-career builders who broke into Seed-stage Founder's Office roles straight from college through proof of work.",
    background: [
      "This demonstration profile highlights the peer-operator perspective: someone 2–4 years ahead who recently navigated breaking into a high-ownership Seed startup without a traditional placement offer.",
      "Displayed as a transparent demonstration profile only; no real identity or confirmed session is claimed.",
    ],
    expertise: [
      "0→1 Execution",
      "Proof-of-Work Portfolios",
      "Strategy & Operations",
    ],
    mentorshipTopics: [
      "Breaking into startups directly out of college",
      "Writing concise cold emails that founders actually open",
      "Surviving and thriving in your first 90 days in a Founder's Office",
      "Exploring climate-tech & deep-tech non-engineering roles",
    ],
    linkedinUrl: "https://www.linkedin.com",
    availabilityStatus: "Demo Profile · Onboarding Soon",
    availabilityNote:
      "Demonstration profile — mentorship matching will be confirmed manually by the FounderRoles team once mentors onboard.",
    preferredFormats: [
      "1:1 Career Guidance",
      "Proof-of-Work / Cold Email Review",
      "Async Written Feedback",
    ],
  },
];

export function getAllMentors(): MentorProfile[] {
  return DEMO_MENTORS_DATA;
}

export function getMentorBySlug(slug: string): MentorProfile | undefined {
  return DEMO_MENTORS_DATA.find((m) => m.slug === slug);
}

export function getRelatedMentors(
  current: MentorProfile,
  limit = 3
): MentorProfile[] {
  return DEMO_MENTORS_DATA.filter((m) => m.id !== current.id)
    .sort((a, b) => {
      const aMatch = a.careerCategory === current.careerCategory ? 1 : 0;
      const bMatch = b.careerCategory === current.careerCategory ? 1 : 0;
      return bMatch - aMatch;
    })
    .slice(0, limit);
}
