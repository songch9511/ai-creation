// Home page copy. Source of truth: Taskforce-new/docs/BRAND.md, "웹사이트" section.
// Keep it word for word; change BRAND.md first.

export const copy = {
  headline: "Never miss what you promised.",
  subhead:
    "The Real AI Manager for founders and consultants in back-to-back meetings. Taskforce finds what you committed to in your meeting notes, Slack, and email, then organizes and tracks it for you.",
  cta: "Download Mac beta",
  // Shown until the release asset and its verification details are confirmed.
  ctaSoon: "Mac beta download preparing",
  platforms: "macOS 15+ beta",
  signIn: "Google sign-in",
  iphoneAvailability: "iPhone unavailable in this beta",
  downloadDetails: "Beta details and installation",
  serviceAvailability:
    "Service connections depend on beta enablement and provider approval. Check Connections in the app for current availability. Google sign-in does not enable Google services.",
  context:
    "Connect Notion, Google, and Slack. Taskforce reads each new meeting note, message, and email, and adds only what you said you'd do.",
  nav: { how: "How it works", privacy: "Privacy" },
  howTitle: "A to-do list that keeps itself.",
  claims: {
    evidence: "Every task shows the line it came from.",
    updates: "Changes update the task. No duplicates.",
    review: "Asks only when it isn’t sure.",
  },
  sourcesTitle: "Every promise, wherever you made it.",
  devicesTitle: "Mac beta, with an iPhone preview.",
  devices: {
    mac: "⌥ Space opens it over any app.",
    iphone: "The iPhone app is not available in this beta.",
  },
  privacyTitle: "Where your data goes.",
  privacyLink: "Privacy policy",
  // Must only repeat promises already in the privacy policy ("At a glance").
  privacy: [
    { icon: "retention", text: "AI calls go only to providers that keep no data." },
    { icon: "region", text: "Your data is stored in Sydney." },
    { icon: "delete", text: "Account deletion clears app data after subscription cancellation." },
    { icon: "tracking", text: "This website has no analytics and no cookies." },
  ],
  finalCta: "Start with your next meeting.",
  copyright: "© 2026 Taskforce Labs",
} as const;

// The exact privacy policy URL on the Google OAuth consent screen
// (Taskforce-new docs/go-live/google-verification.md, section 3). Google requires
// the homepage link and the consent screen link to be the same.
export const privacyPolicyUrl = "https://www.taskforcelabs.dev/en/privacy";
export const termsUrl = "/en/terms";

export const googleUserDataPolicyUrl =
  "https://developers.google.com/terms/api-services-user-data-policy";

// Google API Services User Data Policy: required public disclosure, word for word.
export const googleDisclosure = {
  before: "Taskforce's use of information received from Google APIs will adhere to the ",
  link: "Google API Services User Data Policy",
  after: ", including the Limited Use requirements.",
} as const;
