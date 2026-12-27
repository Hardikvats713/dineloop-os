export type EditableCampaignType = "WELCOME" | "BIRTHDAY" | "WINBACK";

export interface CampaignConfigDTO {
  type: EditableCampaignType;
  enabled: boolean;
  offerLabel: string;
  validDays: number;
  messageTemplate: string;
}

export const EDITABLE_CAMPAIGN_TYPES: EditableCampaignType[] = [
  "WELCOME",
  "BIRTHDAY",
  "WINBACK",
];

export const DEFAULT_CAMPAIGN_CONFIGS: Record<EditableCampaignType, CampaignConfigDTO> = {
  WELCOME: {
    type: "WELCOME",
    enabled: true,
    offerLabel: "10% OFF Your Visit",
    validDays: 7,
    messageTemplate:
      "Hi {{name}}! Welcome to {{restaurant}}. Show code {{code}} at the counter for {{offer}} (valid {{days}} days).",
  },
  BIRTHDAY: {
    type: "BIRTHDAY",
    enabled: true,
    offerLabel: "Free Dessert or 20% OFF",
    validDays: 7,
    messageTemplate:
      "Happy Birthday {{name}}! Celebrate at {{restaurant}} with {{offer}}. Show code {{code}} at the counter (valid {{days}} days).",
  },
  WINBACK: {
    type: "WINBACK",
    enabled: true,
    offerLabel: "15% OFF Comeback Treat",
    validDays: 14,
    messageTemplate:
      "We miss you {{name}}! Drop back into {{restaurant}} for {{offer}}. Use code {{code}} (valid {{days}} days).",
  },
};

export const CAMPAIGN_META: Record<
  EditableCampaignType,
  { title: string; trigger: string; sampleCode: string }
> = {
  WELCOME: {
    title: "Welcome Offer",
    trigger: "Sent instantly after QR opt-in",
    sampleCode: "WLCM-7X9K",
  },
  BIRTHDAY: {
    title: "Birthday Wish",
    trigger: "Sent daily at 9:00 AM IST on guest's birthday",
    sampleCode: "BDAY-4M2P",
  },
  WINBACK: {
    title: "30-Day Win-Back",
    trigger: "Sent when guest hasn't visited in 30+ days",
    sampleCode: "MISS-8Q5R",
  },
};

export function renderCampaignPreview(
  template: string,
  vars: { name: string; restaurant: string; code: string; offer: string; days: number },
): string {
  return template
    .replaceAll("{{name}}", vars.name)
    .replaceAll("{{restaurant}}", vars.restaurant)
    .replaceAll("{{code}}", vars.code)
    .replaceAll("{{offer}}", vars.offer)
    .replaceAll("{{days}}", String(vars.days));
}
