import { describe, expect, it } from "vitest";
import {
  DEFAULT_CAMPAIGN_CONFIGS,
  renderCampaignPreview,
} from "@/lib/campaign-templates";

describe("renderCampaignPreview", () => {
  it("replaces all dynamic placeholders in the birthday template", () => {
    const rendered = renderCampaignPreview(
      DEFAULT_CAMPAIGN_CONFIGS.BIRTHDAY.messageTemplate,
      {
        name: "Priya",
        restaurant: "Brew House Cafe",
        code: "BDAY-9K2L",
        offer: "Free Cheesecake",
        days: 7,
      },
    );
    expect(rendered).toContain("Priya");
    expect(rendered).toContain("Brew House Cafe");
    expect(rendered).toContain("BDAY-9K2L");
    expect(rendered).toContain("Free Cheesecake");
    expect(rendered).toContain("7 days");
    expect(rendered).not.toContain("{{");
  });
});
