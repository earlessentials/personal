// Public service scopes, grounded in /stalk, /portfolio and Story Empowers.
// These are invitations to discuss a brief, not claims of client outcomes.
export const professionalServices = [
  {
    slug: "linkedin-ghostwriting", title: "LinkedIn ghostwriting & strategy",
    intro: "Your voice, with a clearer route to the people who need to hear it.",
    description: "LinkedIn ghostwriting connects your experience, point of view and commercial purpose. Social copywriting and personal branding give those ideas a consistent voice across the places people encounter your work.",
    fit: "For founders, consultants and professionals with ideas to share and a need for clearer positioning, purposeful topics and writing that sounds like them.",
    scope: ["LinkedIn positioning and profile messaging", "Content themes and editorial planning", "Posts and social copy grounded in your experience", "Voice, narrative and a meaningful next step"],
    brief: "Bring your profile, audience, offer, examples of your own writing and the conversations you want your content to start. We can discuss what to write, how to capture your voice and how to review the work together.",
    evidence: "Explore the publishing and personal-brand work in the portfolio, then read the LinkedIn strategy and authority essays in The Strategist.",
    related: "/worlds/strategist/", relatedLabel: "Visit The Strategist",
  },
  {
    slug: "copywriting-brand-strategy", title: "Strategic copywriting & brand storytelling",
    intro: "The true thing about your work, in words people can carry with them.",
    description: "Strategic copywriting starts with what a business needs people to understand. Brand strategy connects the audience, positioning and promise; storytelling gives that promise a human shape.",
    fit: "For a brand, offer or project whose value is clearer in conversation than it is on the page.",
    scope: ["Brand positioning and message clarity", "Voice and narrative direction", "Website, launch, email and social copy", "Stories that connect an offer to an audience’s real concerns"],
    brief: "Share what you sell, who it serves, what makes it useful and where the current language gets in the way. Include the page or campaign, the intended action and any evidence that supports the message.",
    evidence: "The portfolio includes speaker positioning, editorial work, launch copy, welcome email and social writing. The Storyteller shows the thinking behind the language.",
    related: "/worlds/storyteller/", relatedLabel: "Visit The Storyteller",
  },
  {
    slug: "executive-thought-leadership", title: "Executive ghostwriting & thought leadership",
    intro: "Give the idea room to become something worth reading.",
    description: "Thought leadership makes a professional’s experience and judgment useful to other people. Executive ghostwriting helps bring that thinking into a distinct, credible voice across articles, newsletters and professional content.",
    fit: "For leaders and subject-matter experts who have something specific to say and want an editorial partner to help shape it.",
    scope: ["A clear point of view and editorial direction", "Research, topic selection and newsletter planning", "Long-form writing, editing and voice development", "Turning complex ideas into understandable professional content"],
    brief: "Bring the idea, the audience and the experience behind your perspective. Tell me what is public, what must remain confidential, who approves the writing and what you want readers to understand.",
    evidence: "The publishing portfolio describes research, editorial calendars, ghostwriting, editing and publication across distinct newsletter identities. Story Empowers offers public examples of Pearling’s own thinking.",
    related: "https://www.storyempowers.com/", relatedLabel: "Read Story Empowers",
  },
] as const;

// Existing public Nautilus Arc text; keep the immersive page and reference aligned.
export const nautilusChambers = [
  ["Seed", "The small, ordinary status quo", "This was normal to me."],
  ["Pressure", "The disturbance, the question, the crack", "Then something stopped fitting."],
  ["Turn", "The choice or insight that changes the shape", "So I did the unfamiliar thing."],
  ["Expansion", "Consequences ripple outward, same theme at higher stakes", "And it changed more than I expected."],
  ["Open", "One chamber left deliberately unfinished", "…and you?"],
] as const;
