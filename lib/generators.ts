// Pure, client-safe text generators for Antlia drafts.
// All output is neutral, respectful, and framed as requests for
// clarification, records, or transparency — never accusations.

export interface LetterInput {
  fullName: string;
  email: string;
  state: string;
  county: string;
  officialName: string;
  recipientTitle: string;
  topic: string;
  customTopic: string;
  tone: string;
  notes: string;
  sourceLink: string;
}

export interface RecordsInput {
  requesterName: string;
  requesterEmail: string;
  state: string;
  county: string;
  agencyName: string;
  recordsRequested: string;
  dateRange: string;
  deliveryPreference: string;
  notes: string;
}

export interface GeneratedDraft {
  subject: string;
  letter: string;
  followUp: string;
  xPost: string;
}

const REVIEW_NOTE =
  "Please review this draft carefully and confirm all details before sending.";

function fallback(value: string, placeholder: string) {
  const v = value?.trim();
  return v && v.length > 0 ? v : placeholder;
}

function resolveTopic(input: LetterInput) {
  if (input.topic === "Custom topic") {
    return fallback(input.customTopic, "[your civic topic]");
  }
  return input.topic ? input.topic.toLowerCase() : "[topic]";
}

function toneOpener(tone: string) {
  switch (tone) {
    case "Formal":
      return "I am writing to formally request information";
    case "Firm but respectful":
      return "I am writing as a concerned citizen to respectfully but firmly request information";
    case "Polite":
    default:
      return "I am writing as a concerned citizen to respectfully request information";
  }
}

function toneClose(tone: string) {
  switch (tone) {
    case "Formal":
      return "I appreciate your attention to this request and look forward to your response.";
    case "Firm but respectful":
      return "I would appreciate a timely response, and I thank you for your commitment to an open and transparent process.";
    case "Polite":
    default:
      return "Thank you for your time and for the public service you provide. I look forward to your response.";
  }
}

export function generateLetter(input: LetterInput): GeneratedDraft {
  const name = fallback(input.fullName, "[Your Full Name]");
  const email = fallback(input.email, "[your.email@example.com]");
  const state = fallback(input.state, "[State]");
  const county = fallback(input.county, "[County]");
  const recipient = fallback(input.officialName, "[Official/Agency Name]");
  const title = fallback(input.recipientTitle, "Election Official");
  const topic = resolveTopic(input);
  const hasSource = input.sourceLink?.trim().length > 0;

  const subject = `Respectful request for information regarding ${topic} in ${county}, ${state}`;

  const notesBlock = input.notes?.trim()
    ? `\n\nAdditional context I would like to share:\n${input.notes.trim()}`
    : "";

  const sourceBlock = hasSource
    ? `\n\nFor reference, I am reviewing the following publicly available source: ${input.sourceLink.trim()}`
    : "";

  const letter = `Dear ${recipient},

${toneOpener(input.tone)} regarding ${topic} in ${county}, ${state}. My goal is to better understand the public processes and records related to election administration and voter-roll maintenance in our community.

Specifically, I would respectfully like to learn more about:
  •  The current procedures your office follows for this area.
  •  Where the related public documentation or guidance can be found.
  •  How a member of the public can request additional records if needed.

I want to be clear that this is a good-faith request for clarification and transparency. I am not making any allegation, and I am simply seeking to understand the public processes that support confidence in our elections.${notesBlock}${sourceBlock}

${toneClose(input.tone)}

Respectfully,
${name}
${email}
${county}, ${state}

— ${REVIEW_NOTE}`;

  const followUp = `Subject: Following up — request regarding ${topic} in ${county}

Dear ${title} ${recipient},

I hope you are well. I am following up on my earlier message regarding ${topic} in ${county}, ${state}. I understand your office is busy, and I appreciate any update you are able to provide on when I might expect a response.

Thank you again for your time and public service.

Respectfully,
${name}
${email}

— ${REVIEW_NOTE}`;

  const xPost = `I sent a respectful, source-backed request to my local election office asking about ${topic} in ${county}, ${state}. Civic transparency starts with asking clear questions the right way. #CivicAction #ElectionTransparency

(Draft — review before posting.)`;

  return { subject, letter, followUp, xPost };
}

export function generateRecordsRequest(input: RecordsInput): GeneratedDraft {
  const name = fallback(input.requesterName, "[Your Full Name]");
  const email = fallback(input.requesterEmail, "[your.email@example.com]");
  const state = fallback(input.state, "[State]");
  const county = fallback(input.county, "[County]");
  const agency = fallback(input.agencyName, "[Agency Name]");
  const records = fallback(
    input.recordsRequested,
    "[describe the specific records you are requesting]"
  );
  const dateRange = fallback(input.dateRange, "[date range, e.g., Jan 1–Dec 31, 2024]");
  const delivery = fallback(
    input.deliveryPreference,
    "[preferred delivery method]"
  );

  const subject = `Public Records Request — ${records.slice(0, 60)} (${county}, ${state})`;

  const notesBlock = input.notes?.trim()
    ? `\n\nAdditional notes:\n${input.notes.trim()}`
    : "";

  const letter = `To the Records Custodian, ${agency}:

Under the applicable public-records law of the State of ${state}, I am respectfully submitting a request to inspect or obtain copies of the following public records:

${records}

Date range for this request: ${dateRange}

If any portion of this request is unclear or would be considered overly broad, I would welcome the opportunity to narrow or clarify it so that it can be processed efficiently. If any records are withheld in whole or in part, I would appreciate a brief explanation and citation of the specific exemption relied upon.

Preferred delivery method: ${delivery}

If fees apply, please inform me of the estimated cost before processing if it exceeds a reasonable amount, so that I may confirm how I would like to proceed.${notesBlock}

Thank you for your assistance and for your service to the public. I look forward to your response within the timeframe provided by law.

Respectfully,
${name}
${email}
${county}, ${state}

— Public-records laws vary by state. ${REVIEW_NOTE}`;

  const followUp = `Subject: Friendly follow-up on my public records request (${county}, ${state})

To the Records Custodian, ${agency}:

I am following up on the public records request I submitted regarding:

${records}

I understand these requests take time to process. Could you please confirm receipt and let me know the expected timeline or any additional information you need from me?

Thank you again for your help.

Respectfully,
${name}
${email}

— ${REVIEW_NOTE}`;

  const xPost = `I filed a public-records request with ${agency} in ${county}, ${state} to better understand local election processes. Public records are a normal, transparent part of civic life. #PublicRecords #CivicAction

(Draft — review before posting.)`;

  return { subject, letter, followUp, xPost };
}
