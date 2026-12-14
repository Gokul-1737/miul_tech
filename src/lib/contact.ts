export const CONTACT_EMAIL = "miultech0512@gmail.com";

export const CONTACT_TOPICS = [
  "Tool correction or update",
  "Suggest a resource",
  "Privacy or removal request",
  "General editorial inquiry",
] as const;

export function buildContactMailtoHref(params: {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
}): string {
  const subject = `[miul_tech] ${params.topic?.trim() || "Contact inquiry"}`;
  const lines = [
    params.name?.trim() ? `Name: ${params.name.trim()}` : null,
    params.email?.trim() ? `Reply email: ${params.email.trim()}` : null,
    params.topic?.trim() ? `Topic: ${params.topic.trim()}` : null,
    "",
    params.message?.trim() || "",
  ].filter((line): line is string => line !== null);

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    lines.join("\n")
  )}`;
}
