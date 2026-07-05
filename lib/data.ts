import {
  ListChecks,
  Eye,
  FileText,
  BadgeCheck,
  UserMinus,
  Landmark,
  type LucideIcon,
} from "lucide-react";

export type StatusTag = "Civic Action" | "Records Request" | "Transparency";

export interface ActionKit {
  slug: string;
  title: string;
  icon: LucideIcon;
  short: string;
  description: string;
  helpsWith: string;
  recommendedLetter: string;
  sourceCategory: string;
  topicValue: string; // maps to generator topic
  status: StatusTag;
}

export const ACTION_KITS: ActionKit[] = [
  {
    slug: "clean-voter-rolls",
    title: "Clean Voter Rolls",
    icon: ListChecks,
    short:
      "Ask your local election office about voter-roll maintenance procedures and list-maintenance activity.",
    description:
      "Ask your local election office about voter-roll maintenance procedures, inactive voter records, and list-maintenance activity.",
    helpsWith:
      "Understanding how your jurisdiction maintains its voter list, removes ineligible entries, and documents routine maintenance.",
    recommendedLetter: "Civic inquiry letter to a local election official",
    sourceCategory: "Voter-roll maintenance references",
    topicValue: "Clean voter rolls",
    status: "Civic Action",
  },
  {
    slug: "election-transparency",
    title: "Election Transparency",
    icon: Eye,
    short:
      "Request public information about election procedures, reporting, and transparency documentation.",
    description:
      "Request public information about election procedures, reporting processes, and transparency documentation.",
    helpsWith:
      "Learning how results are reported, how procedures are documented, and where public-facing transparency materials are published.",
    recommendedLetter: "Transparency inquiry to a county or state election office",
    sourceCategory: "State election resources",
    topicValue: "Election transparency",
    status: "Transparency",
  },
  {
    slug: "public-records-requests",
    title: "Public Records Requests",
    icon: FileText,
    short:
      "Generate a clear request for public records from a county, state, or local election office.",
    description:
      "Generate a clear request for public records from a county, state, or local election office.",
    helpsWith:
      "Drafting a well-scoped public-records request that identifies the records, the date range, and a preferred delivery method.",
    recommendedLetter: "Formal public-records request",
    sourceCategory: "Public-records resources",
    topicValue: "Election transparency",
    status: "Records Request",
  },
  {
    slug: "proof-of-citizenship",
    title: "Proof of Citizenship",
    icon: BadgeCheck,
    short:
      "Create a civic letter asking representatives to support stronger verification standards for voter eligibility.",
    description:
      "Create a civic letter asking representatives to support stronger verification standards for voter eligibility.",
    helpsWith:
      "Communicating a respectful policy position to elected representatives about eligibility-verification standards.",
    recommendedLetter: "Civic policy letter to an elected representative",
    sourceCategory: "Federal law references",
    topicValue: "Proof of citizenship",
    status: "Civic Action",
  },
  {
    slug: "inactive-voter-records",
    title: "Inactive Voter Records",
    icon: UserMinus,
    short:
      "Request information related to inactive voter records and maintenance procedures.",
    description:
      "Request information related to inactive voter records and maintenance procedures.",
    helpsWith:
      "Understanding how inactive status is assigned, communicated, and resolved under routine list-maintenance practices.",
    recommendedLetter: "Records inquiry to a local election office",
    sourceCategory: "Voter-roll maintenance references",
    topicValue: "Inactive voter records",
    status: "Records Request",
  },
  {
    slug: "county-accountability",
    title: "County Accountability",
    icon: Landmark,
    short:
      "Send a respectful inquiry asking local officials to clarify records, processes, or public data.",
    description:
      "Send a respectful inquiry asking local officials to clarify records, processes, or public data.",
    helpsWith:
      "Requesting official clarification on published processes or public data in a calm, source-backed way.",
    recommendedLetter: "Official clarification inquiry to a county office",
    sourceCategory: "County election offices",
    topicValue: "County accountability",
    status: "Civic Action",
  },
];

export function getActionKit(slug: string) {
  return ACTION_KITS.find((k) => k.slug === slug);
}

export type SourceStatus = "Reference" | "Needs Review" | "Public Resource";

export interface SourceItem {
  title: string;
  category: string;
  description: string;
  status: SourceStatus;
  link?: string;
}

export const SOURCE_CATEGORIES = [
  "Federal law references",
  "State election resources",
  "County election offices",
  "Public-records resources",
  "Voter-roll maintenance references",
  "Civic education",
] as const;

export const SOURCES: SourceItem[] = [
  {
    title: "National Voter Registration Act (list-maintenance provisions)",
    category: "Federal law references",
    description:
      "Federal framework describing general voter-registration and list-maintenance obligations. Confirm the current text and your state's implementation before citing.",
    status: "Reference",
  },
  {
    title: "Help America Vote Act (HAVA) overview",
    category: "Federal law references",
    description:
      "Federal law addressing election administration standards. Use as background context and verify specific provisions independently.",
    status: "Reference",
  },
  {
    title: "Your State's Secretary of State — Elections Division",
    category: "State election resources",
    description:
      "Primary state authority for election procedures, calendars, and official guidance. Add your state office link when you localize this kit.",
    status: "Public Resource",
  },
  {
    title: "State voter-registration procedures & forms",
    category: "State election resources",
    description:
      "State-published procedures for registration, updates, and status changes. Verify the current version on the official state portal.",
    status: "Needs Review",
  },
  {
    title: "Your County Election / Clerk Office",
    category: "County election offices",
    description:
      "Local office that administers elections and maintains local records. Add the specific county office link for your jurisdiction.",
    status: "Public Resource",
  },
  {
    title: "County records-custodian contact directory",
    category: "County election offices",
    description:
      "Directory pointing to the correct records custodian for public-records requests. Confirm the current custodian and address before sending.",
    status: "Needs Review",
  },
  {
    title: "State public-records / open-records statute",
    category: "Public-records resources",
    description:
      "The statute that governs public-records requests in your state, including timelines and permissible fees. Public-records laws vary by state.",
    status: "Reference",
  },
  {
    title: "Public-records request best practices",
    category: "Public-records resources",
    description:
      "General guidance on writing a clear, well-scoped records request. Antlia provides drafts only and does not offer legal advice.",
    status: "Public Resource",
  },
  {
    title: "Routine list-maintenance procedures explainer",
    category: "Voter-roll maintenance references",
    description:
      "Background on how jurisdictions typically identify inactive records and conduct routine maintenance. Verify local practice with your election office.",
    status: "Reference",
  },
  {
    title: "Inactive-status notice examples",
    category: "Voter-roll maintenance references",
    description:
      "Illustrative context for how inactive status is communicated to registrants. Confirm your jurisdiction's actual process before relying on it.",
    status: "Needs Review",
  },
  {
    title: "Nonpartisan civic-participation guide",
    category: "Civic education",
    description:
      "Neutral educational material on constructive civic engagement and respectful communication with public officials.",
    status: "Public Resource",
  },
  {
    title: "How to read and verify a public record",
    category: "Civic education",
    description:
      "Educational overview on evaluating documents and confirming claims with primary sources before sharing them publicly.",
    status: "Public Resource",
  },
];

export const TOPICS = [
  "Clean voter rolls",
  "Election transparency",
  "Proof of citizenship",
  "Inactive voter records",
  "County accountability",
  "Custom topic",
] as const;

export const TONES = ["Polite", "Formal", "Firm but respectful"] as const;

export const DELIVERY_PREFERENCES = [
  "Electronic copy by email",
  "Electronic copy via secure portal",
  "Paper copy by mail",
  "Inspection in person",
] as const;
